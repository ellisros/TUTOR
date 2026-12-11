import type { L } from "@/lib/i18n/config";
import type { Board, Qualification, Subject, SubjectArea } from "./types";

// The catalogue is data, not UI. Add a subject or qualification by adding a row here;
// pages read from these lists and never hardcode subjects.
// Every entry starts unverified. Set verified: true only after checking it against the
// board's published specification.

const s = (id: string, area: SubjectArea, en: string, cy: string): Subject => ({ id, area, name: { en, cy } });

export const subjects: Subject[] = [
  s("biology", "sciences", "Biology", "Bioleg"),
  s("chemistry", "sciences", "Chemistry", "Cemeg"),
  s("physics", "sciences", "Physics", "Ffiseg"),
  s("combined-science", "sciences", "Combined Science", "Gwyddoniaeth Gyfun"),
  s("integrated-science", "sciences", "Integrated Science", "Gwyddoniaeth Integredig"),
  s("mathematics", "maths", "Mathematics", "Mathemateg"),
  s("maths-numeracy", "maths", "Mathematics and Numeracy", "Mathemateg a Rhifedd"),
  s("statistics", "maths", "Statistics", "Ystadegaeth"),
  s("english-language", "english", "English Language", "Iaith Saesneg"),
  s("english-literature", "english", "English Literature", "Llenyddiaeth Saesneg"),
  s("english-lang-lit", "english", "English Language and Literature", "Iaith a Llenyddiaeth Saesneg"),
  s("cymraeg", "english", "Welsh Language and Literature", "Cymraeg Iaith a Llenyddiaeth"),
  s("history", "humanities", "History", "Hanes"),
  s("geography", "humanities", "Geography", "Daearyddiaeth"),
  s("religious-studies", "humanities", "Religious Studies", "Astudiaethau Crefyddol"),
  s("french", "languages", "French", "Ffrangeg"),
  s("german", "languages", "German", "Almaeneg"),
  s("spanish", "languages", "Spanish", "Sbaeneg"),
  s("computer-science", "technology", "Computer Science", "Cyfrifiadureg"),
  s("digital-technology", "technology", "Digital Technology", "Technoleg Ddigidol"),
  s("information-technology", "technology", "Information Technology", "Technoleg Gwybodaeth"),
  s("engineering", "technology", "Engineering", "Peirianneg"),
  s("design-technology", "technology", "Design and Technology", "Dylunio a Thechnoleg"),
  s("business", "business", "Business", "Busnes"),
  s("economics", "business", "Economics", "Economeg"),
  s("sociology", "business", "Sociology", "Cymdeithaseg"),
  s("psychology", "business", "Psychology", "Seicoleg"),
  s("enterprise", "business", "Enterprise", "Menter"),
  s("health-social-care", "health", "Health and Social Care", "Iechyd a Gofal Cymdeithasol"),
  s("art-design", "arts", "Art and Design", "Celf a Dylunio"),
  s("music", "arts", "Music", "Cerddoriaeth"),
  s("drama", "arts", "Drama", "Drama"),
  s("dance", "arts", "Dance", "Dawns"),
  s("media-studies", "arts", "Media Studies", "Astudiaethau'r Cyfryngau"),
  s("film-digital-media", "arts", "Film and Digital Media", "Ffilm a'r Cyfryngau Digidol"),
  s("physical-education", "health", "Physical Education", "Addysg Gorfforol"),
  s("food-nutrition", "health", "Food Preparation and Nutrition", "Paratoi Bwyd a Maeth"),
  s("hospitality-catering", "health", "Hospitality and Catering", "Lletygarwch ac Arlwyo"),
  s("sport", "health", "Sport", "Chwaraeon"),
  s("child-development", "health", "Child Development", "Datblygiad Plant"),
];

export const boards: Board[] = [
  { id: "aqa", name: { en: "AQA", cy: "AQA" } },
  { id: "edexcel", name: { en: "Pearson Edexcel", cy: "Pearson Edexcel" } },
  { id: "ocr", name: { en: "OCR", cy: "OCR" } },
  { id: "eduqas", name: { en: "WJEC Eduqas", cy: "CBAC Eduqas" } },
  { id: "wjec", name: { en: "WJEC", cy: "CBAC" } },
  { id: "ccea", name: { en: "CCEA", cy: "CCEA" } },
  { id: "pearson", name: { en: "Pearson BTEC", cy: "Pearson BTEC" } },
];

