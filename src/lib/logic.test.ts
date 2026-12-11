import { describe, expect, it } from "vitest";
import { mark, parseNumber } from "./assess/mark";
import { parseCsv, parseNotes } from "./cards/parse";
import { assessments, lessons, questionById, questions, topics } from "./content";
import { qualificationById, qualifications, subjectById, boardById } from "./content/catalogue";
import type { Question } from "./content/types";
import { locales } from "./i18n/config";
import cy from "./i18n/messages/cy";
import en from "./i18n/messages/en";
import { isDue, review } from "./srs";

const q = (id: string) => questionById.get(id)! as Question;

describe("marking", () => {
  it("marks multiple choice", () => {
    expect(mark(q("bio-c1"), "a")).toBe(1);
    expect(mark(q("bio-c1"), "b")).toBe(0);
    expect(mark(q("bio-c1"), undefined)).toBe(0);
  });

  it("does not reward ticking every box", () => {
    const multi = q("bio-c5");
    expect(mark(multi, ["a", "c", "e"])).toBe(3);
    expect(mark(multi, ["a", "c"])).toBe(2);
    expect(mark(multi, ["a", "b", "c", "d", "e"])).toBe(1);
  });

  it("marks numbers with units and tolerance", () => {
    expect(parseNumber("×400")).toBe(400);
    expect(parseNumber("1,200 µm")).toBe(1200);
    expect(parseNumber("−10%")).toBe(-10);
    expect(parseNumber("abc")).toBeNull();
    expect(mark(q("bio-c7"), "x400")).toBe(2);
    expect(mark(q("bio-c13"), "-10")).toBe(2);
    expect(mark(q("bio-c13"), "10")).toBe(0);
  });

  it("marks matching per pair", () => {
    const match = q("bio-c19");
    expect(mark(match, { nucleus: "nucleus", ribosome: "ribosome", chloroplast: "chloroplast", membrane: "membrane" })).toBe(4);
    expect(mark(match, { nucleus: "ribosome", ribosome: "nucleus", chloroplast: "chloroplast", membrane: "membrane" })).toBe(2);
  });

  it("gives partial credit for nearly correct orders only", () => {
    const order = q("bio-c21");
    expect(mark(order, ["cut", "weigh1", "soak", "weigh2", "calc"])).toBe(2);
    expect(mark(order, ["cut", "weigh1", "soak", "calc", "weigh2"])).toBe(1);
    expect(mark(order, ["calc", "weigh2", "soak", "weigh1", "cut"])).toBe(0);
  });

  it("caps self-marked written answers at the question's marks", () => {
    expect(mark(q("bio-c15"), { text: "x", ticked: [0, 1, 2, 3] })).toBe(3);
    expect(mark(q("bio-c15"), { text: "  ", ticked: [0, 1] })).toBe(0);
  });
});

describe("spaced repetition", () => {
  const now = new Date("2026-01-01T09:00:00Z");
  it("moves known cards up and pushes them back", () => {
    const s1 = review(undefined, true, now);
    expect(s1.level).toBe(1);
    expect(new Date(s1.due).getTime() - now.getTime()).toBe(24 * 3600 * 1000);
    expect(isDue(s1, now)).toBe(false);
  });
  it("drops struggled cards to level 0 and counts a lapse", () => {
    const s = review(review(undefined, true, now), false, now);
    expect(s.level).toBe(0);
    expect(s.lapses).toBe(1);
    expect(s.reviews).toBe(2);
  });
});

describe("note parsing", () => {
  it("splits on the earliest separator", () => {
    expect(parseNotes("- Nucleus: holds DNA - controls the cell\nRibosome - makes proteins\nno separator here\nA\tB")).toEqual([
      { front: "Nucleus", back: "holds DNA - controls the cell" },
      { front: "Ribosome", back: "makes proteins" },
      { front: "A", back: "B" },
    ]);
  });
  it("reads quoted CSV", () => {
    expect(parseCsv('term,definition\n"Osmosis","Water, through a membrane"\n')).toEqual([
      { front: "term", back: "definition" },
      { front: "Osmosis", back: "Water, through a membrane" },
    ]);
  });
});

