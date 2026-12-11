import { biologyAssessments, biologyLessons, biologyQuestions, biologyTopics } from "@/content/biology";
import type { Locale } from "@/lib/i18n/config";
import type { Assessment, Block, Lesson, Question, Term, Topic } from "./types";

// Register each subject's content here. Everything else reads through these lookups.
export const lessons: Lesson[] = [...biologyLessons];
export const topics: Topic[] = [...biologyTopics];
export const questions: Question[] = [...biologyQuestions];
export const assessments: Assessment[] = [...biologyAssessments];

const byId = <T extends { id: string }>(list: T[]) => new Map(list.map((x) => [x.id, x]));
export const lessonById = byId(lessons);
export const topicById = byId(topics);
export const questionById = byId(questions);
export const assessmentById = byId(assessments);

export const topicsForSubject = (subjectId: string) => topics.filter((t) => t.subjectId === subjectId);
/** Lessons mapped to a qualification's specification. Other boards' versions of a subject show none until mapped. */
export const lessonCountForQualification = (qualificationId: string) =>
  lessons.filter((l) => l.specRefs.some((r) => r.qualificationId === qualificationId)).length;

/** Key terms in a lesson, in the given language. Term ids are shared across languages. */
export function lessonTerms(lesson: Lesson, locale: Locale): Term[] {
  return lesson.body[locale].flatMap((b) => (b.type === "terms" ? b.items : []));
}

/** Flashcard ids for built-in lesson decks. Stable across languages so progress is shared. */
export const lessonCardId = (lessonId: string, termId: string) => `${lessonId}:${termId}`;

/** Lesson as plain text, used as grounding context for the AI tutor. */
export function lessonPlainText(lesson: Lesson, locale: Locale): string {
  const line = (b: Block): string => {
    switch (b.type) {
      case "h":
        return `\n## ${b.text}`;
      case "p":
      case "equation":
        return b.text;
      case "callout":
        return `[${b.tone}] ${b.text}`;
      case "list":
        return b.items.map((i) => `- ${i}`).join("\n");
      case "example":
        return `Example: ${b.title}\n${b.steps.join("\n")}\nAnswer: ${b.answer}`;
      case "diagram":
        return `[Diagram] ${b.caption}`;
      case "terms":
        return b.items.map((i) => `${i.term}: ${i.def}`).join("\n");
    }
  };
  return `# ${lesson.title[locale]}\n${lesson.body[locale].map(line).join("\n")}`;
}
