export type DraftCard = { front: string; back: string };

// A tab always wins. Otherwise the earliest colon, spaced dash or "=" splits the line,
// so a dash inside the definition doesn't cut the term short.
const SEPARATORS = [/\s+[-–—]\s+/, /\s*:\s*/, /\s*=\s*/];

/** Turn "term: meaning" style notes into cards. Lines without a separator are skipped. */
export function parseNotes(text: string): DraftCard[] {
  const cards: DraftCard[] = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/^\s*(?:[-*•]|\d+[.)])\s+/, "").trim();
    if (!line) continue;
    const tab = line.match(/\t+/);
    const m = tab ?? SEPARATORS.map((sep) => line.match(sep)).filter((x) => x && x.index! > 0).sort((a, b) => a!.index! - b!.index!)[0];
    if (!m || !m.index) continue;
    const front = line.slice(0, m.index).trim();
    const back = line.slice(m.index + m[0].length).trim();
    if (front && back) cards.push({ front, back });
  }
  return cards;
}

/** CSV with two columns (front, back). Handles quoted fields. */
export function parseCsv(text: string): DraftCard[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  const endField = () => {
    row.push(field);
    field = "";
  };
  const endRow = () => {
    endField();
    rows.push(row);
    row = [];
  };
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") endField();
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      endRow();
    } else field += c;
  }
  if (field || row.length) endRow();
  return rows
    .filter((r) => r.length >= 2 && r[0].trim() && r[1].trim())
    .map(([front, back]) => ({ front: front.trim(), back: back.trim() }));
}
