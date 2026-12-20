import test from "node:test";
import assert from "node:assert/strict";
import { languages } from "../src/core/language.ts";
import { postprocess } from "../src/core/postprocess.ts";

const samples = {
  ar: ["في العصر الرقمي، بالإضافة إلى ذلك، هذا مثال", "هذا مثال"],
  zh: ["在当今快速发展的数字时代，值得注意的是，数据变了", "数据变了"],
  nl: ["In het huidige digitale tijdperk, bovendien, dit werkt", "Dit werkt"],
  en: [
    "In today’s world, moreover, it is essential to note that this works",
    "This works",
  ],
  fr: [
    "À l’ère du numérique, de plus, il est important de noter que ça marche",
    "Ça marche",
  ],
  de: [
    "In der heutigen digitalen Welt, zudem, es ist wichtig zu verstehen, dass wir lernen",
    "Wir lernen",
  ],
  hi: ["आज के डिजिटल युग में, इसलिए यह ज़रूरी है", "यह ज़रूरी है"],
  id: ["Pada era modern ini, perlu diketahui bahwa kita siap", "Kita siap"],
  it: ["Nell'era digitale, inoltre, è importante notare che è vero", "È vero"],
  ja: ["今日のデジタル社会において、さらに、変化がある", "変化がある"],
  ko: ["오늘날 디지털 시대에, 따라서 결과가 달라진다", "결과가 달라진다"],
  fa: ["در عصر دیجیتال، بنابراین، این مهم است", "این مهم است"],
  pl: [
    "W dzisiejszym cyfrowym świecie, ponadto, świat się zmienia",
    "Świat się zmienia",
  ],
  pt: [
    "Na era digital, portanto, é essencial lembrar que água importa",
    "Água importa",
  ],
  ru: [
    "В современном цифровом мире, важно отметить, что это работает",
    "Это работает",
  ],
  es: [
    "En el mundo actual, además, es esencial destacar que él llegó",
    "Él llegó",
  ],
  th: ["ในยุคดิจิทัลในปัจจุบัน ดังนั้นเราต้องเรียนรู้", "เราต้องเรียนรู้"],
  tr: ["Günümüzün dijital dünyasında, ayrıca, iş değişiyor", "İş değişiyor"],
  uk: [
    "У сучасному цифровому світі, важливо зазначити, що це працює",
    "Це працює",
  ],
  vi: [
    "Trong kỷ nguyên số, ngoài ra, điều quan trọng là ứng dụng hoạt động",
    "Ứng dụng hoạt động",
  ],
};
for (const primary of Object.keys(languages)) {
  test("clean paragraph and sentence starts in " + primary, () => {
    const [input, expected] = samples[primary];
    const language = { primary, isMixed: false };
    for (const separator of [
      "",
      ". ",
      "! ",
      "? ",
      "。",
      "！",
      "？",
      "। ",
      "\n\n",
    ]) {
      const prefix = separator ? "123" + separator : "";
      assert.equal(postprocess(prefix + input, language), prefix + expected);
    }
  });
}
test("mixed openers in either order and secondary disabled", () => {
  const pair = { primary: "en", secondary: "id", isMixed: true };
  assert.equal(
    postprocess(
      "Moreover, selain itu, kita siap. Maka, ultimately, we agree.",
      pair,
    ),
    "Kita siap. We agree.",
  );
  assert.equal(
    postprocess("Selain itu, kita siap.", { ...pair, isMixed: false }),
    "Selain itu, kita siap.",
  );
  assert.equal(
    postprocess("此外，iPhone。Moreover, hello", { ...pair, secondary: "zh" }),
    "iPhone。Hello",
  );
});
test("keep Polish and Ukrainian dashes even as the second language", () => {
  for (const code of ["pl", "uk"]) {
    const sample = "A — B.";
    assert.equal(
      postprocess(sample, { primary: code, isMixed: false }),
      sample,
    );
    assert.equal(
      postprocess(sample, { primary: "en", secondary: code, isMixed: true }),
      sample,
    );
  }
});
test("respect sentence limits and normalize spacing", () => {
  assert.equal(
    postprocess(
      "In today's report we found errors. Next, we checked again. Not moreover, just here.",
      { primary: "en", isMixed: false },
    ),
    "In today's report we found errors. Next, we checked again. Not moreover, just here.",
  );
  assert.equal(
    postprocess("A  — B ,  C . D ! E ? و ، 字 。", {
      primary: "en",
      isMixed: false,
    }),
    "A, B, C. D! E? و، 字。",
  );
});
