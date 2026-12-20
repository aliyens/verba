import JSZip from "jszip";
import { DOMParser, type Element } from "@xmldom/xmldom";
const elements = (node: Element, name: string) =>
  Array.from(node.getElementsByTagNameNS("*", name));
async function office(file: File, slides: boolean) {
  const zip = await JSZip.loadAsync(await file.arrayBuffer());
  const names = slides
    ? Object.keys(zip.files)
        .filter((n) => /^ppt\/slides\/slide\d+\.xml$/.test(n))
        .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    : ["word/document.xml"];
  const output = [];
  for (const [i, name] of names.entries()) {
    const xml = await zip.file(name)!.async("string");
    if (/<!DOCTYPE/i.test(xml)) throw Error();
    const root = new DOMParser().parseFromString(
      xml,
      "application/xml",
    ).documentElement!;
    if (slides) output.push("## Slide " + (i + 1));
    for (const p of elements(root, "p")) {
      const content = elements(p, "t")
        .map((t) => t.textContent)
        .join("");
      const level = elements(p, "pStyle")[0]
        ?.getAttribute("w:val")
        ?.match(/Heading([1-6])/i)?.[1];
      const bullet = ["numPr", "buChar", "buAutoNum"].some(
        (tag) => elements(p, tag).length,
      );
      if (content)
        output.push(
          (level ? "#".repeat(+level) + " " : bullet ? "- " : "") + content,
        );
    }
  }
  return output.join("\n\n");
}
async function pdf(file: File) {
  const lib = await import("pdfjs-dist");
  lib.GlobalWorkerOptions.workerSrc = (
    await import("pdfjs-dist/build/pdf.worker.min.mjs?url")
  ).default;
  const doc = await lib.getDocument({ data: await file.arrayBuffer() }).promise;
  const pages = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const items = (await page.getTextContent()).items;
    let body = "";
    for (const item of items)
      if ("str" in item) body += item.str + (item.hasEOL ? "\n" : " ");
    if (!body.trim())
      throw Error(
        "Page " + i + " has no selectable text. Scanned PDFs need OCR first.",
      );
    pages.push("## Page " + i + "\n\n" + body.trim());
  }
  return pages.join("\n\n");
}
self.onmessage = async ({ data: file }: { data: File }) => {
  try {
    const ext = file.name.split(".").pop()?.toLowerCase();
    if (file.size > 25 * 1024 * 1024)
      throw Error("Please choose a file under 25 MB.");
    let text = "";
    switch (ext) {
      case "txt":
      case "md":
        text = await file.text();
        break;
      case "pdf":
        text = await pdf(file);
        break;
      case "docx":
      case "pptx":
        text = await office(file, ext === "pptx");
        break;
      default:
        throw Error("Choose TXT, MD, PDF, DOCX or PPTX.");
    }
    if (!text.trim()) throw Error("No readable text found.");
    postMessage({ text });
  } catch (e) {
    postMessage({
      error:
        e instanceof Error &&
        /^(Page |Please |Choose |No readable)/.test(e.message)
          ? e.message
          : "Unreadable or encrypted document. Try an unlocked copy.",
    });
  }
};
