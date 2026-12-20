# Verba

A static text editor that rewrites passages locally with WebLLM and WebGPU. Import TXT, Markdown, PDF, DOCX or PPTX, compare edits, and copy or export text and Markdown.

## Languages

Auto-detect scores scripts and common words locally across 20 languages, including Bahasa Indonesia. The selector summarizes the document. Each editable passage gets its own language hints, with the document as a fallback for ambiguous text. Choose a language manually for short passages. For Bahasa Indonesia, Casual uses everyday Indonesian with restrained slang. Natural and Concise use direct semi-formal wording, and Academic uses a formal register.

Mixed passages automatically request preservation of intentional language switches. Enable **Keep mixed languages** to request this even when a short phrase falls below the detection threshold. The detector uses heuristics. Model quality varies across languages, so review the output for changes to meaning and terminology.

## Run locally

Use Node.js 24 or later and npm.

```sh
npm ci
npm run dev
```

Open the localhost URL in a WebGPU-enabled browser. The first model load downloads weights and runtime assets from external hosts. Detection, document parsing and generation run on your device. Browser caches can be evicted.

## Verify and deploy

```sh
node --test tests/*.mjs
npx tsc --noEmit
npm run build
```

Serve the contents of `dist/` over HTTPS. Vite uses relative asset paths for deployment under a subdirectory. The project skills are development references and stay out of the static build.

---

[Credits, model licenses and third-party acknowledgments](CREDITS.md)
