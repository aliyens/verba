<div align="center">

<img src="public/verba-mark.svg" alt="Verba logo" width="88" height="88" />

# Verba

### Rewrite locally. Keep your words on your device.

A browser based writing editor with local WebGPU inference, document import, and multilingual tone controls.

[Live demo](https://aliyens.github.io/verba/) · [Quick start](#quick-start) · [Features](#what-you-can-do) · [Privacy](#privacy) · [Credits](CREDITS.md)

</div>

> **Vibe coded project:** Verba was built with AI assistance and is still experimental. Review generated text carefully. Language quality, factual preservation, and browser compatibility vary by model and device.

## See it in action

The first image shows the editor before a run. The second uses a sample Indonesian rewrite to show the input and output layout. Its output is a UI demonstration, not a fresh model run.

| Editor | Indonesian rewrite example |
| --- | --- |
| ![Verba editor with local model and tone controls](docs/screenshots/verba-editor.png) | ![Verba showing Indonesian input and a sample humanized result](docs/screenshots/verba-indonesian-example.png) |

## What you can do

- Rewrite text locally with WebLLM and WebGPU. Model weights are downloaded to the browser on first use.
- Import TXT, Markdown, PDF, DOCX, and PPTX files.
- Choose Natural, Casual, Concise, or Academic tone.
- Work across 20 detected languages, with Indonesian register controls and mixed language handling.
- Review edits, then copy or export the result as plain text or Markdown.

## Quick start

**Requirements:** Node.js 24 or later, npm, and a WebGPU enabled browser. Run through localhost or HTTPS.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Choose a model and confirm its download. Subsequent visits may reuse the browser cache, which the browser can clear at any time.

## Privacy

Text parsing and inference run in the browser. Verba has no application backend and does not send your writing to an inference API. The first model load fetches model files and runtime assets from their configured hosts. Those downloads are separate from your text.

## Performance snapshot

Measured locally in Verba’s Orca browser on the hardware below, using the cached **Qwen3-1.7B q4f16** model and the 66-word Indonesian passage from [the editing retest](docs/indonesian-retest.md). Three warm runs were timed with the editor’s two-pass Indonesian flow. Timing starts when Humanize is pressed and ends when the final output appears. Model download and initial model loading are excluded.

| Tone | End-to-end time | First rewrite | Editorial pass | Output |
| --- | ---: | ---: | ---: | ---: |
| Natural | 4.96 s | 2.51 s | 2.43 s | 47 words |
| Casual | 4.78 s | 2.37 s | 2.40 s | 46 words |
| Natural repeat | 4.84 s | 2.40 s | 2.42 s | 47 words |

The outputs retained the 45-to-20-minute editing figures and the requirement for two editors to approve publication. The style linter passed both samples but missed a Casual misspelling (`tepu` for `tepat`), showing that automated style checks can miss errors and the output still needs proofreading. These are single passage results, not a general speed or writing quality guarantee. This run did not measure cold download time or peak memory.

**Test machine:** MacBook Air with Apple M4, 10 CPU cores, 10 GPU cores, and 16 GB unified memory. **System:** macOS 27.2.1. **Browser:** Orca’s embedded browser, Chromium 156.0.8078.129, with WebGPU available. The browser reports a legacy macOS user-agent string, so the OS version above comes from the host system.

## Project status

This is a prototype. Small local models can produce awkward wording, miss context, or change meaning. The built in rewriting rules and style checks are not authorship detectors, and no AI detector score can establish who wrote a passage. Please verify names, numbers, claims, and citations before using the output.

## Development checks

```sh
node --test tests/*.mjs
npx tsc --noEmit
npm run build
```

Pushes to `main` run [the GitHub Actions Pages workflow](.github/workflows/pages.yml), which tests, type-checks, builds `dist/`, and deploys it to [aliyens.github.io/verba](https://aliyens.github.io/verba/). Relative asset paths support the repository subpath.

---

[Third party credits and model licenses](CREDITS.md)
