import type { Detection, Language } from "./language";

// Applied to one sentence at a time so a missing comma cannot consume the next one.
const openers: Record<Language, RegExp[]> = {
  en: [
    /^In today['’]s [^,]*,\s*/iu,
    /^(?:Moreover|Furthermore|Additionally|Consequently|Ultimately),\s*/iu,
    /^It is (?:important|essential|crucial) to (?:note|recognize|understand) that(?![\p{L}\p{M}])\s*/iu,
  ],
  id: [
    /^(?:Di|Dalam|Pada)\s+(?:era|dunia)\s+(?:digital|modern)\b[^,]*,\s*/iu,
    /^(?:Selain itu|Oleh karena itu|Karena itu|Dengan demikian|Pada akhirnya|Maka|Akhirnya),\s*/iu,
    /^Penting untuk (?:mengenali|dipahami|diketahui|menyadari) bahwa(?![\p{L}\p{M}])\s*/iu,
    /^(?:Perlu diketahui|Tidak dapat dipungkiri) bahwa(?![\p{L}\p{M}])\s*/iu,
  ],
  es: [
    /^En el mundo (?:digital|actual)[^,]*,\s*/iu,
    /^(?:Además|Por lo tanto|En conclusión|En última instancia),\s*/iu,
    /^Es (?:importante|esencial) (?:destacar|señalar|recordar) que(?![\p{L}\p{M}])\s*/iu,
  ],
  fr: [
    /^À l['’]ère (?:numérique|du numérique)[^,]*,\s*/iu,
    /^(?:De plus|En outre|Par conséquent|En fin de compte),\s*/iu,
    /^Il est (?:essentiel|important) de noter que(?![\p{L}\p{M}])\s*/iu,
  ],
  de: [
    /^In der heutigen (?:digitalen )?Welt[^,]*,\s*/iu,
    /^(?:Darüber hinaus|Zudem|Folglich|Letztendlich),\s*/iu,
    /^Es ist wichtig zu (?:beachten|verstehen),?\s*dass(?![\p{L}\p{M}])\s*/iu,
  ],
  pt: [
    /^Na era digital[^,]*,\s*/iu,
    /^(?:Além disso|Portanto|Em última análise),\s*/iu,
    /^É (?:importante|essencial) (?:notar|destacar|lembrar) que(?![\p{L}\p{M}])\s*/iu,
  ],
  it: [
    /^Nell['’]era digitale[^,]*,\s*/iu,
    /^(?:Inoltre|Pertanto|In definitiva),\s*/iu,
    /^È (?:importante|essenziale) notare che(?![\p{L}\p{M}])\s*/iu,
  ],
  nl: [
    /^In het huidige digitale tijdperk[^,]*,\s*/iu,
    /^(?:Bovendien|Daarom|Uiteindelijk),\s*/iu,
    /^Het is belangrijk om op te merken dat(?![\p{L}\p{M}])\s*/iu,
  ],
  pl: [
    /^W dzisiejszym cyfrowym świecie[^,]*,\s*/iu,
    /^(?:Ponadto|W związku z tym|Ostatecznie),\s*/iu,
  ],
  ru: [
    /^В современном цифровом мире[^,]*,\s*/iu,
    /^(?:Кроме того|Таким образом|В конечном сч[её]те),\s*/iu,
    /^Важно отметить,\s*что(?![\p{L}\p{M}])\s*/iu,
  ],
  uk: [
    /^У сучасному цифровому світі[^,]*,\s*/iu,
    /^(?:Крім того|Отже|Зрештою),\s*/iu,
    /^Важливо зазначити,\s*що(?![\p{L}\p{M}])\s*/iu,
  ],
  tr: [
    /^Günümüzün dijital dünyasında[^,]*,\s*/iu,
    /^(?:Ayrıca|Bununla birlikte|Sonuç olarak|Nihayetinde),\s*/iu,
  ],
  ar: [
    /^في (?:عصرنا|العصر) الرقمي[^،,]*[،,]\s*/u,
    /^(?:علاوة على ذلك|بالإضافة إلى ذلك|لذلك|في نهاية المطاف)[،,]\s*/u,
  ],
  fa: [
    /^در عصر دیجیتال[^،,]*[،,]\s*/u,
    /^(?:علاوه بر این|بنابراین|در نهایت)[،,]\s*/u,
  ],
  hi: [/^(?:आज के डिजिटल युग में|इसके अलावा|इसलिए|अंततः)[,\s]*/u],
  zh: [
    /^(?:在当今(?:快速发展的)?数字时代|此外|因此|总而言之|归根结底|值得注意的是)[，,]\s*/u,
  ],
  ja: [
    /^(?:今日のデジタル社会において|さらに|したがって|最終的に|重要なのは)[、,]\s*/u,
  ],
  ko: [/^(?:오늘날 디지털 시대에|또한|따라서|결국|중요한 것은)[,\s]*/u],
  th: [/^(?:ในยุคดิจิทัล(?:ในปัจจุบัน)?|นอกจากนี้|ดังนั้น|ท้ายที่สุดแล้ว)\s*/u],
  vi: [
    /^Trong kỷ nguyên số[^,]*,\s*/iu,
    /^(?:Ngoài ra|Do đó|Cuối cùng),\s*/iu,
    /^Điều quan trọng là(?![\p{L}\p{M}])\s*/iu,
  ],
};

const uncased = new Set<Language>(["zh", "ja", "ko", "ar", "fa", "hi", "th"]);

function stripOpeners(sentence: string, active: Language[]) {
  let rest = sentence;
  let last: Language | undefined;
  // Stacked lead-ins can alternate languages. Each match consumes a nonempty prefix.
  outer: while (rest) {
    for (const code of active) {
      for (const pattern of openers[code]) {
        const match = pattern.exec(rest);
        if (match) {
          rest = rest.slice(match[0].length);
          last = code;
          continue outer;
        }
      }
    }
    break;
  }
  if (!last || uncased.has(last)) return rest;
  return rest.replace(
    /^([“‘"'(*_]*)([\p{Script=Latin}\p{Script=Cyrillic}])/u,
    (_, prefix, letter) => prefix + letter.toLocaleUpperCase(last),
  );
}

export function postprocess(
  raw: string,
  { primary, secondary, isMixed }: Detection,
) {
  const active: Language[] = primary ? [primary] : [];
  if (isMixed && secondary) active.push(secondary);
  let text = raw.replace(/^\s*<think>[\s\S]*?<\/think>/, "").trim();
  text = text
    .replace(/ {2,}/g, " ")
    .replace(/[ \t]+([,.!?،。！？।，、])/gu, "$1");
  if (active.includes("id")) {
    text = text
      .replace(/\bdalam detik\b/gi, (s) => s[0] + "alam hitungan detik")
      .replace(/\bbenar-benar makna\b/gi, (s) => s[0] + "ermakna");
  }
  text = text.replace(
    /(^|[.!?。！？।؟])([ \t]*)([^.!?。！？।؟\r\n]+)/gmu,
    (_, boundary, space, sentence) =>
      boundary + space + stripOpeners(sentence, active),
  );
  // Preserve idiomatic dashes if either language uses them.
  if (!active.includes("uk") && !active.includes("pl")) {
    text = text
      .replace(/[ \t]*—+[ \t]*(?=$|[,.!?،。！？।؟，、])/gmu, "")
      .replace(/[ \t]*—+[ \t]*/g, ", ");
  }
  return text
    .replace(/^[,،;:]+[ \t]*/gm, "")
    .replace(/[,،;:]+(?=[,،.!?。！？।؟])/gu, "")
    .replace(/ {2,}/g, " ")
    .trim();
}
