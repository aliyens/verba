import { detectLanguage, type Detection } from "./language.ts";
const encoder = new TextEncoder();
export function chunks(source: string) {
  const parts: (
    | { text: string; edit: true; language: Detection }
    | { text: string; edit: false }
  )[] = [];
  const add = (text: string, edit = false) => {
    if (text)
      parts.push(
        edit ? { text, edit, language: detectLanguage(text) } : { text, edit },
      );
  };
  let fence = "";
  for (let line of source.split(/(\r?\n)/)) {
    const marker = line.trimStart().match(/^(```|~~~)/)?.[0];
    if (marker || fence) {
      if (marker === fence) fence = "";
      else if (!fence) fence = marker!;
      add(line);
      continue;
    }
    if (/^\s*(#|---|\[\d+\]:|https?:\/\/\S+$)/.test(line)) {
      add(line);
      continue;
    }
    const prefix = line.match(/^[ \t]*(?:(?:[-*+>]|\d+[.)])[ \t]+)?/)![0];
    add(prefix);
    line = line.slice(prefix.length);
    while (line) {
      const space = line.match(/^\s+/)?.[0];
      if (space) {
        add(space);
        line = line.slice(space.length);
        continue;
      }
      let end = 0,
        bytes = 0;
      for (const ch of line) {
        bytes += encoder.encode(ch).length;
        if (bytes > 640) break;
        end += ch.length;
      }
      if (end < line.length) {
        const fragment = line.slice(0, end);
        end =
          fragment.lastIndexOf(". ") + 1 ||
          (fragment.lastIndexOf(" ") > 0 && fragment.lastIndexOf(" ")) ||
          end;
      }
      const piece = line.slice(0, end).trimEnd();
      add(piece, true);
      line = line.slice(piece.length);
    }
  }
  return parts;
}
