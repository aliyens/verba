import { useState, useRef, useMemo } from "react";
import { createRoot } from "react-dom/client";
import {
  Feather,
  ShieldCheck,
  Cpu,
  ChevronDown,
  SlidersHorizontal,
  Sparkles,
  Upload,
  Clipboard,
  Copy,
  Trash2,
  Download,
  ArrowRight,
  Square,
  X,
  AlignLeft,
  Leaf,
  GraduationCap,
  MessageCircle,
  Scissors,
  Settings2,
  CodeXml,
} from "lucide-react";
import { diffWords } from "diff";
import { runtime, models, type Options } from "./runtime";
import { tones } from "./tones";
import { useHumanizer } from "./useHumanizer";
import { ControlsBar } from "./ControlsBar";
import { detectLanguage, type Selection } from "./core/language";
import "@fontsource-variable/manrope";
import "./style.css";

const { ai, parser } = runtime();
const mobile =
  matchMedia("(pointer: coarse), (max-width: 760px)").matches ||
  /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
const sizes = ["0.3–0.6", "0.8–1.2", "1.2–1.8", "2.1–3"];
const tiers = ["Ultra-light", "Fast", "Balanced", "Higher quality"];
const icons = [Leaf, MessageCircle, Scissors, GraduationCap];
function stats(s: string) {
  return (
    (s.match(/\S+/g)?.length || 0) + " words  ·  " + s.length + " characters"
  );
}
function App() {
  const [notice, show] = useState(mobile && !sessionStorage.verbaDismissed);
  const [model, choose] = useState(mobile ? 0 : 2);
  const [tone, setTone] = useState<Options["tone"]>("Natural");
  const [temperature, temp] = useState(0.95);
  const [input, edit] = useState("");
  const { output, write, generate } = useHumanizer(ai);
  const [diff, toggle] = useState(false),
    [drawer, expand] = useState(false);
  const [job, busy] = useState(""),
    [status, say] = useState(""),
    [percent, progress] = useState(0);
  const file = useRef<HTMLInputElement>(null),
    result = useRef<HTMLElement>(null);
  const [language, setLanguage] = useState<Selection>("auto");
  const [keepMixed, setMixed] = useState(false);
  const detected = useMemo(() => detectLanguage(input), [input]);
  const changes = useMemo(
    () =>
      diff && !job
        ? diffWords(input, output, { timeout: 100 })?.map((p, i) =>
            p.added ? (
              <ins key={i}>{p.value}</ins>
            ) : p.removed ? (
              <del key={i}>{p.value}</del>
            ) : (
              p.value
            ),
          )
        : null,
    [diff, job, input, output],
  );
  function update(s: string) {
    edit(s);
    write("");
    say("");
  }
  async function importFile(f?: File) {
    if (job || !f) return;
    busy("import");
    try {
      update(await parser.parse(f));
    } catch (e) {
      say(String(e));
    } finally {
      busy("");
    }
  }
  async function run(clear = false) {
    if (job) return;
    if (
      !clear &&
      mobile &&
      model === 3 &&
      !confirm(
        "Desktop recommended. This 3B model may exhaust mobile GPU memory and crash the tab. Continue?",
      )
    )
      return;
    busy("model");
    progress(0);
    say("Checking WebGPU…");
    try {
      if (clear) ai.unloadModel();
      const { id, cached } = await ai.inspect(models[model], clear);
      if (clear) {
        say("Selected model cache cleared.");
        return;
      }
      if (
        !cached &&
        !confirm(
          "Download " +
            id +
            " (approximately " +
            sizes[model] +
            " GB)? Cellular data charges may apply. Wi-Fi recommended. Your text stays on this device.",
        )
      ) {
        say("");
        return;
      }
      say(cached ? "Loading cached model…" : "Downloading model…");
      await ai.loadModel(id, progress);
      busy("generate");
      if (innerWidth < 761)
        result.current?.scrollIntoView({ behavior: "smooth" });
      await generate(
        input,
        { tone, temperature, keepMixed, language },
        detected,
        say,
        progress,
      );
      say("Model ready · " + id);
    } catch (e) {
      ai.abort();
      say(String(e).slice(0, 230));
    } finally {
      busy("");
    }
  }
  function save(ext: string) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([output], { type: "text/plain" }));
    a.download = "verba." + ext;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  return (
    <>
      <header>
        <nav>
          <strong>
            <Feather />
            Verba
          </strong>
          <span className="privacy">
            <ShieldCheck />
            100% local
          </span>
          <a
            className="github-link"
            href="https://github.com/aliyens/verba"
            target="_blank"
            rel="noreferrer"
            aria-label="Verba on GitHub"
            title="View Verba on GitHub"
          >
            <CodeXml />
            <span>GitHub</span>
          </a>
          <label className="select">
            <Cpu />
            {models[model]
              .replace("-Instruct", "")
              .replace("SmolLM2-", "SmolLM2 ")
              .replace("Llama-3.2-", "Llama 3.2 ")
              .replace("Qwen3-", "Qwen3 ")}
            <ChevronDown />
            <select
              aria-label="Model"
              disabled={!!job}
              value={model}
              onChange={(e) => {
                ai.unloadModel();
                choose(+e.target.value);
                say("");
              }}
            >
              {models.map((m, i) => (
                <option key={m} value={i}>
                  {tiers[i]} · {m}
                  {mobile && i === 3 ? " · Desktop recommended" : ""}
                </option>
              ))}
            </select>
          </label>
        </nav>
      </header>
      <main>
        {notice && (
          <aside>
            While mobile usage is supported, for the best results we advise
            using this on a desktop or laptop.
            <button
              aria-label="Dismiss"
              onClick={() => {
                show(false);
                sessionStorage.verbaDismissed = "1";
              }}
            >
              <X />
            </button>
          </aside>
        )}
        <h1>
          Text <em>Humanizer</em>
        </h1>
        <p>Make your writing sound more natural, right in your browser.</p>
        <div className="tools">
          <button className="mobile" onClick={() => expand(!drawer)}>
            <SlidersHorizontal />
            {tone}
            <ChevronDown />
          </button>
          <div className={"tones " + (drawer ? "open" : "")}>
            {(Object.keys(tones) as Options["tone"][]).map((t, i) => {
              const Icon = icons[i];
              return (
                <button
                  key={t}
                  disabled={!!job}
                  aria-pressed={tone === t}
                  onClick={() => {
                    setTone(t);
                    expand(false);
                  }}
                >
                  <Icon />
                  {t}
                </button>
              );
            })}
          </div>
          <button
            className="settings"
            aria-expanded={drawer}
            onClick={() => expand(!drawer)}
          >
            <Settings2 />
            Settings
          </button>
        </div>
        {drawer && (
          <div className="options">
            <label>
              Temperature {temperature.toFixed(2)}{" "}
              <input
                type="range"
                min="0"
                max="1.5"
                step=".05"
                value={temperature}
                disabled={!!job}
                onChange={(e) => temp(+e.target.value)}
              />
            </label>
            <button disabled={!!job} onClick={() => run(true)}>
              Clear model cache
            </button>
          </div>
        )}
        <ControlsBar
          language={language}
          onLanguage={setLanguage}
          detected={detected}
          keepMixed={keepMixed}
          onMixed={setMixed}
          disabled={!!job}
        />
        <div className="panes">
          <section
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              importFile(e.dataTransfer.files[0]);
            }}
          >
            <div className="row">
              <b>
                <AlignLeft />
                Input
              </b>
              <button disabled={!!job} onClick={() => file.current?.click()}>
                <Upload />
                Import file
              </button>
              <input
                hidden
                type="file"
                ref={file}
                accept=".txt,.md,.pdf,.pptx,.docx"
                onChange={(e) => {
                  importFile(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </div>
            <textarea
              autoCorrect="off"
              autoComplete="off"
              aria-label="Input"
              spellCheck={false}
              placeholder="Paste your text here or drop a document…"
              value={input}
              readOnly={!!job}
              onChange={(e) => update(e.target.value)}
            />
            {!input && (
              <div className="paste">
                <button
                  disabled={!!job}
                  onClick={async () => {
                    try {
                      update(await navigator.clipboard.readText());
                    } catch {
                      say("Use your device’s Paste command in Input.");
                    }
                  }}
                >
                  <Clipboard />
                  Paste text
                </button>
                <small>TXT, MD, PDF, DOCX, PPTX</small>
              </div>
            )}
            <footer>
              {stats(input)}
              <button
                aria-label="Clear input"
                disabled={!input || !!job}
                onClick={() => update("")}
              >
                <Trash2 />
              </button>
            </footer>
          </section>
          <section ref={result}>
            <div className="row">
              <b>
                <Sparkles />
                Output
              </b>
              <button aria-pressed={diff} onClick={() => toggle(!diff)}>
                <i />
                Show changes
              </button>
            </div>
            <article spellCheck={false}>
              {output ? (
                (changes ?? output)
              ) : (
                <div className="empty">
                  <Sparkles />
                  {job === "generate"
                    ? "Rewriting…"
                    : "Your humanized text will appear here"}
                </div>
              )}
            </article>
            <footer>
              {stats(output)}
              <div>
                <button
                  aria-label="Copy output"
                  disabled={!output}
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(output);
                      say("Copied to clipboard.");
                    } catch {
                      say("Clipboard unavailable. Select the output to copy.");
                    }
                  }}
                >
                  <Copy />
                </button>
                <label className="select export">
                  <Download />
                  <ChevronDown />
                  <select
                    aria-label="Download output"
                    disabled={!output}
                    value=""
                    onChange={(e) => save(e.target.value)}
                  >
                    <option disabled value="">
                      Export
                    </option>
                    <option value="txt">Plain text</option>
                    <option value="md">Markdown</option>
                  </select>
                </label>
              </div>
            </footer>
          </section>
        </div>
        <div className="action">
          <div role="status">
            {job && <progress value={percent} max="1" />}
            {job === "import"
              ? "Reading document…"
              : status ||
                (!navigator.gpu ? (
                  "WebGPU required. Use HTTPS or localhost in a supported Chrome or Edge browser."
                ) : (
                  <>
                    <ShieldCheck />
                    Your text never leaves this device.
                  </>
                ))}
          </div>
          <button
            className="run"
            disabled={job === "import" || (!job && !input.trim())}
            onClick={() => (job ? ai.abort() : run())}
          >
            {job ? (
              <>
                <Square />
                Stop
              </>
            ) : (
              <>
                <Sparkles />
                Humanize
                <ArrowRight />
              </>
            )}
          </button>
        </div>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
