<div align="center">

# Verba

### Rewrite locally. Keep your words on your device.

A browser based writing editor with local WebGPU inference, document import, and multilingual tone controls.

[Quick start](#quick-start) · [Features](#what-you-can-do) · [Privacy](#privacy) · [Credits](CREDITS.md)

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

## Project status

This is a prototype. Small local models can produce awkward wording, miss context, or change meaning. The built in rewriting rules and style checks are not authorship detectors, and no AI detector score can establish who wrote a passage. Please verify names, numbers, claims, and citations before using the output.

## Development checks

```sh
node --test tests/*.mjs
npx tsc --noEmit
npm run build
```

Serve the contents of `dist/` over HTTPS. Relative asset paths support deployment under a subdirectory.

---

[Third party credits and model licenses](CREDITS.md)