describe("content integrity", () => {
  it("every lesson has both languages with matching term ids and real quiz questions", () => {
    for (const lesson of lessons) {
      const termIds = (loc: (typeof locales)[number]) =>
        lesson.body[loc].flatMap((b) => (b.type === "terms" ? b.items.map((i) => i.id) : []));
      expect(termIds("cy"), lesson.id).toEqual(termIds("en"));
      expect(lesson.body.cy.length, lesson.id).toBe(lesson.body.en.length);
      lesson.body.en.forEach((b, i) => expect(lesson.body.cy[i].type, `${lesson.id} block ${i}`).toBe(b.type));
      if (lesson.simple) {
        const simpleTerms = (loc: (typeof locales)[number]) =>
          lesson.simple![loc].flatMap((b) => (b.type === "terms" ? b.items.map((i) => i.id) : []));
        expect(simpleTerms("en"), `${lesson.id} simple`).toEqual(termIds("en"));
        expect(simpleTerms("cy"), `${lesson.id} simple`).toEqual(termIds("en"));
        expect(lesson.simple.cy.length, `${lesson.id} simple`).toBe(lesson.simple.en.length);
        lesson.simple.en.forEach((b, i) => expect(lesson.simple!.cy[i].type, `${lesson.id} simple block ${i}`).toBe(b.type));
      }
      for (const id of lesson.quiz) expect(questionById.has(id), id).toBe(true);
      for (const ref of lesson.specRefs) expect(qualificationById.has(ref.qualificationId), ref.qualificationId).toBe(true);
    }
  });

  it("every question is complete in both languages", () => {
    for (const question of questions) {
      for (const loc of locales) {
        expect(question.prompt[loc], question.id).toBeTruthy();
        expect(question.explanation[loc], question.id).toBeTruthy();
      }
      if (question.kind === "mcq") expect(question.options.map((o) => o.id)).toContain(question.answer);
      if (question.kind === "multi") expect(question.answers.length).toBe(question.marks);
      if (question.kind === "match") expect(question.pairs.length).toBe(question.marks);
      if (question.kind === "written") expect(question.markScheme.cy.length).toBe(question.markScheme.en.length);
    }
  });

  it("assessments and topics only point at content that exists", () => {
    for (const a of assessments) for (const id of a.questionIds) expect(questionById.has(id), id).toBe(true);
    for (const t of topics) expect(subjectById.has(t.subjectId)).toBe(true);
    for (const qual of qualifications) {
      expect(subjectById.has(qual.subjectId), qual.id).toBe(true);
      expect(boardById.has(qual.boardId), qual.id).toBe(true);
    }
    expect(new Set(qualifications.map((x) => x.id)).size).toBe(qualifications.length);
  });

  it("Welsh interface has every English key", () => {
    const keys = (o: object, p = ""): string[] =>
      Object.entries(o).flatMap(([k, v]) => (typeof v === "string" ? [p + k] : keys(v, `${p}${k}.`)));
    expect(keys(cy).sort()).toEqual(keys(en).sort());
  });
});

describe("progress merge", () => {
  it("keeps the newer copy of each record and unions the rest", async () => {
    const { mergeProgress } = await import("./progress/merge");
    const { EMPTY } = await import("./progress/store");
    const local = {
      ...EMPTY,
      qualifications: ["a"],
      lessons: { l1: { completedAt: "x", updatedAt: "2026-01-02" } },
      attempts: [{ id: "t1", finishedAt: "2026-01-01" } as never],
    };
    const server = {
      ...EMPTY,
      owner: "u1",
      qualifications: ["b"],
      lessons: { l1: { updatedAt: "2026-01-01" }, l2: { updatedAt: "2026-01-01" } },
      attempts: [{ id: "t2", finishedAt: "2026-01-03" } as never],
    };
    const merged = mergeProgress(local, server);
    expect(merged.owner).toBe("u1");
    expect(merged.qualifications.sort()).toEqual(["a", "b"]);
    expect(merged.lessons.l1.completedAt).toBe("x");
    expect(Object.keys(merged.lessons)).toEqual(["l1", "l2"]);
    expect(merged.attempts.map((a) => a.id)).toEqual(["t2", "t1"]);
  });
});
