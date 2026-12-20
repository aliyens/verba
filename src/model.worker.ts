import {
  CreateMLCEngine,
  hasModelInCache,
  deleteModelAllInfoInCache,
  type MLCEngine,
} from "@mlc-ai/web-llm";
import { buildSystemPrompt } from "./core/prompts";
import type { Options } from "./runtime";
let engine: MLCEngine;
let qwen = false;
self.onmessage = async ({ data: d }) => {
  try {
    if (d.kind === "inspect") {
      const gpu = await navigator.gpu?.requestAdapter();
      if (!gpu)
        throw Error(
          "WebGPU unavailable. Use HTTPS or localhost and a WebGPU-enabled browser such as recent Chrome or Edge.",
        );
      const id =
        d.model +
        "-q4f" +
        (gpu.features.has("shader-f16") ? "16" : "32") +
        "_1-MLC";
      if (d.clear) await deleteModelAllInfoInCache(id);
      postMessage({ result: { id, cached: await hasModelInCache(id) } });
      return;
    }
    if (d.kind === "load") {
      qwen = d.id.startsWith("Qwen3");
      engine = await CreateMLCEngine(
        d.id,
        { initProgressCallback: (p) => postMessage({ progress: p.progress }) },
        { context_window_size: 2048 },
      );
    } else {
      const { temperature, language, tone }: Options = d.options;
      const messages = [
        {
          role: "system" as const,
          content: buildSystemPrompt(d.options, d.text),
        },
        { role: "user" as const, content: d.text },
      ];
      if (import.meta.env.DEV) {
        console.debug("[verba] prompt", {
          language,
          tone,
          isMixed: language.isMixed,
          messages,
        });
      }
      const stream = await engine.chat.completions.create({
        stream: true,
        temperature,
        top_p: 0.95,
        repetition_penalty: 1.1,
        max_tokens: 1000,
        extra_body: qwen ? { enable_thinking: false } : undefined,
        messages,
      });
      for await (const item of stream) {
        const c = item.choices[0];
        if (c?.finish_reason === "length")
          throw Error("Output truncated. Try a shorter passage.");
        const token = c?.delta.content;
        if (token) postMessage({ token });
      }
    }
    postMessage({ result: true });
  } catch (e) {
    postMessage({ error: String(e) });
  }
};