// [boardId, specCode?] pairs for GCSEs offered in England and Northern Ireland.
const gcseOffers: Record<string, [string, string?][]> = {
  biology: [["aqa", "8461"], ["edexcel", "1BI0"], ["ocr", "J247"], ["eduqas"], ["ccea"]],
  chemistry: [["aqa", "8462"], ["edexcel", "1CH0"], ["ocr", "J248"], ["eduqas"], ["ccea"]],
  physics: [["aqa", "8463"], ["edexcel", "1PH0"], ["ocr", "J249"], ["eduqas"], ["ccea"]],
  "combined-science": [["aqa", "8464"], ["edexcel", "1SC0"], ["ocr", "J250"], ["eduqas"]],
  mathematics: [["aqa", "8300"], ["edexcel", "1MA1"], ["ocr", "J560"], ["eduqas"], ["ccea"]],
  statistics: [["aqa", "8382"], ["edexcel", "1ST0"]],
  "english-language": [["aqa", "8700"], ["edexcel", "1EN0"], ["ocr", "J351"], ["eduqas"]],
  "english-literature": [["aqa", "8702"], ["edexcel", "1ET0"], ["ocr", "J352"], ["eduqas"]],
  history: [["aqa", "8145"], ["edexcel", "1HI0"], ["ocr"], ["eduqas"], ["ccea"]],
  geography: [["aqa", "8035"], ["edexcel"], ["ocr"], ["eduqas"], ["ccea"]],
  "religious-studies": [["aqa", "8062"], ["edexcel"], ["ocr", "J625"], ["eduqas"]],
  french: [["aqa", "8652"], ["edexcel"], ["eduqas"]],
  german: [["aqa", "8662"], ["edexcel"], ["eduqas"]],
  spanish: [["aqa", "8692"], ["edexcel"], ["eduqas"]],
  "computer-science": [["aqa", "8525"], ["ocr", "J277"], ["edexcel", "1CP2"], ["eduqas"]],
  engineering: [["aqa", "8852"], ["eduqas"]],
  "design-technology": [["aqa", "8552"], ["edexcel", "1DT0"], ["ocr", "J310"], ["eduqas"]],
  business: [["aqa", "8132"], ["edexcel", "1BS0"], ["ocr", "J204"], ["eduqas"]],
  economics: [["aqa", "8136"], ["ocr", "J205"]],
  sociology: [["aqa", "8192"], ["eduqas"]],
  psychology: [["aqa", "8182"], ["edexcel", "1PS0"], ["ocr", "J203"]],
  "art-design": [["aqa", "8201"], ["edexcel"], ["ocr"], ["eduqas"]],
  music: [["aqa", "8271"], ["edexcel", "1MU0"], ["ocr", "J536"], ["eduqas"]],
  drama: [["aqa", "8261"], ["edexcel", "1DR0"], ["ocr", "J316"], ["eduqas"]],
  dance: [["aqa", "8236"]],
  "media-studies": [["aqa", "8572"], ["ocr", "J200"], ["eduqas"]],
  "physical-education": [["aqa", "8582"], ["edexcel", "1PE0"], ["ocr", "J587"], ["eduqas"]],
  "food-nutrition": [["aqa", "8585"], ["ocr", "J309"], ["eduqas"]],
};

// New WJEC/CBAC GCSEs for the Curriculum for Wales, with titles where they differ.
const walesGcses: [string, L?][] = [
  ["integrated-science", { en: "Integrated Science (Double Award)", cy: "Gwyddoniaeth Integredig (Dyfarniad Dwbl)" }],
  ["maths-numeracy", { en: "Mathematics and Numeracy (Double Award)", cy: "Mathemateg a Rhifedd (Dyfarniad Dwbl)" }],
  ["english-lang-lit"],
  ["cymraeg"],
  ["history"],
  ["geography"],
  ["religious-studies"],
  ["business"],
  ["digital-technology"],
  ["computer-science"],
  ["art-design"],
  ["music"],
  ["drama"],
  ["dance"],
  ["film-digital-media"],
  ["food-nutrition", { en: "Food and Nutrition", cy: "Bwyd a Maeth" }],
  ["physical-education", { en: "Physical Education and Health", cy: "Addysg Gorfforol ac Iechyd" }],
  ["french"],
  ["german"],
  ["spanish"],
  ["engineering"],
  ["design-technology"],
];

const vocational: [string, string, L][] = [
  ["health-social-care", "pearson", { en: "BTEC Tech Award in Health and Social Care", cy: "Dyfarniad Tech BTEC mewn Iechyd a Gofal Cymdeithasol" }],
  ["enterprise", "pearson", { en: "BTEC Tech Award in Enterprise", cy: "Dyfarniad Tech BTEC mewn Menter" }],
  ["information-technology", "pearson", { en: "BTEC Tech Award in Digital Information Technology", cy: "Dyfarniad Tech BTEC mewn Technoleg Gwybodaeth Ddigidol" }],
  ["sport", "pearson", { en: "BTEC Tech Award in Sport", cy: "Dyfarniad Tech BTEC mewn Chwaraeon" }],
  ["engineering", "ocr", { en: "Cambridge National in Engineering Design", cy: "Cambridge National mewn Dylunio Peirianyddol" }],
  ["information-technology", "ocr", { en: "Cambridge National in IT", cy: "Cambridge National mewn TG" }],
  ["sport", "ocr", { en: "Cambridge National in Sport Science", cy: "Cambridge National mewn Gwyddor Chwaraeon" }],
  ["child-development", "ocr", { en: "Cambridge National in Child Development", cy: "Cambridge National mewn Datblygiad Plant" }],
  ["hospitality-catering", "wjec", { en: "Level 1/2 Vocational Award in Hospitality and Catering", cy: "Dyfarniad Galwedigaethol Lefel 1/2 mewn Lletygarwch ac Arlwyo" }],
];

export const qualifications: Qualification[] = [
  ...Object.entries(gcseOffers).flatMap(([subjectId, offers]) =>
    offers.map(([boardId, specCode]): Qualification => ({
      id: `${boardId}-gcse-${subjectId}`,
      subjectId,
      boardId,
      kind: "gcse",
      specCode,
      verified: false,
    })),
  ),
  ...walesGcses.map(([subjectId, title]): Qualification => ({
    id: `wjec-wales-gcse-${subjectId}`,
    subjectId,
    boardId: "wjec",
    kind: "gcse-wales",
    title,
    verified: false,
  })),
  ...vocational.map(([subjectId, boardId, title]): Qualification => ({
    // Ids are stored in user data, so derive them from stable text rather than list position.
    id: `${boardId}-voc-${title.en.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    subjectId,
    boardId,
    kind: "vocational",
    title,
    verified: false,
  })),
];

const byId = <T extends { id: string }>(list: T[]) => new Map(list.map((x) => [x.id, x]));
export const subjectById = byId(subjects);
export const boardById = byId(boards);
export const qualificationById = byId(qualifications);
