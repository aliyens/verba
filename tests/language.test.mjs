import { postprocess } from "../src/core/postprocess.ts";
import test from "node:test";
import assert from "node:assert/strict";
import {
  languages,
  detectLanguage,
  resolveLanguage,
} from "../src/core/language.ts";
import { chunks } from "../src/core/chunker.ts";
import { buildSystemPrompt } from "../src/core/prompts.ts";

const examples = {
  ar: "هذا هو النص الذي نعمل عليه",
  zh: "我想知道这个问题的答案",
  nl: "Dit is een bericht voor jou",
  en: "We are testing this in the browser",
  fr: "Nous avons une question pour vous",
  de: "Das ist eine Frage für dich",
  hi: "यह एक सवाल है",
  id: "Saya ingin mencoba fitur ini hari ini",
  it: "Questo è un messaggio per te",
  ja: "今日はいい天気ですね",
  ko: "오늘은 날씨가 좋아요",
  fa: "این یک پیام برای شما است",
  pl: "To jest pytanie dla ciebie",
  pt: "Este é um teste para você",
  ru: "Это сообщение для вас",
  es: "Este es un mensaje para ti",
  th: "วันนี้อากาศดีมาก",
  tr: "Bu bir örnek ve çok güzel",
  uk: "Це повідомлення для вас",
  vi: "Đây là một ví dụ cho bạn",
};
for (const code of Object.keys(languages))
  test(code, () => {
    assert.deepEqual(detectLanguage(examples[code]), {
      primary: code,
      isMixed: false,
    });
  });
test("local mixed detection and override", () => {
  const mixed = detectLanguage(
    "Gue suka banget fitur baru ini, but the login is slow.",
  );
  assert.deepEqual(mixed, { primary: "id", secondary: "en", isMixed: true });
  assert.deepEqual(resolveLanguage(mixed, "en"), {
    primary: "en",
    secondary: "id",
    isMixed: true,
  });
  assert.equal(
    detectLanguage("今日は晴れです and we can go out").isMixed,
    true,
  );
  assert.equal(
    detectLanguage("Kita harus pakai API GitHub untuk fitur ini").isMixed,
    false,
  );
  assert.equal(detectLanguage("123 ABC").primary, null);
});
test("slide structure and chunk languages", () => {
  const source =
    "## Slide 1\n" + examples.en + "\n\n## Slide 2\n- " + examples.id;
  const parts = chunks(source);
  assert.equal(parts.map((p) => p.text).join(""), source);
  assert.deepEqual(
    parts.filter((p) => p.edit).map((p) => p.language.primary),
    ["en", "id"],
  );
});
const defaults = {
  language: detectLanguage(examples.id),
  keepMixed: false,
  tone: "Natural",
  temperature: 0.95,
};

test("Indonesian register and example follow tone alone", () => {
  for (const tone of ["Natural", "Casual", "Concise", "Academic"]) {
    const prompt = buildSystemPrompt({ ...defaults, tone });
    assert.match(prompt, /Jangan pernah gunakan Di era digital/);
    assert.match(
      prompt,
      /Pertahankan istilah teknis, nama produk, dan kata serapan Inggris yang sudah umum apa adanya/,
    );
    assert.equal(prompt.match(/Output:/g).length, 1);
    if (tone === "Casual") {
      assert.match(prompt, /tidak→nggak/);
      assert.match(
        prompt,
        /Output: Sekarang persaingan makin ketat, jadi kita tetap harus ngecek ulang hasilnya biar tetap nyambung sama audiens\./,
      );
    } else {
      assert.match(prompt, /Hindari bahasa birokratis, nggak, dan banget/);
      assert.match(
        prompt,
        /Output: Saat persaingan makin ketat, AI memang bisa membuat draft hanya dalam beberapa detik\. Tetap saja, proses review tidak boleh dilewatkan agar hasilnya tetap relevan\./,
      );
    }
  }
});

test("English example and structural constraints", () => {
  const prompt = buildSystemPrompt({
    ...defaults,
    language: detectLanguage(examples.en),
  });
  assert.match(prompt, /Before: In today's fast-paced/);
  assert.match(prompt, /Never start sentences/);
  assert.match(prompt, /15–25%/);
  assert.doesNotMatch(prompt, /Sesudah:/);
});

test("mixed passages retain one base example and both opener bans", () => {
  const language = detectLanguage("Aku suka fitur ini but it is slow");
  for (const code of ["id", "en"]) {
    const prompt = buildSystemPrompt({
      ...defaults,
      language: resolveLanguage(language, code),
    });
    assert.match(prompt, /Jangan pernah/);
    assert.match(prompt, /Never start sentences/);
    assert.match(prompt, /italicized English verbatim/);
    assert.equal(prompt.match(/Before:|Input:/g).length, 1);
  }
  const forced = buildSystemPrompt({
    ...defaults,
    language: detectLanguage(examples.fr),
    keepMixed: true,
  });
  assert.match(forced, /italicized English verbatim/);
});

test("clean completed Indonesian output including stacked openers", () => {
  const source =
    "Di era digital yang berkembang pesat, Selain itu, kita  perlu review  . Oleh karena itu, cek draft — terutama  datanya . Pada akhirnya, hasilnya benar-benar makna. Maka, selesai dalam detik.";
  const result = postprocess(source, defaults.language);
  assert.equal(
    result,
    "Kita perlu review. Cek draft, terutama datanya. Hasilnya bermakna. Selesai dalam hitungan detik.",
  );
  assert.equal(postprocess(result, defaults.language), result);
});
test("preserve sentence boundaries, inline terms and non-Indonesian text", () => {
  const source =
    "Di era digital ini kita berubah. Hari ini, kita pakai *tools* dan https://example.com.\nSelain itu, AI tetap perlu review.";
  assert.equal(
    postprocess(source, defaults.language),
    source.replace("Selain itu, ", ""),
  );
  assert.equal(
    postprocess("This — stays.", detectLanguage(examples.en)),
    "This, stays.",
  );
  assert.equal(
    postprocess("<think>...</think>Selain itu, cek *draft* ,,. ", {
      primary: "en",
      secondary: "id",
      isMixed: true,
    }),
    "Cek *draft*.",
  );
});
