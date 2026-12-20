export const languages = {
  ar: "Arabic",
  zh: "Chinese",
  nl: "Dutch",
  en: "English",
  fr: "French",
  de: "German",
  hi: "Hindi",
  id: "Indonesian",
  it: "Italian",
  ja: "Japanese",
  ko: "Korean",
  fa: "Persian",
  pl: "Polish",
  pt: "Portuguese",
  ru: "Russian",
  es: "Spanish",
  th: "Thai",
  tr: "Turkish",
  uk: "Ukrainian",
  vi: "Vietnamese",
};
export type Language = keyof typeof languages;
export type Selection = "auto" | Language;
export type Detection = {
  primary: Language | null;
  secondary?: Language;
  isMixed: boolean;
};
export function label(d: Detection) {
  return [
    d.primary && languages[d.primary],
    d.secondary && languages[d.secondary],
  ]
    .filter(Boolean)
    .join(" + ");
}

// Shared words can support a language but cannot establish a second language.
const vocabulary: Record<Language, string> = {
  en: "the this that those these i you we he she they it my your our their its to in of on for with from at by as and but or if is are was were be been do does have has had not can could will would should must need want like how what when why where which about just very really so then now please here there today hello thanks good great works working better because more before after still use make get let try think feel feels love check looks always ready tomorrow happy done right nice pretty sure definitely easy too thank much only also even though well actually",
  id: "saya anda aku kamu gue lo gua lu kami kalian kita dia mereka ini itu yang dan atau tapi tetapi kalau jika jadi karena oleh untuk dengan dari di ke pada dalam ada adalah bisa akan tidak juga sudah belum harus mau ingin sangat lebih sebagai bahwa agar saat ketika sedang dapat perlu hanya masih telah para selain akhirnya merupakan nya ya nih sih kok banget nggak gak ga enggak udah lagi buat sama biar dong deh suka pakai pake coba hari besok pagi bagus terima kasih halo apa bagaimana kenapa gimana aja menurut menurutku menurutmu pengen bantu tolong dulu nanti baru cepat mudah cukup susah nyaman keren ketemu siang malam masalah mengapa kayak btw gini",
  es: "el la los las un una que de del en y por para con es son está esta este esto como se al no más pero muy yo me mi nosotros hay sobre hola gracias quiero cómo hoy también",
  fr: "le la les des du de un une et dans pour avec est sont sur au aux ce cette ces je nous vous il elle pas qui que ne en très mais bonjour merci bien plus comment",
  de: "der die das den dem ein eine und ist sind zu mit für in von auf nicht ich wir sie es sich auch aber wie kann haben hallo heute sehr",
  nl: "de het een en van voor met is zijn op in dat dit ik wij we je niet te aan er ook maar om als deze mijn goed",
  it: "il lo la i gli le di del dei un una per con che è sono si non nel della questo questa e ma come io anche più ciao grazie",
  pt: "o a os as um uma de do da dos das em que e para com é são está não por mais mas se isso este esta eu você nós muito como hoje também",
  pl: "i w z na to jest są się nie że do jak dla ale czy oraz ten ta tego od po co bardzo ja mamy też",
  tr: "bir bu ve için ile de da çok daha gibi ama ben sen biz nasıl ne var yok değil olarak olan şey bugün merhaba",
  vi: "tôi bạn chúng ta là và của một những có không được trong này cho với các đã sẽ rất để khi đó cũng như về xin chào",
  ru: "и в на что это не для мы вы как с по из я но он она есть или все",
  uk: "і в на що це не для ми ви як з та до я але він вона є або всі",
  ar: "في من هذا على إلى التي أن هو هذه مع كان ما عن لا نحن كيف",
  fa: "و در به این که از را با برای است من یک می ما شما",
  zh: "的 是 了 和 在 我 有 这 不 也",
  ja: "の に は が を で と です ます",
  ko: "이 그 는 을 를 에 합니다",
  hi: "है के और में यह नहीं का से हैं",
  th: "ที่ และ การ ใน เป็น ของ",
};
const dictionary = new Map<string, Language[]>();
for (const code of Object.keys(languages) as Language[]) {
  for (const word of new Set(vocabulary[code].split(" "))) {
    const entries = dictionary.get(word) ?? [];
    entries.push(code);
    dictionary.set(word, entries);
  }
}
export function detectLanguage(source: string): Detection {
  const text = source
    .normalize("NFC")
    .toLowerCase()
    .replace(/https?:\/\/\S+|\S+@\S+/gu, " ");
  const score = new Map<Language, number>(),
    evidence = new Set<Language>();
  function add(code: Language, n: number, distinct = true) {
    score.set(code, (score.get(code) ?? 0) + n);
    if (distinct) evidence.add(code);
  }
  const scripts = new Set<Language>();
  function script(code: Language, count: number) {
    if (count) {
      scripts.add(code);
      score.set(code, count);
      evidence.add(code);
    }
  }
  const count = (pattern: RegExp) => text.match(pattern)?.length ?? 0;
  const kana = count(/[\p{Script=Hiragana}\p{Script=Katakana}]/gu);
  script(kana ? "ja" : "zh", Math.ceil((kana + count(/\p{Script=Han}/gu)) / 2));
  script("ko", count(/\p{Script=Hangul}+/gu));
  script("hi", count(/\p{Script=Devanagari}+/gu));
  script("th", Math.ceil(count(/\p{Script=Thai}/gu) / 5));
  const words =
    text.match(/[\p{Script=Latin}\p{Script=Cyrillic}\p{Script=Arabic}]+/gu) ??
    [];
  const shared: Language[][] = [];

  for (const word of words) {
    const codes = dictionary.get(word);
    if (!codes) continue;
    if (codes.length === 1) add(codes[0], 1);
    else shared.push(codes);
  }
  for (const codes of shared) {
    const known = codes.filter((c) => evidence.has(c));
    for (const c of known.length ? known : codes)
      add(c, 1 / (known.length || codes.length), false);
  }
  const points = (c: Language) => score.get(c) ?? 0;
  script(
    /[іїєґ]/u.test(text) || points("uk") > points("ru") ? "uk" : "ru",
    count(/\p{Script=Cyrillic}+/gu),
  );
  script(
    /[پچژگکی]/u.test(text) || points("fa") > points("ar") ? "fa" : "ar",
    count(/\p{Script=Arabic}+/gu),
  );
  // Unrecognized Latin product names alone do not imply English.
  const ranked = [...score.keys()]
    .filter((c) => evidence.has(c) || (!evidence.size && points(c) >= 1))
    .sort((a, b) => points(b) - points(a));
  if (
    !evidence.size &&
    ranked.length > 1 &&
    points(ranked[0]) === points(ranked[1])
  )
    return { primary: null, isMixed: false };
  const primary = ranked[0] ?? null;
  const secondary = ranked.slice(1).find((c) => {
    if (!evidence.has(c)) return false;
    const differentScript = scripts.has(c) || scripts.has(ranked[0]);
    return (
      differentScript ||
      (points(c) >= 2 && points(c) / (points(c) + points(ranked[0])) >= 0.18)
    );
  });
  return secondary
    ? { primary, secondary, isMixed: true }
    : { primary, isMixed: false };
}
export function resolveLanguage(d: Detection, selection: Selection): Detection {
  if (selection === "auto") return d;
  const primary = selection;
  const secondary = d.isMixed
    ? primary === d.primary
      ? d.secondary
      : (d.primary ?? undefined)
    : undefined;
  return { primary, secondary, isMixed: !!secondary };
}
