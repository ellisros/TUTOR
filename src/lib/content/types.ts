import type { L } from "@/lib/i18n/config";

// ---------- Catalogue ----------

export type SubjectArea =
  | "sciences"
  | "maths"
  | "english"
  | "humanities"
  | "languages"
  | "technology"
  | "business"
  | "arts"
  | "health";

export type Subject = { id: string; name: L; area: SubjectArea };

export type Board = { id: string; name: L };

/**
 * gcse: GCSEs regulated in England (and NI/Wales where offered).
 * gcse-wales: new Made-for-Wales GCSEs from WJEC/CBAC.
 * vocational: Level 1/2 vocational or technical awards. Never shown as GCSEs.
 */
export type QualificationKind = "gcse" | "gcse-wales" | "vocational";

export type Qualification = {
  id: string;
  subjectId: string;
  boardId: string;
  kind: QualificationKind;
  /** Only set when the title differs from "<board> GCSE <subject>". */
  title?: L;
  specCode?: string;
  firstTeaching?: number;
  /** false until someone has checked the entry against the board's published spec. */
  verified: boolean;
};

// ---------- Lessons ----------

export type DiagramId = "animal-cell" | "plant-cell" | "bacterial-cell" | "diffusion" | "osmosis";

export type Term = { id: string; term: string; def: string };

export type Block =
  | { type: "h"; text: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "callout"; tone: "tip" | "exam" | "warning"; text: string }
  | { type: "example"; title: string; steps: string[]; answer: string }
  | { type: "equation"; text: string }
  | { type: "diagram"; id: DiagramId; caption: string; labels: Record<string, string> }
  | { type: "terms"; items: Term[] };

export type Lesson = {
  id: string;
  subjectId: string;
  topicId: string;
  title: L;
  summary: L;
  minutes: number;
  specRefs: { qualificationId: string; ref: string }[];
  /** Each language is written separately, not translated line by line. */
  body: L<Block[]>;
  /** Plainer-language version of the same lesson. Same term ids as `body`. */
  simple?: L<Block[]>;
  quiz: string[];
  /** Review state of the Welsh text. */
  cyStatus: "draft" | "reviewed";
};

export type Topic = {
  id: string;
  subjectId: string;
  title: L;
  /** Spec section this topic follows, e.g. "AQA 4.1". */
  specNote?: string;
  /** Lesson ids in teaching order. */
  lessons: string[];
  /** Lessons not written yet, shown so students can see what's missing. */
  planned: L[];
};

// ---------- Questions ----------

type QuestionBase = {
  id: string;
  topicId: string;
  marks: number;
  prompt: L;
  explanation: L;
};

export type Option = { id: string; text: L };

export type Question = QuestionBase &
  (
    | { kind: "mcq"; options: Option[]; answer: string }
    | { kind: "multi"; options: Option[]; answers: string[] }
    | { kind: "match"; pairs: { id: string; left: L; right: L }[] }
    | { kind: "order"; items: Option[] }
    | { kind: "numeric"; answer: number; tolerance: number; unit?: L }
    | { kind: "written"; markScheme: L<string[]>; modelAnswer: L }
  );

export type AnswerFor<K extends Question["kind"]> = {
  mcq: string;
  multi: string[];
  match: Record<string, string>;
  order: string[];
  numeric: string;
  written: { text: string; ticked: number[] };
}[K];

export type Answer = AnswerFor<Question["kind"]>;

export type Assessment = {
  id: string;
  kind: "topic" | "unit" | "mock";
  subjectId: string;
  title: L;
  description: L;
  questionIds: string[];
  minutes: number;
};
