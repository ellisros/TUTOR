import type { L } from "@/lib/i18n/config";
import type { Option, Question } from "@/lib/content/types";

// TUTOR practice questions for AQA GCSE Biology 4.1: specialisation, culturing, mitosis and stem cells.
// Written for this platform; none are taken from official papers.

const t = (en: string, cy: string): L => ({ en, cy });
const opts = (...list: [string, string, string][]): Option[] => list.map(([id, en, cy]) => ({ id, text: { en, cy } }));
const topicId = "bio-cell-biology";

export const cellBiologyQuestions2: Question[] = [
  // ---- Specialisation and differentiation ----
  {
    id: "bio-c25", topicId, kind: "mcq", marks: 1,
    prompt: t("What is differentiation?", "Beth yw gwahaniaethu?"),
    options: opts(
      ["a", "The process by which a cell changes to become specialised for its job", "Y broses lle mae cell yn newid i ddod yn arbenigol ar gyfer ei swydd"],
      ["b", "The division of a cell into two identical cells", "Rhaniad cell yn ddwy gell unfath"],
      ["c", "The movement of water through a membrane", "Symudiad dŵr drwy bilen"],
      ["d", "The copying of DNA before cell division", "Copïo DNA cyn rhaniad celloedd"],
    ),
    answer: "a",
    explanation: t(
      "Differentiation makes a cell specialised. B describes mitosis, C osmosis and D DNA replication.",
      "Mae gwahaniaethu yn gwneud cell yn arbenigol. Mae B yn disgrifio mitosis, C osmosis a D dyblygiad DNA.",
    ),
  },
  {
    id: "bio-c26", topicId, kind: "match", marks: 4,
    prompt: t("Match each specialised cell to a feature that suits its function.", "Cysylltwch bob cell arbenigol â nodwedd sy'n gweddu i'w swyddogaeth."),
    pairs: [
      { id: "sperm", left: t("Sperm cell", "Cell sberm"), right: t("Acrosome holding digestive enzymes", "Acrosom yn dal ensymau treulio") },
      { id: "muscle", left: t("Muscle cell", "Cell gyhyr"), right: t("Protein fibres that can shorten", "Ffibrau protein sy'n gallu byrhau") },
      { id: "xylem", left: t("Xylem cell", "Cell sylem"), right: t("Hollow tube strengthened with lignin", "Tiwb gwag wedi'i gryfhau â lignin") },
      { id: "nerve", left: t("Nerve cell", "Cell nerfol"), right: t("Long axon to carry impulses", "Acson hir i gario ysgogiadau") },
    ],
    explanation: t("One mark for each correct match.", "Un marc am bob pâr cywir."),
  },
  {
    id: "bio-c27", topicId, kind: "mcq", marks: 1,
    prompt: t("Why does a sperm cell have many mitochondria in its middle section?", "Pam mae gan gell sberm lawer o fitocondria yn ei rhan ganol?"),
    options: opts(
      ["a", "To release energy for the tail to move", "I ryddhau egni i'r gynffon symud"],
      ["b", "To digest the outer layer of the egg", "I dreulio haen allanol yr wy"],
      ["c", "To store the genetic information", "I storio'r wybodaeth enetig"],
      ["d", "To make the head more streamlined", "I wneud y pen yn fwy llyfn"],
    ),
    answer: "a",
    explanation: t(
      "Mitochondria release energy by respiration. The acrosome holds the digestive enzymes and the nucleus holds the DNA.",
      "Mae mitocondria yn rhyddhau egni drwy resbiradaeth. Mae'r acrosom yn dal yr ensymau treulio ac mae'r cnewyllyn yn dal y DNA.",
    ),
  },
  {
    id: "bio-c28", topicId, kind: "written", marks: 2,
    prompt: t(
      "Explain how the structure of a root hair cell makes it well suited to its function.",
      "Esboniwch sut mae adeiledd cell wreiddflewyn yn ei gwneud yn addas iawn i'w swyddogaeth.",
    ),
    markScheme: {
      en: ["It has a long extension (the root hair), which gives it a large surface area.", "So it can absorb water and mineral ions from the soil faster / more quickly."],
      cy: ["Mae ganddi estyniad hir (y gwreiddflewyn), sy'n rhoi arwynebedd arwyneb mawr iddi.", "Felly gall amsugno dŵr ac ïonau mwynol o'r pridd yn gyflymach."],
    },
    modelAnswer: t(
      "A root hair cell has a long extension, the root hair, which gives it a large surface area. This means it can absorb more water and mineral ions from the soil, and do it faster.",
      "Mae gan gell wreiddflewyn estyniad hir, y gwreiddflewyn, sy'n rhoi arwynebedd arwyneb mawr iddi. Mae hyn yn golygu y gall amsugno mwy o ddŵr ac ïonau mwynol o'r pridd, a gwneud hynny'n gyflymach.",
    ),
    explanation: t("One mark for the structure and one for how it helps the function.", "Un marc am yr adeiledd ac un am sut mae'n helpu'r swyddogaeth."),
  },
  {
    id: "bio-c29", topicId, kind: "mcq", marks: 1,
    prompt: t("Which of these cells is dead when it is fully formed and working?", "Pa un o'r celloedd hyn sy'n farw pan fydd wedi'i ffurfio'n llawn ac yn gweithio?"),
    options: opts(
      ["a", "Xylem cell", "Cell sylem"],
      ["b", "Nerve cell", "Cell nerfol"],
      ["c", "Muscle cell", "Cell gyhyr"],
      ["d", "Companion cell", "Cell gydymaith"],
    ),
    answer: "a",
    explanation: t(
      "Mature xylem cells are dead, hollow tubes. Their strong lignin walls and empty centres carry water easily.",
      "Mae celloedd sylem aeddfed yn diwbiau gwag, marw. Mae eu waliau lignin cryf a'u canolau gwag yn cario dŵr yn hawdd.",
    ),
  },

  // ---- Culturing microorganisms ----
  {
    id: "bio-c30", topicId, kind: "numeric", marks: 2,
    prompt: t(
      "One bacterium divides every 20 minutes. How many bacteria are there after 2 hours, assuming none die?",
      "Mae un bacteriwm yn rhannu bob 20 munud. Faint o facteria sydd ar ôl 2 awr, gan dybio nad oes yr un yn marw?",
    ),
    answer: 64, tolerance: 0,
    explanation: t("120 ÷ 20 = 6 divisions. 2⁶ = 64.", "120 ÷ 20 = 6 ymholltiad. 2⁶ = 64."),
  },
  {
    id: "bio-c31", topicId, kind: "numeric", marks: 2,
    prompt: t(
      "A clear zone around an antibiotic disc has a diameter of 14 mm. Calculate its area in mm². Use π = 3.14.",
      "Mae diamedr parth clir o gwmpas disg gwrthfiotig yn 14 mm. Cyfrifwch ei arwynebedd mewn mm². Defnyddiwch π = 3.14.",
    ),
    answer: 153.9, tolerance: 0.6, unit: t("mm²", "mm²"),
    explanation: t(
      "Radius = 7 mm. Area = 3.14 × 7² = 153.86 mm², so about 154 mm².",
      "Radiws = 7 mm. Arwynebedd = 3.14 × 7² = 153.86 mm², felly tua 154 mm².",
    ),
  },
  {
    id: "bio-c32", topicId, kind: "mcq", marks: 1,
    prompt: t("Why are cultures in school laboratories incubated at about 25 °C rather than 37 °C?", "Pam mae meithriniadau mewn labordai ysgol yn cael eu deori ar tua 25 °C yn hytrach na 37 °C?"),
    options: opts(
      ["a", "37 °C could allow harmful bacteria that live at body temperature to grow", "Gallai 37 °C adael i facteria niweidiol sy'n byw ar dymheredd y corff dyfu"],
      ["b", "Bacteria cannot grow at 37 °C", "Ni all bacteria dyfu ar 37 °C"],
      ["c", "25 °C is the temperature at which agar melts", "25 °C yw'r tymheredd lle mae agar yn toddi"],
      ["d", "Bacteria grow faster at lower temperatures", "Mae bacteria'n tyfu'n gyflymach ar dymereddau is"],
    ),
    answer: "a",
    explanation: t(
      "Disease-causing bacteria grow best at body temperature, so a lower temperature is a safety measure.",
      "Mae bacteria sy'n achosi clefydau yn tyfu orau ar dymheredd y corff, felly mae tymheredd is yn fesur diogelwch.",
    ),
  },
  {
    id: "bio-c33", topicId, kind: "mcq", marks: 1,
    prompt: t("Why is the lid of a Petri dish taped on?", "Pam mae caead dysgl Petri yn cael ei gludo â thâp?"),
    options: opts(
      ["a", "To stop microorganisms from the air getting in", "I atal micro-organebau o'r aer rhag mynd i mewn"],
      ["b", "To stop the agar drying out in the fridge", "I atal yr agar rhag sychu yn yr oergell"],
      ["c", "To keep the bacteria warm", "I gadw'r bacteria'n gynnes"],
      ["d", "To make the clear zones bigger", "I wneud y parthau clir yn fwy"],
    ),
    answer: "a",
    explanation: t(
      "Taping the lid keeps the culture free of contamination from the air.",
      "Mae gludo'r caead yn cadw'r meithriniad yn rhydd rhag halogiad o'r aer.",
    ),
  },
  {
    id: "bio-c34", topicId, kind: "written", marks: 2,
    prompt: t(
      "Explain why an inoculating loop is passed through a flame before it is used.",
      "Esboniwch pam mae dolen frechu yn cael ei phasio drwy fflam cyn ei defnyddio.",
    ),
    markScheme: {
      en: ["The flame sterilises the loop / kills microorganisms on it.", "So that no unwanted microorganisms contaminate the culture."],
      cy: ["Mae'r fflam yn diheintio'r ddolen / yn lladd micro-organebau arni.", "Fel nad yw micro-organebau diangen yn halogi'r meithriniad."],
    },
    modelAnswer: t(
      "The flame sterilises the loop by killing any microorganisms on it, so that no unwanted microorganisms get into the culture.",
      "Mae'r fflam yn diheintio'r ddolen drwy ladd unrhyw ficro-organebau arni, fel nad yw micro-organebau diangen yn mynd i mewn i'r meithriniad.",
    ),
    explanation: t("One mark for each point.", "Un marc am bob pwynt."),
  },

  // ---- Chromosomes, mitosis and the cell cycle ----
  {
    id: "bio-c35", topicId, kind: "mcq", marks: 1,
    prompt: t("How many chromosomes are in a normal human body cell?", "Faint o gromosomau sydd mewn cell gorff ddynol arferol?"),
    options: opts(
      ["a", "23", "23"],
      ["b", "46", "46"],
      ["c", "92", "92"],
      ["d", "2", "2"],
    ),
    answer: "b",
    explanation: t(
      "Human body cells have 23 pairs of chromosomes, which is 46 in total.",
      "Mae gan gelloedd corff dynol 23 pâr o gromosomau, sef 46 i gyd.",
    ),
  },
  {
    id: "bio-c36", topicId, kind: "mcq", marks: 1,
    prompt: t("How do the daughter cells made by mitosis compare with the parent cell?", "Sut mae'r celloedd merch a wneir gan fitosis yn cymharu â'r gell riant?"),
    options: opts(
      ["a", "They are genetically identical to it", "Maen nhw'n enetig unfath â hi"],
      ["b", "They have half as many chromosomes", "Mae ganddyn nhw hanner cymaint o gromosomau"],
      ["c", "They each have different genes", "Mae gan bob un enynnau gwahanol"],
      ["d", "They have twice as many chromosomes", "Mae ganddyn nhw ddwywaith cymaint o gromosomau"],
    ),
    answer: "a",
    explanation: t(
      "Mitosis copies the full set of chromosomes, so the daughter cells are genetically identical to the parent and to each other.",
      "Mae mitosis yn copïo'r set lawn o gromosomau, felly mae'r celloedd merch yn enetig unfath â'r rhiant ac â'i gilydd.",
    ),
  },
  {
    id: "bio-c37", topicId, kind: "order", marks: 2,
    prompt: t("Put the stages of the cell cycle in order.", "Rhowch gamau cylchred y gell yn eu trefn."),
    items: opts(
      ["grow", "The cell grows and its DNA replicates", "Mae'r gell yn tyfu ac mae ei DNA yn dyblygu"],
      ["pull", "One set of chromosomes is pulled to each end of the cell", "Mae un set o gromosomau'n cael ei thynnu i bob pen i'r gell"],
      ["nucleus", "The nucleus divides", "Mae'r cnewyllyn yn rhannu"],
      ["cyto", "The cytoplasm and cell membrane divide", "Mae'r cytoplasm a'r gellbilen yn rhannu"],
    ),
    explanation: t(
      "DNA must be copied first. Then mitosis shares it out, and finally the rest of the cell divides.",
      "Rhaid copïo'r DNA yn gyntaf. Yna mae mitosis yn ei rannu, ac yn olaf mae gweddill y gell yn rhannu.",
    ),
  },
  {
    id: "bio-c38", topicId, kind: "numeric", marks: 1,
    prompt: t(
      "A single cell divides by mitosis 5 times, and every new cell keeps dividing. How many cells are there?",
      "Mae un gell yn rhannu drwy fitosis 5 gwaith, ac mae pob cell newydd yn dal i rannu. Faint o gelloedd sydd yna?",
    ),
    answer: 32, tolerance: 0,
    explanation: t("2⁵ = 2 × 2 × 2 × 2 × 2 = 32.", "2⁵ = 2 × 2 × 2 × 2 × 2 = 32."),
  },
  {
    id: "bio-c39", topicId, kind: "written", marks: 2,
    prompt: t(
      "Explain why a cell must replicate its DNA before mitosis.",
      "Esboniwch pam mae'n rhaid i gell ddyblygu ei DNA cyn mitosis.",
    ),
    markScheme: {
      en: ["So that there are two copies of each chromosome.", "So each daughter cell gets a full set of chromosomes / genetic information (and is genetically identical)."],
      cy: ["Fel bod dau gopi o bob cromosom.", "Fel bod pob cell ferch yn cael set lawn o gromosomau / gwybodaeth enetig (ac yn enetig unfath)."],
    },
    modelAnswer: t(
      "Replication makes two copies of every chromosome, so that when the cell divides each daughter cell receives a full set of genetic information and is genetically identical to the parent.",
      "Mae dyblygu yn gwneud dau gopi o bob cromosom, fel bod pob cell ferch, pan fydd y gell yn rhannu, yn cael set lawn o wybodaeth enetig ac yn enetig unfath â'r rhiant.",
    ),
    explanation: t("One mark for each point.", "Un marc am bob pwynt."),
  },

  // ---- Stem cells ----
  {
    id: "bio-c40", topicId, kind: "mcq", marks: 1,
    prompt: t("What is a stem cell?", "Beth yw bôn-gell?"),
    options: opts(
      ["a", "An undifferentiated cell that can divide and can become other types of cell", "Cell ddigyfnewid sy'n gallu rhannu ac yn gallu dod yn fathau eraill o gell"],
      ["b", "A cell found only in the stem of a plant", "Cell sydd i'w chael yng nghoesyn planhigyn yn unig"],
      ["c", "A fully specialised nerve cell", "Cell nerfol arbenigol lawn"],
      ["d", "A cell that cannot divide", "Cell na all rannu"],
    ),
    answer: "a",
    explanation: t(
      "Stem cells are undifferentiated. They divide to make more cells and can differentiate into specialised types.",
      "Mae bôn-gelloedd yn ddigyfnewid. Maen nhw'n rhannu i wneud mwy o gelloedd a gallan nhw wahaniaethu'n fathau arbenigol.",
    ),
  },
  {
    id: "bio-c41", topicId, kind: "mcq", marks: 1,
    prompt: t("Where are stem cells found in a plant?", "Ble mae bôn-gelloedd i'w cael mewn planhigyn?"),
    options: opts(
      ["a", "In meristems at the tips of roots and shoots", "Mewn meristemau ym mhennau gwreiddiau ac egin"],
      ["b", "In xylem vessels", "Mewn llestri sylem"],
      ["c", "In the cell walls", "Yn y cellfuriau"],
      ["d", "In the permanent vacuole", "Yn y gwagolyn parhaol"],
    ),
    answer: "a",
    explanation: t(
      "Meristems are the growing regions of a plant, and their cells can differentiate into any plant cell type.",
      "Meristemau yw rhannau tyfu planhigyn, a gall eu celloedd wahaniaethu'n unrhyw fath o gell planhigyn.",
    ),
  },
  {
    id: "bio-c42", topicId, kind: "multi", marks: 2,
    prompt: t("Which of these are possible concerns about treating patients with stem cells?", "Pa rai o'r rhain sy'n bryderon posibl am drin cleifion â bôn-gelloedd?"),
    options: opts(
      ["a", "A virus in the cells could be passed to the patient", "Gallai firws yn y celloedd gael ei drosglwyddo i'r claf"],
      ["b", "Some people object to using human embryos", "Mae rhai pobl yn gwrthwynebu defnyddio embryonau dynol"],
      ["c", "Stem cells cannot divide in the laboratory", "Ni all bôn-gelloedd rannu yn y labordy"],
      ["d", "Stem cells can only become blood cells", "Dim ond celloedd gwaed y gall bôn-gelloedd ddod"],
    ),
    answers: ["a", "b"],
    explanation: t(
      "Infection risk and ethical objections are the two standard concerns. Stem cells do divide in the lab, and embryonic stem cells can become many cell types.",
      "Y risg o haint a gwrthwynebiadau moesegol yw'r ddau bryder safonol. Mae bôn-gelloedd yn rhannu yn y labordy, a gall bôn-gelloedd embryonig ddod yn sawl math o gell.",
    ),
  },
  {
    id: "bio-c43", topicId, kind: "written", marks: 2,
    prompt: t(
      "Give two reasons why some people object to using embryonic stem cells in medicine.",
      "Rhowch ddau reswm pam mae rhai pobl yn gwrthwynebu defnyddio bôn-gelloedd embryonig mewn meddygaeth.",
    ),
    markScheme: {
      en: [
        "Obtaining the cells destroys the embryo, which some see as ending a potential human life.",
        "Religious or personal beliefs that an embryo has the right to life.",
        "Some think adult stem cells or other treatments should be used instead.",
      ],
      cy: [
        "Mae cael y celloedd yn dinistrio'r embryo, y mae rhai'n ei weld fel diweddu bywyd dynol posibl.",
        "Credoau crefyddol neu bersonol bod gan embryo hawl i fywyd.",
        "Mae rhai'n meddwl y dylid defnyddio bôn-gelloedd oedolyn neu driniaethau eraill yn lle hynny.",
      ],
    },
    modelAnswer: t(
      "Taking stem cells from an embryo destroys it, and some people believe an embryo is a potential human life with a right to be protected, often for religious reasons.",
      "Mae cymryd bôn-gelloedd o embryo yn ei ddinistrio, ac mae rhai pobl yn credu bod embryo yn fywyd dynol posibl â hawl i gael ei ddiogelu, yn aml am resymau crefyddol.",
    ),
    explanation: t("Two marks: any two different points.", "Dau farc: unrhyw ddau bwynt gwahanol."),
  },
  {
    id: "bio-c44", topicId, kind: "mcq", marks: 1,
    prompt: t("Why can meristem tissue be used to clone plants?", "Pam gellir defnyddio meinwe meristem i glonio planhigion?"),
    options: opts(
      ["a", "Its stem cells can differentiate into any type of plant cell", "Gall ei bôn-gelloedd wahaniaethu'n unrhyw fath o gell planhigyn"],
      ["b", "It contains no DNA", "Does dim DNA ynddi"],
      ["c", "It is made of dead cells", "Mae wedi'i gwneud o gelloedd marw"],
      ["d", "It only makes xylem", "Dim ond sylem mae'n ei wneud"],
    ),
    answer: "a",
    explanation: t(
      "Because meristem cells can become any plant cell, a small piece of tissue can grow into a whole new plant.",
      "Gan y gall celloedd meristem ddod yn unrhyw gell planhigyn, gall darn bach o feinwe dyfu'n blanhigyn cyfan newydd.",
    ),
  },
];
