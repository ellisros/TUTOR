import type { Assessment, Topic } from "@/lib/content/types";
import { animalPlantCells, eukaryotesProkaryotes, microscopy } from "./lessons-cell-structure";
import { activeTransport, diffusion, osmosis } from "./lessons-transport";
import { cellBiologyQuestions } from "./questions-cell-biology";

export const biologyLessons = [eukaryotesProkaryotes, animalPlantCells, microscopy, diffusion, osmosis, activeTransport];

export const biologyTopics: Topic[] = [
  {
    id: "bio-cell-biology",
    subjectId: "biology",
    title: { en: "Cell biology", cy: "Bioleg celloedd" },
    specNote: "AQA 4.1",
    lessons: biologyLessons.map((l) => l.id),
    planned: [
      { en: "Cell specialisation and differentiation", cy: "Arbenigo a gwahaniaethu celloedd" },
      { en: "Culturing microorganisms", cy: "Meithrin micro-organebau" },
      { en: "Chromosomes, mitosis and the cell cycle", cy: "Cromosomau, mitosis a'r gylchred gell" },
      { en: "Stem cells", cy: "Bôn-gelloedd" },
    ],
  },
  {
    id: "bio-organisation",
    subjectId: "biology",
    title: { en: "Organisation", cy: "Trefniadaeth" },
    specNote: "AQA 4.2",
    lessons: [],
    planned: [
      { en: "Enzymes and digestion", cy: "Ensymau a threulio" },
      { en: "The heart and blood vessels", cy: "Y galon a phibellau gwaed" },
      { en: "Plant tissues and transpiration", cy: "Meinweoedd planhigion a thrydarthiad" },
    ],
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
    id: "bio-cell-biology-unit",
    kind: "unit",
    subjectId: "biology",
    title: { en: "Cell biology unit assessment", cy: "Asesiad uned bioleg celloedd" },
    description: {
      en: "Every cell biology question written so far. Cell division questions will be added when those lessons are written.",
      cy: "Pob cwestiwn bioleg celloedd sydd wedi'i ysgrifennu hyd yma. Bydd cwestiynau ar gellraniad yn cael eu hychwanegu pan fydd y gwersi hynny wedi'u hysgrifennu.",
    },
    questionIds: ids(1, 24),
    minutes: 40,
  },
];

export { cellBiologyQuestions as biologyQuestions };
