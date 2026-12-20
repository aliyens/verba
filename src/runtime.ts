import type { Detection } from "./core/language";
export const models = [
  "SmolLM2-360M-Instruct",
  "Llama-3.2-1B-Instruct",
  "Qwen3-1.7B",
  "Llama-3.2-3B-Instruct",
];
import { tones } from "./tones";
export type Options = {
  tone: keyof typeof tones;
  temperature: number;
  language: Detection;
  keepMixed: boolean;
  editorial?: boolean;
};
export interface InferenceAdapter {
  loadModel(id: string, progress: (n: number) => void): Promise<void>;
  unloadModel(): void;
  humanize(
    text: string,
    options: Options,
    onToken: (s: string) => void,
  ): Promise<void>;
  abort(): void;
  getStatus(): string;
  inspect(
    model: string,
    clear?: boolean,
  ): Promise<{ id: string; cached: boolean }>;
}
class WebLLMAdapter implements InferenceAdapter {
  private worker?: Worker;
  private reject?: (error: Error) => void;
  private loaded = "";
  getStatus() {
    return this.loaded;
  }
  private request<T>(
    data: object,
    token?: (s: string) => void,
    progress?: (n: number) => void,
  ) {
    return new Promise<T>((resolve, reject) => {
      const w = (this.worker ??= new Worker(
        new URL("./model.worker.ts", import.meta.url),
        { type: "module" },
      ));
      this.reject = reject;
      w.onerror = (e) => {
        reject(Error(e.message || "Model worker unavailable"));
        this.abort();
      };
      w.onmessage = ({ data: m }) => {
        if (w !== this.worker) return;
        if (m.error) reject(Error(m.error));
        else if (m.token !== undefined) token?.(m.token);
        else if (m.progress !== undefined) progress?.(m.progress);
        else resolve(m.result);
      };
      w.postMessage(data);
    });
  }
  inspect(model: string, clear = false) {
    return this.request<{ id: string; cached: boolean }>({
      kind: "inspect",
      model,
      clear,
    });
  }
  async loadModel(id: string, p: (n: number) => void) {
    if (this.loaded === id) return;
    if (this.loaded) this.unloadModel();
    await this.request({ kind: "load", id }, undefined, p);
    this.loaded = id;
  }
  humanize(text: string, options: Options, t: (s: string) => void) {
    return this.request<void>({ kind: "generate", text, options }, t);
  }
  abort() {
    this.worker?.terminate();
    this.worker = undefined;
    this.loaded = "";
    this.reject?.(Error("Stopped"));
  }
  unloadModel() {
    this.abort();
  }
}
export interface DocumentParser {
  parse(file: File): Promise<string>;
}
class BrowserParser implements DocumentParser {
  parse(file: File) {
    return new Promise<string>((resolve, reject) => {
      const w = new Worker(new URL("./parser.worker.ts", import.meta.url), {
        type: "module",
      });
      const fail = () => {
        w.terminate();
        reject(
          Error(
            "Cannot read document. Check the format or remove password protection.",
          ),
        );
      };
      w.onerror = fail;
      w.onmessage = ({ data }) => {
        if (typeof data.text !== "string" && typeof data.error !== "string")
          return;
        w.terminate();
        if (data.error) reject(Error(data.error));
        else resolve(data.text);
      };
      w.postMessage(file);
    });
  }
}
export function runtime(): { ai: InferenceAdapter; parser: DocumentParser } {
  return { ai: new WebLLMAdapter(), parser: new BrowserParser() };
}
