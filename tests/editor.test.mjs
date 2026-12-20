import { leadWithResult, planIndonesian } from "../src/core/editor.ts";
import test from "node:test";
import assert from "node:assert/strict";
import { editIndonesian, repairWording } from "../src/core/editor.ts";
import { buildSystemPrompt } from "../src/core/prompts.ts";

const options = {
  language: { primary: "id", isMixed: false },
  temperature: 0.95,
  tone: "Natural",
  keepMixed: false,
};
const source = "Kami bekerja selama 10 menit. Kami mencatat hasilnya.";
const draft = "Kami bekerja selama 10 menit. Hasilnya kami catat.";
const edited = "Kami mencatat hasilnya setelah bekerja selama 10 menit.";
function run(review) {
  return editIndonesian(
    {
      async humanize(text, settings, stream) {
        assert.ok(text.includes(source) && text.includes(draft));
        assert.match(buildSystemPrompt(settings), /SUMBER/);
        assert.equal(settings.temperature, 0.55);
        stream(review);
      },
    },
    source,
    draft,
    options,
    () => {},
  );
}
test("second pass edits from both original and draft", async () => {
  assert.equal(await run(edited), edited);
});
test("retain the draft if review changes numbers or pronouns", async () => {
  for (const bad of [
    "",
    edited.replace("10", "30"),
    edited.replace("Kami", "Kita"),
  ])
    assert.equal(await run(bad), draft);
});
test("a single sentence needs no extra inference", async () => {
  assert.equal(
    await editIndonesian(
      {},
      "Kami melakukan review.",
      "Kami mengreview naskah.",
      options,
      assert.fail,
    ),
    "Kami memeriksa naskah.",
  );
});
test("avoid changing unrelated investigations", () => {
  assert.equal(
    repairWording(
      "Polisi menyelidiki kasus ini.",
      "Polisi menyelidiki kasus ini.",
      "Natural",
    ),
    "Polisi menyelidiki kasus ini.",
  );
});
test("propagate cancellation during review", async () => {
  await assert.rejects(
    editIndonesian(
      {
        humanize: async () => {
          throw Error("Stopped");
        },
      },
      source,
      draft,
      options,
      () => {},
    ),
    /Stopped/,
  );
});

test("lead with quantified outcomes without moving a forecast", () => {
  const report =
    "Kami mengganti mesin. Proses ini membantu kami mengurangi biaya dari 500 menjadi 300 rupiah.";
  assert.equal(
    leadWithResult(report),
    "Biaya turun dari 500 menjadi 300 rupiah. Kami mengganti mesin.",
  );
  const forecast = report.replace("membantu", "mungkin membantu");
  assert.equal(leadWithResult(forecast), forecast);
});
test("long passages do not prime the model with unrelated sample facts", () => {
  const prompt = buildSystemPrompt({ ...options, tone: "Casual" }, source);
  assert.doesNotMatch(prompt, /persaingan makin ketat/);
  assert.match(prompt, /nggak/);
});

test("an introductory clause containing a date survives planning", () => {
  const original = "Di era digital 2025, biaya berubah.";
  assert.equal(planIndonesian(original, options), original);
});
