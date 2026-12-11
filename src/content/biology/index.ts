import type { L } from "@/lib/i18n/config";
import type { Assessment, Block, Lesson, Topic } from "@/lib/content/types";
import { simpleCellBiology } from "./simple-cell-biology";
import { simpleOrganisation } from "./simple-organisation";
import { animalPlantCells, eukaryotesProkaryotes, microscopy } from "./lessons-cell-structure";
import { activeTransport, diffusion, osmosis } from "./lessons-transport";
import { mitosis, stemCells } from "./lessons-cell-division";
import { culturingMicroorganisms, specialisation } from "./lessons-specialisation-culture";
import { blood, heartAndVessels, heartDisease } from "./lessons-circulation";
import { digestion, enzymes, levelsOfOrganisation } from "./lessons-organisation";
import { plantOrganisation } from "./lessons-plant-organisation";
import { organisationQuestions } from "./questions-organisation";
import { cellBiologyQuestions } from "./questions-cell-biology";
import { cellBiologyQuestions2 } from "./questions-cell-biology-2";

const cellLessons = [
  eukaryotesProkaryotes,
  animalPlantCells,
  microscopy,
  diffusion,
  osmosis,
  activeTransport,
  specialisation,
  culturingMicroorganisms,
  mitosis,
  stemCells,
];

const organisationLessons = [levelsOfOrganisation, digestion, enzymes, heartAndVessels, blood, heartDisease, plantOrganisation];

const simple: Record<string, L<Block[]>> = { ...simpleCellBiology, ...simpleOrganisation };

export const biologyLessons: Lesson[] = [...cellLessons, ...organisationLessons].map((l) => (simple[l.id] ? { ...l, simple: simple[l.id] } : l));

export const biologyTopics: Topic[] = [
  {
    id: "bio-cell-biology",
    subjectId: "biology",
    title: { en: "Cell biology", cy: "Bioleg celloedd" },
    specNote: "AQA 4.1",
    lessons: cellLessons.map((l) => l.id),
    planned: [],
  },
  {
    id: "bio-organisation",
    subjectId: "biology",
    title: { en: "Organisation", cy: "Trefniadaeth" },
    specNote: "AQA 4.2",
    lessons: organisationLessons.map((l) => l.id),
    planned: [],
  },
  {
    id: "bio-infection",
    subjectId: "biology",
    title: { en: "Infection and response", cy: "Heintiau ac ymateb" },
    specNote: "AQA 4.3",
    lessons: [],
    planned: [
      { en: "Pathogens and disease", cy: "Pathogenau a chlefydau" },
      { en: "The immune system and vaccination", cy: "Y system imiwnedd a brechu" },
    ],
  },
];

const ids = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => `bio-c${from + i}`);

export const biologyAssessments: Assessment[] = [
  {
    id: "bio-cell-structure-test",
    kind: "topic",
    subjectId: "biology",
    title: { en: "Cell structure and microscopy", cy: "Adeiledd celloedd a microsgopeg" },
    description: {
      en: "Eukaryotic and prokaryotic cells, animal and plant cells, and magnification calculations.",
      cy: "Celloedd ewcaryotig a phrocaryotig, celloedd anifeiliaid a phlanhigion, a chyfrifiadau chwyddhad.",
    },
    questionIds: [...ids(1, 9), "bio-c19", "bio-c20", "bio-c22", "bio-c23"],
    minutes: 20,
  },
  {
    id: "bio-transport-test",
    kind: "topic",
    subjectId: "biology",
    title: { en: "Transport in cells", cy: "Cludiant mewn celloedd" },
    description: {
      en: "Diffusion, osmosis, active transport and the osmosis required practical.",
      cy: "Trylediad, osmosis, cludiant actif a'r arbrawf osmosis gofynnol.",
    },
    questionIds: [...ids(10, 18), "bio-c21", "bio-c24"],
    minutes: 20,
  },
  {
    id: "bio-specialisation-culture-test",
    kind: "topic",
    subjectId: "biology",
    title: { en: "Specialised cells and culturing microorganisms", cy: "Celloedd arbenigol a meithrin micro-organebau" },
    description: {
      en: "Differentiation, how specialised cells suit their jobs, aseptic technique and the antibiotic required practical.",
      cy: "Gwahaniaethu, sut mae celloedd arbenigol yn gweddu i'w swyddi, techneg aseptig a'r arbrawf gwrthfiotigau gofynnol.",
    },
    questionIds: ids(25, 34),
    minutes: 20,
  },
  {
    id: "bio-cell-division-test",
    kind: "topic",
    subjectId: "biology",
    title: { en: "Cell division and stem cells", cy: "Rhaniad celloedd a bôn-gelloedd" },
    description: {
      en: "Chromosomes, the cell cycle, mitosis and stem cells.",
      cy: "Cromosomau, cylchred y gell, mitosis a bôn-gelloedd.",
    },
    questionIds: ids(35, 44),
    minutes: 20,
  },
  {
    id: "bio-digestion-test",
    kind: "topic",
    subjectId: "biology",
    title: { en: "Organisation and digestion", cy: "Trefniadaeth a threuliad" },
    description: {
      en: "Levels of organisation, digestive enzymes, bile, food tests and how enzymes work.",
      cy: "Lefelau trefniadaeth, ensymau treulio, bustl, profion bwyd a sut mae ensymau'n gweithio.",
    },
    questionIds: ids(45, 59),
    minutes: 25,
  },
  {
    id: "bio-circulation-test",
    kind: "topic",
    subjectId: "biology",
    title: { en: "Heart, blood and disease", cy: "Y galon, gwaed a chlefydau" },
    description: {
      en: "The heart, blood vessels, blood, coronary heart disease, risk factors and cancer.",
      cy: "Y galon, pibellau gwaed, gwaed, clefyd coronaidd y galon, ffactorau risg a chanser.",
    },
    questionIds: ids(60, 74),
    minutes: 25,
  },
  {
    id: "bio-plant-organisation-test",
    kind: "topic",
    subjectId: "biology",
    title: { en: "Plant organisation", cy: "Trefniadaeth planhigion" },
    description: {
      en: "Plant tissues, transpiration and translocation.",
      cy: "Meinweoedd planhigion, trydarthiad a thrawsleoli.",
    },
    questionIds: ids(75, 79),
    minutes: 10,
  },
  {
    id: "bio-organisation-unit",
    kind: "unit",
    subjectId: "biology",
    title: { en: "Organisation unit assessment", cy: "Asesiad uned trefniadaeth" },
    description: {
      en: "Every organisation question written so far, across all of AQA 4.2.",
      cy: "Pob cwestiwn trefniadaeth sydd wedi'i ysgrifennu hyd yma, ar draws AQA 4.2 i gyd.",
    },
    questionIds: ids(45, 79),
    minutes: 60,
  },
  {
    id: "bio-cell-biology-unit",
    kind: "unit",
    subjectId: "biology",
    title: { en: "Cell biology unit assessment", cy: "Asesiad uned bioleg celloedd" },
    description: {
      en: "Every cell biology question written so far, across all of AQA 4.1.",
      cy: "Pob cwestiwn bioleg celloedd sydd wedi'i ysgrifennu hyd yma, ar draws AQA 4.1 i gyd.",
    },
    questionIds: ids(1, 44),
    minutes: 60,
  },
];

export const biologyQuestions = [...cellBiologyQuestions, ...cellBiologyQuestions2, ...organisationQuestions];
