import { editIndonesian, planIndonesian } from "./core/editor";
import { useState } from "react";
import { chunks } from "./core/chunker";
import {
  resolveLanguage,
  type Detection,
  type Selection,
} from "./core/language";
import { postprocess } from "./core/postprocess";
import type { InferenceAdapter, Options } from "./runtime";

export function useHumanizer(ai: InferenceAdapter) {
  const [output, write] = useState("");
  async function generate(
    input: string,
    {
      language,
      ...options
    }: Omit<Options, "language"> & { language: Selection },
    detected: Detection,
    say: (message: string) => void,
    progress: (fraction: number) => void,
  ) {
    const queue = chunks(input);
    let text = "",
      count = 0;
    const total = queue.filter((p) => p.edit).length;
    write("");
    for (const part of queue) {
      if (!part.edit) {
        text += part.text;
        continue;
      }
      say("Rewriting passage " + ++count + " of " + total);
      progress((count - 1) / total);
      let partial = "",
        frame = 0;
      const resolved = resolveLanguage(
        part.language.primary ? part.language : detected,
        language,
      );
      const request = { ...options, language: resolved };
      const passage =
        resolved.primary === "id"
          ? planIndonesian(part.text, request)
          : part.text;
      try {
        await ai.humanize(passage, request, (s) => {
          partial += s;
          if (!frame)
            frame = requestAnimationFrame(() => {
              frame = 0;
              write(
                text + partial.replace(/^\s*<think>[\s\S]*?<\/think>\s*/, ""),
              );
            });
        });
      } finally {
        cancelAnimationFrame(frame);
      }
      const cleaned =
        resolved.primary === "id"
          ? await editIndonesian(
              ai,
              part.text,
              partial,
              { ...options, language: resolved },
              () => {
                write(text + postprocess(partial, resolved));
                say("Editing passage " + count + " of " + total);
                progress((count - 0.5) / total);
              },
            )
          : postprocess(partial, resolved);
      if (!cleaned) throw Error("Empty response. Try another model.");
      text += cleaned;
      write(text);
    }
    write(text);
  }
  return { output, write, generate };
}
