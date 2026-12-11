import type { Assessment, Topic } from "@/lib/content/types";
import { equations, expandFactorise, fractions, percentages, ratio } from "./lessons-a";
import { averages, circlesArea, probability, pythagorasTrig } from "./lessons-b";
import { mathsQuestions } from "./questions";

export const mathsLessons = [fractions, percentages, ratio, equations, expandFactorise, pythagorasTrig, circlesArea, averages, probability];
export { mathsQuestions };

const topic = (id: string, en: string, cy: string, specNote: string, lessonIds: string[]): Topic => ({
  id, subjectId: "mathematics", title: { en, cy }, specNote, lessons: lessonIds, planned: [],
});

export const mathsTopics: Topic[] = [
  topic("math-number", "Number", "Rhif", "Number", ["math-fractions", "math-percentages"]),
  topic("math-algebra", "Algebra", "Algebra", "Algebra", ["math-equations", "math-expand-factorise"]),
  topic("math-ratio", "Ratio and proportion", "Cymhareb a chyfrannedd", "Ratio, proportion and rates of change", ["math-ratio"]),
  topic("math-geometry", "Geometry and measures", "Geometreg a mesurau", "Geometry and measures", ["math-pythagoras-trig", "math-circles-area"]),
  topic("math-stats", "Statistics and probability", "Ystadegaeth a thebygolrwydd", "Statistics and probability", ["math-averages", "math-probability"]),
];

const ids = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => `mth-${from + i}`);
const test = (id: string, en: string, cy: string, qs: string[], minutes: number, kind: Assessment["kind"] = "topic"): Assessment => ({
  id, kind, subjectId: "mathematics", title: { en, cy },
  description: kind === "unit"
    ? { en: "Practice questions across all the maths topics. Not an official paper.", cy: "Cwestiynau ymarfer ar draws holl bynciau mathemateg. Nid papur swyddogol." }
    : { en: `Practice questions on ${en.toLowerCase()}. Not an official paper.`, cy: `Cwestiynau ymarfer ar ${cy.toLowerCase()}. Nid papur swyddogol.` },
  questionIds: qs, minutes,
});

export const mathsAssessments: Assessment[] = [
  test("math-number-test", "Number", "Rhif", ids(1, 8), 20),
  test("math-ratio-algebra-test", "Ratio and algebra", "Cymhareb ac algebra", ids(9, 20), 25),
  test("math-geometry-test", "Geometry and measures", "Geometreg a mesurau", ids(21, 28), 20),
  test("math-stats-test", "Statistics and probability", "Ystadegaeth a thebygolrwydd", ids(29, 36), 20),
  test("math-unit", "Maths unit assessment", "Asesiad uned mathemateg", ids(1, 36), 60, "unit"),
];
