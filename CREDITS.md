# Verba credits

## Editorial sources and development skills

The project stores skills under `.agents/skills/`. [skills-lock.json](skills-lock.json) records the sources and revisions. Verba uses short, independently worded prompts. No skill runner, reference corpus or raw skill file is sent to the model.

| Source | Contribution | License |
| --- | --- | --- |
| [gencharitaci/humanize-skills](https://github.com/gencharitaci/humanize-skills) © Adem Kurtipek | Adapted the 20-language catalog, native rhythm guidance and voice-preserving editing approach into short cadence hints and tone rules. The detector and scoring are Verba implementations. | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Source terms](https://github.com/gencharitaci/humanize-skills/blob/main/LICENSE.md) |
| [onesoira/humanizer-bahasa-indonesia](https://github.com/onesoira/humanizer-bahasa-indonesia) © 2026 Ario Seno | Natural formal and semi-formal Indonesian, direct wording and avoiding automatic transitions. Locally renamed to avoid a duplicate skill name. | [MIT](https://github.com/onesoira/humanizer-bahasa-indonesia/blob/43887b856073f753868e281832926b8cc3fc7fe3/LICENSE) |
| [ardha27/humanizer-id](https://github.com/ardha27/humanizer-id) © 2026 Hermes Agent (Raphael) | Conversational Indonesian, consistent pronoun pairs and restrained slang. | [MIT](https://github.com/ardha27/humanizer-id/blob/a97d2755b0bd03f422d4e1527b925263dec2eb9d/LICENSE) |
| [yanstd888/humanizer-lint](https://github.com/yanstd888/humanizer-lint) © 2026 yanstd888 | Evaluated its eight lexical packs for local checks. The analyzer imports Node filesystem, path and utility modules. A browser implementation could lazy-load individual JSON packs and implement matching separately. No lint pass ships. | [MIT](https://github.com/yanstd888/humanizer-lint/blob/aa239a905ecc8df349d2e803c35e4642137df264/LICENSE) |
| [blader/humanizer](https://github.com/blader/humanizer) © 2025 Siqi Chen | Preserve the writer’s voice and remove formulaic openings and inflated claims. | [MIT](https://github.com/blader/humanizer/blob/772ddef05eaca885ea74a24eb3ff56c96a200a3b/LICENSE) |
| [anthropics/skills](https://github.com/anthropics/skills) | Frontend design guidance | [Apache-2.0](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design/LICENSE.txt) |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | React performance guidance | [MIT](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-best-practices/SKILL.md) |
| [antfu/skills](https://github.com/antfu/skills) | Vite build guidance by Anthony Fu | [MIT](https://github.com/antfu/skills/blob/main/LICENSE.md) |

The casual Indonesian skill includes development examples from [LorthGyu/indonesian-slang-lexicon](https://huggingface.co/datasets/LorthGyu/indonesian-slang-lexicon) (MIT) and [MMumtazSakho/bahasa-gaul-indo](https://huggingface.co/datasets/MMumtazSakho/bahasa-gaul-indo) (Check repository). Neither dataset is part of the app bundle. The formal Indonesian skill cites [Wikipedia contributors, Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) (Check repository).

## Models

[MLC AI](https://github.com/mlc-ai/web-llm) supplies the WebLLM runtime and the linked quantized model repositories. Each ID links to the exact model URL in the installed WebLLM catalog. The license column identifies the upstream model terms. Model files are downloaded separately from the static site.

| WebLLM model ID | Original model and creator | Upstream license |
| --- | --- | --- |
| [SmolLM2-360M-Instruct-q4f16_1-MLC](https://huggingface.co/mlc-ai/SmolLM2-360M-Instruct-q4f16_1-MLC) | [Hugging Face · SmolLM2-360M-Instruct](https://huggingface.co/HuggingFaceTB/SmolLM2-360M-Instruct) | [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) |
| [SmolLM2-360M-Instruct-q4f32_1-MLC](https://huggingface.co/mlc-ai/SmolLM2-360M-Instruct-q4f32_1-MLC) | [Hugging Face · SmolLM2-360M-Instruct](https://huggingface.co/HuggingFaceTB/SmolLM2-360M-Instruct) | [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) |
| [Llama-3.2-1B-Instruct-q4f16_1-MLC](https://huggingface.co/mlc-ai/Llama-3.2-1B-Instruct-q4f16_1-MLC) | [Meta · Llama-3.2-1B-Instruct](https://huggingface.co/meta-llama/Llama-3.2-1B-Instruct) | [Llama 3.2 Community License](https://huggingface.co/meta-llama/Llama-3.2-1B-Instruct/blob/main/LICENSE.txt) |
| [Llama-3.2-1B-Instruct-q4f32_1-MLC](https://huggingface.co/mlc-ai/Llama-3.2-1B-Instruct-q4f32_1-MLC) | [Meta · Llama-3.2-1B-Instruct](https://huggingface.co/meta-llama/Llama-3.2-1B-Instruct) | [Llama 3.2 Community License](https://huggingface.co/meta-llama/Llama-3.2-1B-Instruct/blob/main/LICENSE.txt) |
| [Qwen3-1.7B-q4f16_1-MLC](https://huggingface.co/mlc-ai/Qwen3-1.7B-q4f16_1-MLC) | [Qwen Team, Alibaba · Qwen3-1.7B](https://huggingface.co/Qwen/Qwen3-1.7B) | [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) |
| [Qwen3-1.7B-q4f32_1-MLC](https://huggingface.co/mlc-ai/Qwen3-1.7B-q4f32_1-MLC) | [Qwen Team, Alibaba · Qwen3-1.7B](https://huggingface.co/Qwen/Qwen3-1.7B) | [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) |
| [Llama-3.2-3B-Instruct-q4f16_1-MLC](https://huggingface.co/mlc-ai/Llama-3.2-3B-Instruct-q4f16_1-MLC) | [Meta · Llama-3.2-3B-Instruct](https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct) | [Llama 3.2 Community License](https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct/blob/main/LICENSE.txt) |
| [Llama-3.2-3B-Instruct-q4f32_1-MLC](https://huggingface.co/mlc-ai/Llama-3.2-3B-Instruct-q4f32_1-MLC) | [Meta · Llama-3.2-3B-Instruct](https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct) | [Llama 3.2 Community License](https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct/blob/main/LICENSE.txt) |

## Runtime packages

| Package | Version | Purpose | License |
| --- | --- | --- | --- |
| [@fontsource-variable/manrope](https://www.npmjs.com/package/@fontsource-variable/manrope/v/5.3.2) | 5.3.2 | Local variable typeface | OFL-1.1 |
| [@mlc-ai/web-llm](https://www.npmjs.com/package/@mlc-ai/web-llm/v/0.2.89) | 0.2.89 | WebGPU inference and model cache | Apache-2.0 |
| [@xmldom/xmldom](https://www.npmjs.com/package/@xmldom/xmldom/v/0.9.12) | 0.9.12 | Office XML parsing in workers | MIT |
| [diff](https://www.npmjs.com/package/diff/v/9.0.0) | 9.0.0 | Word-level edit comparison | BSD-3-Clause |
| [jszip](https://www.npmjs.com/package/jszip/v/3.10.2) | 3.10.2 | DOCX and PPTX archives | (MIT OR GPL-3.0-or-later) |
| [lucide-react](https://www.npmjs.com/package/lucide-react/v/1.94.0) | 1.94.0 | Interface icons | ISC |
| [pdfjs-dist](https://www.npmjs.com/package/pdfjs-dist/v/6.5.438) | 6.5.438 | PDF.js text extraction | Apache-2.0 |
| [react](https://www.npmjs.com/package/react/v/19.3.1) | 19.3.1 | Components and state | MIT |
| [react-dom](https://www.npmjs.com/package/react-dom/v/19.3.1) | 19.3.1 | DOM rendering | MIT |

[Manrope](https://github.com/googlefonts/manrope) © 2019 The Manrope Project Authors, SIL Open Font License 1.1. Lucide credits [Feather](https://github.com/feathericons/feather) for derived icons under MIT. See the [Lucide license](https://lucide.dev/license) for both notices.

## Development packages

| Package | Version | Purpose | License |
| --- | --- | --- | --- |
| [@types/react](https://www.npmjs.com/package/@types/react/v/19.3.4) | 19.3.4 | React type definitions | MIT |
| [@types/react-dom](https://www.npmjs.com/package/@types/react-dom/v/19.3.0) | 19.3.0 | DOM renderer type definitions | MIT |
| [@webgpu/types](https://www.npmjs.com/package/@webgpu/types/v/0.1.74) | 0.1.74 | WebGPU type definitions | BSD-3-Clause |
| [typescript](https://www.npmjs.com/package/typescript/v/7.1.2) | 7.1.2 | Static type checking | Apache-2.0 |
| [vite](https://www.npmjs.com/package/vite/v/8.4.4) | 8.4.4 | Development server, bundled workers and static build | MIT |

## Transitive and optional packages

The [npm lockfile](package-lock.json) includes platform variants. Only applicable packages are installed on each platform.

| Package | Version | Purpose | License |
| --- | --- | --- | --- |
| [@mlc-ai/web-runtime](https://www.npmjs.com/package/@mlc-ai/web-runtime/v/0.28.0-dev2) | 0.28.0-dev2 | Indirect | Apache-2.0 |
| [@mlc-ai/web-tokenizers](https://www.npmjs.com/package/@mlc-ai/web-tokenizers/v/0.1.6) | 0.1.6 | Indirect | Apache-2.0 |
| [@mlc-ai/web-xgrammar](https://www.npmjs.com/package/@mlc-ai/web-xgrammar/v/0.1.27) | 0.1.27 | Indirect | Apache-2.0 |
| [@napi-rs/canvas](https://www.npmjs.com/package/@napi-rs/canvas/v/1.2.1) | 1.2.1 | Optional | MIT |
| [@napi-rs/canvas-android-arm64](https://www.npmjs.com/package/@napi-rs/canvas-android-arm64/v/1.2.1) | 1.2.1 | Optional | MIT |
| [@napi-rs/canvas-darwin-arm64](https://www.npmjs.com/package/@napi-rs/canvas-darwin-arm64/v/1.2.1) | 1.2.1 | Optional | MIT |
| [@napi-rs/canvas-darwin-x64](https://www.npmjs.com/package/@napi-rs/canvas-darwin-x64/v/1.2.1) | 1.2.1 | Optional | MIT |
| [@napi-rs/canvas-linux-arm-gnueabihf](https://www.npmjs.com/package/@napi-rs/canvas-linux-arm-gnueabihf/v/1.2.1) | 1.2.1 | Optional | MIT |
| [@napi-rs/canvas-linux-arm64-gnu](https://www.npmjs.com/package/@napi-rs/canvas-linux-arm64-gnu/v/1.2.1) | 1.2.1 | Optional | MIT |
| [@napi-rs/canvas-linux-arm64-musl](https://www.npmjs.com/package/@napi-rs/canvas-linux-arm64-musl/v/1.2.1) | 1.2.1 | Optional | MIT |
| [@napi-rs/canvas-linux-riscv64-gnu](https://www.npmjs.com/package/@napi-rs/canvas-linux-riscv64-gnu/v/1.2.1) | 1.2.1 | Optional | MIT |
| [@napi-rs/canvas-linux-x64-gnu](https://www.npmjs.com/package/@napi-rs/canvas-linux-x64-gnu/v/1.2.1) | 1.2.1 | Optional | MIT |
| [@napi-rs/canvas-linux-x64-musl](https://www.npmjs.com/package/@napi-rs/canvas-linux-x64-musl/v/1.2.1) | 1.2.1 | Optional | MIT |
| [@napi-rs/canvas-win32-arm64-msvc](https://www.npmjs.com/package/@napi-rs/canvas-win32-arm64-msvc/v/1.2.1) | 1.2.1 | Optional | MIT |
| [@napi-rs/canvas-win32-x64-msvc](https://www.npmjs.com/package/@napi-rs/canvas-win32-x64-msvc/v/1.2.1) | 1.2.1 | Optional | MIT |
| [@oxc-project/types](https://www.npmjs.com/package/@oxc-project/types/v/0.163.0) | 0.163.0 | Indirect | MIT |
| [@rolldown/binding-android-arm-eabi](https://www.npmjs.com/package/@rolldown/binding-android-arm-eabi/v/1.5.1) | 1.5.1 | Optional | MIT |
| [@rolldown/binding-android-arm64](https://www.npmjs.com/package/@rolldown/binding-android-arm64/v/1.5.1) | 1.5.1 | Optional | MIT |
| [@rolldown/binding-darwin-arm64](https://www.npmjs.com/package/@rolldown/binding-darwin-arm64/v/1.5.1) | 1.5.1 | Optional | MIT |
| [@rolldown/binding-darwin-x64](https://www.npmjs.com/package/@rolldown/binding-darwin-x64/v/1.5.1) | 1.5.1 | Optional | MIT |
| [@rolldown/binding-freebsd-x64](https://www.npmjs.com/package/@rolldown/binding-freebsd-x64/v/1.5.1) | 1.5.1 | Optional | MIT |
| [@rolldown/binding-linux-arm-gnueabihf](https://www.npmjs.com/package/@rolldown/binding-linux-arm-gnueabihf/v/1.5.1) | 1.5.1 | Optional | MIT |
| [@rolldown/binding-linux-arm64-gnu](https://www.npmjs.com/package/@rolldown/binding-linux-arm64-gnu/v/1.5.1) | 1.5.1 | Optional | MIT |
| [@rolldown/binding-linux-arm64-musl](https://www.npmjs.com/package/@rolldown/binding-linux-arm64-musl/v/1.5.1) | 1.5.1 | Optional | MIT |
| [@rolldown/binding-linux-ppc64-gnu](https://www.npmjs.com/package/@rolldown/binding-linux-ppc64-gnu/v/1.5.1) | 1.5.1 | Optional | MIT |
| [@rolldown/binding-linux-s390x-gnu](https://www.npmjs.com/package/@rolldown/binding-linux-s390x-gnu/v/1.5.1) | 1.5.1 | Optional | MIT |
| [@rolldown/binding-linux-x64-gnu](https://www.npmjs.com/package/@rolldown/binding-linux-x64-gnu/v/1.5.1) | 1.5.1 | Optional | MIT |
| [@rolldown/binding-linux-x64-musl](https://www.npmjs.com/package/@rolldown/binding-linux-x64-musl/v/1.5.1) | 1.5.1 | Optional | MIT |
| [@rolldown/binding-openharmony-arm64](https://www.npmjs.com/package/@rolldown/binding-openharmony-arm64/v/1.5.1) | 1.5.1 | Optional | MIT |
| [@rolldown/binding-wasm32-wasi](https://www.npmjs.com/package/@rolldown/binding-wasm32-wasi/v/1.5.1) | 1.5.1 | Optional | MIT |
| [@rolldown/binding-win32-arm64-msvc](https://www.npmjs.com/package/@rolldown/binding-win32-arm64-msvc/v/1.5.1) | 1.5.1 | Optional | MIT |
| [@rolldown/binding-win32-x64-msvc](https://www.npmjs.com/package/@rolldown/binding-win32-x64-msvc/v/1.5.1) | 1.5.1 | Optional | MIT |
| [@rolldown/pluginutils](https://www.npmjs.com/package/@rolldown/pluginutils/v/1.1.2) | 1.1.2 | Indirect | MIT |
| [@types/chrome](https://www.npmjs.com/package/@types/chrome/v/0.0.266) | 0.0.266 | Indirect | MIT |
| [@types/filesystem](https://www.npmjs.com/package/@types/filesystem/v/0.0.36) | 0.0.36 | Indirect | MIT |
| [@types/filewriter](https://www.npmjs.com/package/@types/filewriter/v/0.0.33) | 0.0.33 | Indirect | MIT |
| [@types/har-format](https://www.npmjs.com/package/@types/har-format/v/1.2.16) | 1.2.16 | Indirect | MIT |
| [@typescript/typescript-aix-ppc64](https://www.npmjs.com/package/@typescript/typescript-aix-ppc64/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [@typescript/typescript-android-arm64](https://www.npmjs.com/package/@typescript/typescript-android-arm64/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [@typescript/typescript-darwin-arm64](https://www.npmjs.com/package/@typescript/typescript-darwin-arm64/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [@typescript/typescript-darwin-x64](https://www.npmjs.com/package/@typescript/typescript-darwin-x64/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [@typescript/typescript-freebsd-arm64](https://www.npmjs.com/package/@typescript/typescript-freebsd-arm64/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [@typescript/typescript-freebsd-x64](https://www.npmjs.com/package/@typescript/typescript-freebsd-x64/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [@typescript/typescript-linux-arm](https://www.npmjs.com/package/@typescript/typescript-linux-arm/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [@typescript/typescript-linux-arm64](https://www.npmjs.com/package/@typescript/typescript-linux-arm64/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [@typescript/typescript-linux-loong64](https://www.npmjs.com/package/@typescript/typescript-linux-loong64/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [@typescript/typescript-linux-mips64el](https://www.npmjs.com/package/@typescript/typescript-linux-mips64el/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [@typescript/typescript-linux-ppc64](https://www.npmjs.com/package/@typescript/typescript-linux-ppc64/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [@typescript/typescript-linux-riscv64](https://www.npmjs.com/package/@typescript/typescript-linux-riscv64/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [@typescript/typescript-linux-s390x](https://www.npmjs.com/package/@typescript/typescript-linux-s390x/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [@typescript/typescript-linux-x64](https://www.npmjs.com/package/@typescript/typescript-linux-x64/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [@typescript/typescript-netbsd-arm64](https://www.npmjs.com/package/@typescript/typescript-netbsd-arm64/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [@typescript/typescript-netbsd-x64](https://www.npmjs.com/package/@typescript/typescript-netbsd-x64/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [@typescript/typescript-openbsd-arm64](https://www.npmjs.com/package/@typescript/typescript-openbsd-arm64/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [@typescript/typescript-openbsd-x64](https://www.npmjs.com/package/@typescript/typescript-openbsd-x64/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [@typescript/typescript-sunos-x64](https://www.npmjs.com/package/@typescript/typescript-sunos-x64/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [@typescript/typescript-win32-arm64](https://www.npmjs.com/package/@typescript/typescript-win32-arm64/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [@typescript/typescript-win32-x64](https://www.npmjs.com/package/@typescript/typescript-win32-x64/v/7.1.2) | 7.1.2 | Optional | Apache-2.0 |
| [core-util-is](https://www.npmjs.com/package/core-util-is/v/1.0.3) | 1.0.3 | Indirect | MIT |
| [csstype](https://www.npmjs.com/package/csstype/v/3.2.4) | 3.2.4 | Indirect | MIT |
| [detect-libc](https://www.npmjs.com/package/detect-libc/v/2.1.2) | 2.1.2 | Indirect | Apache-2.0 |
| [fdir](https://www.npmjs.com/package/fdir/v/6.5.0) | 6.5.0 | Indirect | MIT |
| [fsevents](https://www.npmjs.com/package/fsevents/v/2.3.3) | 2.3.3 | Optional | MIT |
| [immediate](https://www.npmjs.com/package/immediate/v/3.0.6) | 3.0.6 | Indirect | MIT |
| [inherits](https://www.npmjs.com/package/inherits/v/2.0.4) | 2.0.4 | Indirect | ISC |
| [isarray](https://www.npmjs.com/package/isarray/v/1.0.0) | 1.0.0 | Indirect | MIT |
| [lie](https://www.npmjs.com/package/lie/v/3.3.0) | 3.3.0 | Indirect | MIT |
| [lightningcss](https://www.npmjs.com/package/lightningcss/v/1.33.0) | 1.33.0 | Indirect | MPL-2.0 |
| [lightningcss-android-arm64](https://www.npmjs.com/package/lightningcss-android-arm64/v/1.33.0) | 1.33.0 | Optional | MPL-2.0 |
| [lightningcss-darwin-arm64](https://www.npmjs.com/package/lightningcss-darwin-arm64/v/1.33.0) | 1.33.0 | Optional | MPL-2.0 |
| [lightningcss-darwin-x64](https://www.npmjs.com/package/lightningcss-darwin-x64/v/1.33.0) | 1.33.0 | Optional | MPL-2.0 |
| [lightningcss-freebsd-x64](https://www.npmjs.com/package/lightningcss-freebsd-x64/v/1.33.0) | 1.33.0 | Optional | MPL-2.0 |
| [lightningcss-linux-arm-gnueabihf](https://www.npmjs.com/package/lightningcss-linux-arm-gnueabihf/v/1.33.0) | 1.33.0 | Optional | MPL-2.0 |
| [lightningcss-linux-arm64-gnu](https://www.npmjs.com/package/lightningcss-linux-arm64-gnu/v/1.33.0) | 1.33.0 | Optional | MPL-2.0 |
| [lightningcss-linux-arm64-musl](https://www.npmjs.com/package/lightningcss-linux-arm64-musl/v/1.33.0) | 1.33.0 | Optional | MPL-2.0 |
| [lightningcss-linux-x64-gnu](https://www.npmjs.com/package/lightningcss-linux-x64-gnu/v/1.33.0) | 1.33.0 | Optional | MPL-2.0 |
| [lightningcss-linux-x64-musl](https://www.npmjs.com/package/lightningcss-linux-x64-musl/v/1.33.0) | 1.33.0 | Optional | MPL-2.0 |
| [lightningcss-win32-arm64-msvc](https://www.npmjs.com/package/lightningcss-win32-arm64-msvc/v/1.33.0) | 1.33.0 | Optional | MPL-2.0 |
| [lightningcss-win32-x64-msvc](https://www.npmjs.com/package/lightningcss-win32-x64-msvc/v/1.33.0) | 1.33.0 | Optional | MPL-2.0 |
| [loglevel](https://www.npmjs.com/package/loglevel/v/1.9.2) | 1.9.2 | Indirect | MIT |
| [nanoid](https://www.npmjs.com/package/nanoid/v/3.3.20) | 3.3.20 | Indirect | MIT |
| [napi-windows-process-start-time](https://www.npmjs.com/package/napi-windows-process-start-time/v/0.1.0) | 0.1.0 | Optional | MIT |
| [pako](https://www.npmjs.com/package/pako/v/1.0.11) | 1.0.11 | Indirect | (MIT AND Zlib) |
| [picocolors](https://www.npmjs.com/package/picocolors/v/1.1.1) | 1.1.1 | Indirect | ISC |
| [picomatch](https://www.npmjs.com/package/picomatch/v/4.0.7) | 4.0.7 | Indirect | MIT |
| [postcss](https://www.npmjs.com/package/postcss/v/8.5.35) | 8.5.35 | Indirect | MIT |
| [process-nextick-args](https://www.npmjs.com/package/process-nextick-args/v/2.0.1) | 2.0.1 | Indirect | MIT |
| [readable-stream](https://www.npmjs.com/package/readable-stream/v/2.3.8) | 2.3.8 | Indirect | MIT |
| [rolldown](https://www.npmjs.com/package/rolldown/v/1.5.1) | 1.5.1 | Indirect | MIT |
| [safe-buffer](https://www.npmjs.com/package/safe-buffer/v/5.1.2) | 5.1.2 | Indirect | MIT |
| [scheduler](https://www.npmjs.com/package/scheduler/v/0.28.0) | 0.28.0 | Indirect | MIT |
| [setimmediate](https://www.npmjs.com/package/setimmediate/v/1.0.5) | 1.0.5 | Indirect | MIT |
| [source-map-js](https://www.npmjs.com/package/source-map-js/v/1.3.0) | 1.3.0 | Indirect | BSD-3-Clause |
| [string_decoder](https://www.npmjs.com/package/string_decoder/v/1.1.1) | 1.1.1 | Indirect | MIT |
| [tinyglobby](https://www.npmjs.com/package/tinyglobby/v/0.2.17) | 0.2.17 | Indirect | MIT |
| [tslib](https://www.npmjs.com/package/tslib/v/2.9.1) | 2.9.1 | Indirect | 0BSD |
| [util-deprecate](https://www.npmjs.com/package/util-deprecate/v/1.0.2) | 1.0.2 | Indirect | MIT |
| [oil-oil/beautify-github-readme](https://github.com/oil-oil/beautify-github-readme) | README layout and screenshot presentation guidance | [MIT](https://github.com/oil-oil/beautify-github-readme/blob/main/LICENSE) |
