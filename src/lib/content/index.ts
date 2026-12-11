import { biologyAssessments, biologyLessons, biologyQuestions, biologyTopics } from "@/content/biology";
import { mathsAssessments, mathsLessons, mathsQuestions, mathsTopics } from "@/content/maths";
import { chemistryAssessments, chemistryLessons, chemistryQuestions, chemistryTopics } from "@/content/chemistry";
import { physicsAssessments, physicsLessons, physicsQuestions, physicsTopics } from "@/content/physics";
import { computerScienceAssessments, computerScienceLessons, computerScienceQuestions, computerScienceTopics } from "@/content/computer-science";
import { englishAssessments, englishLessons, englishQuestions, englishTopics } from "@/content/english";
import { geographyAssessments, geographyLessons, geographyQuestions, geographyTopics } from "@/content/geography";
import { historyAssessments, historyLessons, historyQuestions, historyTopics } from "@/content/history";
import type { Locale } from "@/lib/i18n/config";
import type { Assessment, Block, Lesson, Question, Term, Topic } from "./types";

// Register each subject's content here. Everything else reads through these lookups.
export const lessons: Lesson[] = [...biologyLessons, ...mathsLessons, ...chemistryLessons, ...physicsLessons, ...computerScienceLessons, ...geographyLessons, ...historyLessons, ...englishLessons];
export const topics: Topic[] = [...biologyTopics, ...mathsTopics, ...chemistryTopics, ...physicsTopics, ...computerScienceTopics, ...geographyTopics, ...historyTopics, ...englishTopics];
export const questions: Question[] = [...biologyQuestions, ...mathsQuestions, ...chemistryQuestions, ...physicsQuestions, ...computerScienceQuestions, ...geographyQuestions, ...historyQuestions, ...englishQuestions];
export const assessments: Assessment[] = [...biologyAssessments, ...mathsAssessments, ...chemistryAssessments, ...physicsAssessments, ...computerScienceAssessments, ...geographyAssessments, ...historyAssessments, ...englishAssessments];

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
