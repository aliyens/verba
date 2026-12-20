import type { InferenceAdapter, Options } from "../runtime";
import { postprocess } from "./postprocess.ts";

function sentences(text: string) {
  return text.split(/[.!?]+(?:\s+|$)/u).filter(Boolean).length;
}

// Only front a completed, quantified change. Keep forecasts and conditions in place.
export function leadWithResult(text: string) {
  const match = text.match(
    /^(.+[.!?])\s+(?:Proses ini|Hal ini|Langkah ini|Cara ini|Metode ini) (?:membantu (?:kami|kita|mereka) )?(mengurangi|memangkas|menurunkan|meningkatkan) ([^.!?\d]+?) dari (\d[^.!?]*? (?:menjadi|ke) \d[^.!?]*)\.$/iu,
  );
  if (!match || /\d/.test(match[1])) return text;
  const [, body, verb, metric, change] = match;
  const direction = verb.toLowerCase() === "meningkatkan" ? "naik" : "turun";
  return (
    metric[0].toUpperCase() +
    metric.slice(1) +
    " " +
    direction +
    " dari " +
    change +
    ". " +
    body
  );
}

// Only apply domain-specific repairs when the source supports that reading.
export function repairWording(
  source: string,
  draft: string,
  tone: Options["tone"],
) {
  const casual = tone === "Casual";
  if (/\breview\b/i.test(source)) {
    draft = draft.replace(
      /\b(?:meng-?review|me-review|melakukan (?:review|pemeriksaan|periksa|pengecekan)(?: terhadap)?)\b/gi,
      (word) => {
        const verb = casual ? "ngecek" : "memeriksa";
        return /^[A-Z]/.test(word)
          ? verb[0].toUpperCase() + verb.slice(1)
          : verb;
      },
    );
    if (!/\bmenyelidiki\b/i.test(source))
      draft = draft.replace(
        /\bmenyelidiki(?= (?:setiap )?(?:draft|draf|artikel|naskah)\b)/g,
        casual ? "ngecek" : "meninjau",
      );
  }
  if (/\bdraft?\b/i.test(source))
    draft = draft.replace(
      /\b(?:membangun|memproduksi) (?=draft?\b)/g,
      casual ? "bikin " : "menyusun ",
    );
  if (/\bworkflow\b/i.test(source) && !/\bproses kerja\b/i.test(source))
    draft = draft.replace(/\bproses kerja\b/g, "workflow");
  if (/\btools AI\b/i.test(source) && !/\balat AI\b/i.test(source))
    draft = draft.replace(/\balat AI\b/g, "tools AI");
  if (casual)
    draft = draft
      .replace(/\btidak (?=\p{L})/gu, "nggak ")
      .replace(/\bagar\b/g, "biar")
      .replace(/\bmembuat (?=draft?\b)/g, "bikin ");
  return draft;
}

function consistent(source: string, text: string) {
  const numbers = (s: string) =>
    (s.match(/\d+(?:[.,]\d+)*%?/g) ?? []).join("|");
  if (
    !text ||
    numbers(source) !== numbers(text) ||
    /^(?:SUMBER|DRAF|OUTPUT|HASIL):/im.test(text)
  )
    return false;
  for (const word of ["kami", "kita", "aku", "saya", "gue"]) {
    const pronoun = new RegExp("\\b" + word + "\\b", "i");
    if (pronoun.test(text) && !pronoun.test(source)) return false;
  }
  const references =
    source.match(
      /https?:\/\/[^\s)]+|\[\d+\]|\b(?:dua|tiga|empat|lima|enam|tujuh|delapan|sembilan|sepuluh)\s+\p{L}+/giu,
    ) ?? [];
  if (
    !references.every((ref) => text.toLowerCase().includes(ref.toLowerCase()))
  )
    return false;
  if (
    /\b(?:tidak|nggak)\b/i.test(source) &&
    !/\b(?:tidak|nggak|tak|belum|hanya|baru)\b/i.test(text)
  )
    return false;
  return text.length >= source.length * 0.45;
}

export function planIndonesian(source: string, options: Options) {
  const cleaned = postprocess(source, options.language);
  return consistent(source, cleaned) ? leadWithResult(cleaned) : source;
}

export async function editIndonesian(
  ai: InferenceAdapter,
  source: string,
  first: string,
  options: Options,
  onReview: () => void,
) {
  const clean = (s: string) =>
    repairWording(source, postprocess(s, options.language), options.tone);
  const planned = planIndonesian(source, options);
  const draft = clean(first);
  const fronted = planned !== postprocess(source, options.language);
  const valid = (s: string) =>
    consistent(source, s) && (!fronted || /\d/.test(s.split(/[.!?]/)[0]));
  const repaired = repairWording(source, planned, options.tone);
  const fallback = valid(draft)
    ? draft
    : consistent(source, repaired)
      ? repaired
      : source;
  const count = sentences(source);
  if (count < 2 || new TextEncoder().encode(fallback).length > 800)
    return fallback;
  onReview();
  let review = "";
  const target =
    count >= 3
      ? "Target: " + (count - 1) + " kalimat."
      : "Variasikan panjang kalimat.";
  await ai.humanize(
    target + "\nSUMBER: " + source + "\nDRAF: " + fallback,
    {
      ...options,
      editorial: true,
      temperature: Math.min(options.temperature, 0.55),
    },
    (token) => {
      review += token;
    },
  );
  const revised = clean(review);
  return valid(revised) ? revised : fallback;
}
