import type { Assessment, Lesson, Question, Topic } from "@/lib/content/types";
import { opts, t } from "../helpers";
import { physicsMoreLessons, physicsMoreQuestions, physicsMoreTopics } from "./more";

// AQA GCSE Physics (8463) sections 4.1, 4.2 and 4.5. Practice questions are written for TUTOR,
// not taken from official papers. Welsh text is a draft awaiting teacher review.

const AQA = "aqa-gcse-physics";
const base = { subjectId: "physics", cyStatus: "draft" as const };

const energy: Lesson = {
  ...base,
  id: "phys-energy",
  topicId: "phys-energy",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: "4.1" }],
  quiz: ["phys-1", "phys-2", "phys-3"],
  title: { en: "Energy stores, transfers and efficiency", cy: "Storfeydd egni, trosglwyddiadau ac effeithlonrwydd" },
  summary: {
    en: "Energy stores, kinetic and gravitational potential energy calculations, and efficiency.",
    cy: "Storfeydd egni, cyfrifiadau egni cinetig ac egni potensial disgyrchiant, ac effeithlonrwydd.",
  },
  body: {
    en: [
      { type: "p", text: "Energy is stored in different ways. When something happens, energy is transferred from one store to another. The total amount of energy never changes. Energy can't be created or destroyed. This is the principle of conservation of energy." },
      { type: "list", items: ["Kinetic: in moving objects.", "Gravitational potential: in objects lifted above the ground.", "Elastic potential: in stretched or squashed objects such as springs.", "Thermal: in hot objects.", "Chemical: in fuels, food and batteries.", "Nuclear, magnetic and electrostatic stores also exist."] },
      { type: "h", text: "Kinetic energy" },
      { type: "equation", text: "Ek = ½ × m × v²        (J = kg × (m/s)²)" },
      { type: "example", title: "A 2 kg ball moves at 3 m/s", steps: ["v² = 3 × 3 = 9.", "Ek = ½ × 2 × 9 = 9."], answer: "9 J" },
      { type: "h", text: "Gravitational potential energy" },
      { type: "equation", text: "Ep = m × g × h        (g = 9.8 N/kg)" },
      { type: "example", title: "A 5 kg box lifted 10 m", steps: ["Ep = 5 × 9.8 × 10."], answer: "490 J" },
      { type: "h", text: "Efficiency" },
      { type: "p", text: "Some energy is always wasted, mostly as heat. Efficiency tells you what fraction of the input energy is useful." },
      { type: "equation", text: "efficiency = useful output energy ÷ total input energy" },
      { type: "example", title: "A motor takes in 200 J and gives out 60 J of useful energy", steps: ["60 ÷ 200 = 0.3.", "As a percentage: 0.3 × 100 = 30%."], answer: "30%" },
      { type: "callout", tone: "warning", text: "Efficiency can never be more than 1, or 100%. If you get a bigger answer, you have divided the wrong way round." },
      {
        type: "terms",
        items: [
          { id: "conservation", term: "Conservation of energy", def: "Energy can be transferred between stores but not created or destroyed." },
          { id: "kinetic", term: "Kinetic energy", def: "The energy store of a moving object." },
          { id: "gpe", term: "Gravitational potential energy", def: "The energy store of an object lifted above the ground." },
          { id: "efficiency", term: "Efficiency", def: "Useful output energy divided by total input energy." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Caiff egni ei storio mewn gwahanol ffyrdd. Pan fydd rhywbeth yn digwydd, caiff egni ei drosglwyddo o un storfa i'r llall. Dydy cyfanswm yr egni byth yn newid. Ni ellir creu na dinistrio egni. Dyma egwyddor cadwraeth egni." },
      { type: "list", items: ["Cinetig: mewn gwrthrychau symudol.", "Potensial disgyrchiant: mewn gwrthrychau sydd wedi'u codi uwchben y ddaear.", "Potensial elastig: mewn gwrthrychau wedi'u hestyn neu eu gwasgu fel sbringiau.", "Thermol: mewn gwrthrychau poeth.", "Cemegol: mewn tanwyddau, bwyd a batris.", "Mae storfeydd niwclear, magnetig ac electrostatig yn bodoli hefyd."] },
      { type: "h", text: "Egni cinetig" },
      { type: "equation", text: "Ek = ½ × m × v²        (J = kg × (m/s)²)" },
      { type: "example", title: "Mae pêl 2 kg yn symud ar 3 m/s", steps: ["v² = 3 × 3 = 9.", "Ek = ½ × 2 × 9 = 9."], answer: "9 J" },
      { type: "h", text: "Egni potensial disgyrchiant" },
      { type: "equation", text: "Ep = m × g × h        (g = 9.8 N/kg)" },
      { type: "example", title: "Blwch 5 kg wedi'i godi 10 m", steps: ["Ep = 5 × 9.8 × 10."], answer: "490 J" },
      { type: "h", text: "Effeithlonrwydd" },
      { type: "p", text: "Mae peth egni bob amser yn cael ei wastraffu, gan amlaf fel gwres. Mae effeithlonrwydd yn dweud pa ffracsiwn o'r egni mewnbwn sy'n ddefnyddiol." },
      { type: "equation", text: "effeithlonrwydd = egni allbwn defnyddiol ÷ cyfanswm egni mewnbwn" },
      { type: "example", title: "Mae modur yn cymryd 200 J i mewn ac yn rhoi 60 J o egni defnyddiol allan", steps: ["60 ÷ 200 = 0.3.", "Fel canran: 0.3 × 100 = 30%."], answer: "30%" },
      { type: "callout", tone: "warning", text: "Ni all effeithlonrwydd fod yn fwy nag 1, na 100%, byth. Os cewch chi ateb mwy, rydych chi wedi rhannu'r ffordd anghywir." },
      {
        type: "terms",
        items: [
          { id: "conservation", term: "Cadwraeth egni", def: "Gellir trosglwyddo egni rhwng storfeydd ond ni ellir ei greu na'i ddinistrio." },
          { id: "kinetic", term: "Egni cinetig", def: "Storfa egni gwrthrych symudol." },
          { id: "gpe", term: "Egni potensial disgyrchiant", def: "Storfa egni gwrthrych sydd wedi'i godi uwchben y ddaear." },
          { id: "efficiency", term: "Effeithlonrwydd", def: "Egni allbwn defnyddiol wedi'i rannu â chyfanswm egni mewnbwn." },
        ],
      },
    ],
  },
};

const motion: Lesson = {
  ...base,
  id: "phys-motion",
  topicId: "phys-forces",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "4.5" }],
  quiz: ["phys-5", "phys-6", "phys-7"],
  title: { en: "Speed, acceleration and force", cy: "Cyflymder, cyflymiad a grym" },
  summary: {
    en: "Speed, acceleration, distance-time graphs and Newton's second law.",
    cy: "Buanedd, cyflymiad, graffiau pellter-amser a hafaliad Newton.",
  },
  body: {
    en: [
      { type: "equation", text: "speed = distance ÷ time        (m/s = m ÷ s)" },
      { type: "example", title: "A cyclist travels 120 m in 15 s", steps: ["Speed = 120 ÷ 15."], answer: "8 m/s" },
      { type: "p", text: "On a distance-time graph, the gradient of the line is the speed. A steeper line means a faster object. A flat line means the object is stationary." },
      { type: "h", text: "Acceleration" },
      { type: "p", text: "Acceleration is how quickly velocity changes. A negative acceleration means slowing down." },
      { type: "equation", text: "acceleration = change in velocity ÷ time        (m/s²)" },
      { type: "example", title: "A car speeds up from 4 m/s to 16 m/s in 3 s", steps: ["Change in velocity = 16 − 4 = 12 m/s.", "Acceleration = 12 ÷ 3."], answer: "4 m/s²" },
      { type: "h", text: "Newton's second law" },
      { type: "p", text: "The bigger the resultant force on an object, the bigger its acceleration. The bigger its mass, the smaller the acceleration for the same force." },
      { type: "equation", text: "F = m × a        (N = kg × m/s²)" },
      { type: "example", title: "A 1200 kg car accelerates at 2 m/s²", steps: ["F = 1200 × 2."], answer: "2400 N" },
      { type: "callout", tone: "tip", text: "Speed has only a size. Velocity has a size and a direction. This matters for questions about objects that change direction, such as a car going round a bend at constant speed." },
      {
        type: "terms",
        items: [
          { id: "speed", term: "Speed", def: "How fast something is moving. Distance divided by time." },
          { id: "velocity", term: "Velocity", def: "Speed in a given direction." },
          { id: "acceleration", term: "Acceleration", def: "The rate of change of velocity, in m/s²." },
          { id: "resultant-force", term: "Resultant force", def: "The single force that has the same effect as all the forces acting on an object." },
        ],
      },
    ],
    cy: [
      { type: "equation", text: "buanedd = pellter ÷ amser        (m/s = m ÷ s)" },
      { type: "example", title: "Mae beiciwr yn teithio 120 m mewn 15 s", steps: ["Buanedd = 120 ÷ 15."], answer: "8 m/s" },
      { type: "p", text: "Ar graff pellter-amser, graddiant y llinell yw'r buanedd. Mae llinell fwy serth yn golygu gwrthrych cyflymach. Mae llinell wastad yn golygu bod y gwrthrych yn llonydd." },
      { type: "h", text: "Cyflymiad" },
      { type: "p", text: "Cyflymiad yw pa mor gyflym mae cyflymder yn newid. Mae cyflymiad negatif yn golygu arafu." },
      { type: "equation", text: "cyflymiad = newid mewn cyflymder ÷ amser        (m/s²)" },
      { type: "example", title: "Mae car yn cyflymu o 4 m/s i 16 m/s mewn 3 s", steps: ["Newid mewn cyflymder = 16 − 4 = 12 m/s.", "Cyflymiad = 12 ÷ 3."], answer: "4 m/s²" },
      { type: "h", text: "Ail ddeddf Newton" },
      { type: "p", text: "Po fwyaf yw'r grym canlyniadol ar wrthrych, y mwyaf yw ei gyflymiad. Po fwyaf yw ei fàs, y lleiaf yw'r cyflymiad am yr un grym." },
      { type: "equation", text: "F = m × a        (N = kg × m/s²)" },
      { type: "example", title: "Mae car 1200 kg yn cyflymu ar 2 m/s²", steps: ["F = 1200 × 2."], answer: "2400 N" },
      { type: "callout", tone: "tip", text: "Dim ond maint sydd gan fuanedd. Mae gan gyflymder faint a chyfeiriad. Mae hyn yn bwysig ar gyfer cwestiynau am wrthrychau sy'n newid cyfeiriad, fel car yn mynd rownd tro ar fuanedd cyson." },
      {
        type: "terms",
        items: [
          { id: "speed", term: "Buanedd", def: "Pa mor gyflym mae rhywbeth yn symud. Pellter wedi'i rannu ag amser." },
          { id: "velocity", term: "Cyflymder", def: "Buanedd i gyfeiriad penodol." },
          { id: "acceleration", term: "Cyflymiad", def: "Cyfradd newid cyflymder, mewn m/s²." },
          { id: "resultant-force", term: "Grym canlyniadol", def: "Yr un grym sydd â'r un effaith â'r holl rymoedd sy'n gweithredu ar wrthrych." },
        ],
      },
    ],
  },
};

const circuits: Lesson = {
  ...base,
  id: "phys-circuits",
  topicId: "phys-electricity",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "4.2" }],
  quiz: ["phys-9", "phys-10", "phys-11"],
  title: { en: "Current, potential difference and resistance", cy: "Cerrynt, gwahaniaeth potensial a gwrthiant" },
  summary: {
    en: "Charge, current, V = IR, and how series and parallel circuits behave.",
    cy: "Gwefr, cerrynt, V = IR, a sut mae cylchedau cyfres a chyfochrog yn ymddwyn.",
  },
  body: {
    en: [
      { type: "p", text: "Current is the rate of flow of electric charge. In a circuit, it is the flow of electrons round the loop. Potential difference (voltage) is the energy transferred per unit of charge, and it is what pushes the current round. Resistance is how hard it is for current to flow." },
      { type: "equation", text: "charge Q = current I × time t        (C = A × s)" },
      { type: "example", title: "2 A flows for 30 s", steps: ["Q = 2 × 30."], answer: "60 C" },
      { type: "equation", text: "potential difference V = current I × resistance R        (V = A × Ω)" },
      { type: "example", title: "0.5 A flows through a 12 Ω resistor", steps: ["V = 0.5 × 12."], answer: "6 V" },
      { type: "h", text: "Series and parallel" },
      { type: "list", items: ["In a series circuit there is one loop. The current is the same everywhere. The potential differences across the components add up to the supply voltage. Total resistance is the sum of the resistances.", "In a parallel circuit each branch is a separate loop. The current splits between branches and joins up again. The potential difference across each branch is the same as the supply."] },
      { type: "example", title: "Three resistors of 4 Ω, 6 Ω and 10 Ω in series", steps: ["Total resistance = 4 + 6 + 10."], answer: "20 Ω" },
      { type: "h", text: "Measuring" },
      { type: "list", items: ["An ammeter measures current. Connect it in series with the component.", "A voltmeter measures potential difference. Connect it in parallel across the component."] },
      { type: "callout", tone: "warning", text: "A voltmeter has a very high resistance, so it takes almost no current when it is connected in parallel. If you put it in series, it would block the circuit." },
      {
        type: "terms",
        items: [
          { id: "current", term: "Current", def: "The rate of flow of charge, measured in amperes (A)." },
          { id: "pd", term: "Potential difference", def: "The energy transferred per unit of charge, measured in volts (V)." },
          { id: "resistance", term: "Resistance", def: "How much a component opposes the flow of current, measured in ohms (Ω)." },
          { id: "series", term: "Series circuit", def: "A circuit with a single loop for the current." },
          { id: "parallel", term: "Parallel circuit", def: "A circuit with branches, so the current has more than one path." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Cerrynt yw cyfradd llif gwefr drydanol. Mewn cylched, llif electronau o gwmpas y ddolen ydyw. Gwahaniaeth potensial (foltedd) yw'r egni a drosglwyddir fesul uned o wefr, a dyma sy'n gwthio'r cerrynt o gwmpas. Gwrthiant yw pa mor anodd yw hi i gerrynt lifo." },
      { type: "equation", text: "gwefr Q = cerrynt I × amser t        (C = A × s)" },
      { type: "example", title: "Mae 2 A yn llifo am 30 s", steps: ["Q = 2 × 30."], answer: "60 C" },
      { type: "equation", text: "gwahaniaeth potensial V = cerrynt I × gwrthiant R        (V = A × Ω)" },
      { type: "example", title: "Mae 0.5 A yn llifo drwy wrthydd 12 Ω", steps: ["V = 0.5 × 12."], answer: "6 V" },
      { type: "h", text: "Cyfres a chyfochrog" },
      { type: "list", items: ["Mewn cylched cyfres mae un ddolen. Mae'r cerrynt yr un fath ym mhobman. Mae'r gwahaniaethau potensial ar draws y cydrannau yn adio i foltedd y cyflenwad. Cyfanswm y gwrthiant yw swm y gwrthiannau.", "Mewn cylched gyfochrog mae pob cangen yn ddolen ar wahân. Mae'r cerrynt yn hollti rhwng y canghennau ac yn ailuno. Mae'r gwahaniaeth potensial ar draws pob cangen yr un fath â'r cyflenwad."] },
      { type: "example", title: "Tri gwrthydd o 4 Ω, 6 Ω a 10 Ω mewn cyfres", steps: ["Cyfanswm y gwrthiant = 4 + 6 + 10."], answer: "20 Ω" },
      { type: "h", text: "Mesur" },
      { type: "list", items: ["Mae amedr yn mesur cerrynt. Cysylltwch ef mewn cyfres â'r gydran.", "Mae foltmedr yn mesur gwahaniaeth potensial. Cysylltwch ef yn gyfochrog ar draws y gydran."] },
      { type: "callout", tone: "warning", text: "Mae gan foltmedr wrthiant uchel iawn, felly nid yw'n cymryd bron dim cerrynt pan gaiff ei gysylltu'n gyfochrog. Os rhowch chi ef mewn cyfres, byddai'n blocio'r gylched." },
      {
        type: "terms",
        items: [
          { id: "current", term: "Cerrynt", def: "Cyfradd llif gwefr, a fesurir mewn amperau (A)." },
          { id: "pd", term: "Gwahaniaeth potensial", def: "Yr egni a drosglwyddir fesul uned o wefr, a fesurir mewn foltiau (V)." },
          { id: "resistance", term: "Gwrthiant", def: "Faint mae cydran yn gwrthsefyll llif cerrynt, a fesurir mewn ohmau (Ω)." },
          { id: "series", term: "Cylched gyfres", def: "Cylched ag un ddolen i'r cerrynt." },
          { id: "parallel", term: "Cylched gyfochrog", def: "Cylched â changhennau, felly mae gan y cerrynt fwy nag un llwybr." },
        ],
      },
    ],
  },
};

export const physicsLessons = [energy, motion, circuits, ...physicsMoreLessons];

const topic = (id: string, en: string, cy: string, specNote: string, lessons: string[]): Topic => ({ id, subjectId: "physics", title: { en, cy }, specNote, lessons, planned: [] });
export const physicsTopics: Topic[] = [
  topic("phys-energy", "Energy", "Egni", "AQA 4.1", ["phys-energy"]),
  topic("phys-electricity", "Electricity", "Trydan", "AQA 4.2", ["phys-circuits", "phys-power"]),
  topic("phys-forces", "Forces and motion", "Grymoedd a symudiad", "AQA 4.5", ["phys-motion", "phys-newton"]),
  ...physicsMoreTopics,
];

const physicsQuestions1: Question[] = [
  {
    id: "phys-1", topicId: "phys-energy", kind: "numeric", marks: 2,
    prompt: t("Calculate the kinetic energy of a 2 kg ball moving at 3 m/s, in joules.", "Cyfrifwch egni cinetig pêl 2 kg sy'n symud ar 3 m/s, mewn jouleau."),
    answer: 9, tolerance: 0, unit: t("J", "J"),
    explanation: t("Ek = ½ × m × v² = ½ × 2 × 3² = 9 J.", "Ek = ½ × m × v² = ½ × 2 × 3² = 9 J."),
  },
  {
    id: "phys-2", topicId: "phys-energy", kind: "numeric", marks: 2,
    prompt: t("A 5 kg box is lifted 10 m. Calculate the gain in gravitational potential energy, in joules. (g = 9.8 N/kg)", "Caiff blwch 5 kg ei godi 10 m. Cyfrifwch yr ennill mewn egni potensial disgyrchiant, mewn jouleau. (g = 9.8 N/kg)"),
    answer: 490, tolerance: 0.5, unit: t("J", "J"),
    explanation: t("Ep = m × g × h = 5 × 9.8 × 10 = 490 J.", "Ep = m × g × h = 5 × 9.8 × 10 = 490 J."),
  },
  {
    id: "phys-3", topicId: "phys-energy", kind: "numeric", marks: 2,
    prompt: t("A motor takes in 200 J of energy and gives out 60 J of useful energy. What is its efficiency as a percentage?", "Mae modur yn cymryd 200 J o egni i mewn ac yn rhoi 60 J o egni defnyddiol allan. Beth yw ei effeithlonrwydd fel canran?"),
    answer: 30, tolerance: 0.1, unit: t("%", "%"),
    explanation: t("60 ÷ 200 = 0.3, which is 30%.", "60 ÷ 200 = 0.3, sef 30%."),
  },
  {
    id: "phys-4", topicId: "phys-energy", kind: "mcq", marks: 1,
    prompt: t("In which energy store is energy kept in a stretched spring?", "Ym mha storfa egni mae egni'n cael ei gadw mewn sbring wedi'i estyn?"),
    options: opts(["a", "Elastic potential", "Potensial elastig"], ["b", "Kinetic", "Cinetig"], ["c", "Chemical", "Cemegol"], ["d", "Thermal", "Thermol"]),
    answer: "a",
    explanation: t("Stretching or squashing an object stores energy in its elastic potential store.", "Mae ymestyn neu wasgu gwrthrych yn storio egni yn ei storfa potensial elastig."),
  },
  {
    id: "phys-5", topicId: "phys-forces", kind: "numeric", marks: 2,
    prompt: t("A cyclist travels 120 m in 15 s. Calculate the speed in m/s.", "Mae beiciwr yn teithio 120 m mewn 15 s. Cyfrifwch y buanedd mewn m/s."),
    answer: 8, tolerance: 0, unit: t("m/s", "m/s"),
    explanation: t("Speed = distance ÷ time = 120 ÷ 15 = 8 m/s.", "Buanedd = pellter ÷ amser = 120 ÷ 15 = 8 m/s."),
  },
  {
    id: "phys-6", topicId: "phys-forces", kind: "numeric", marks: 2,
    prompt: t("A car speeds up from 4 m/s to 16 m/s in 3 s. Calculate its acceleration in m/s².", "Mae car yn cyflymu o 4 m/s i 16 m/s mewn 3 s. Cyfrifwch ei gyflymiad mewn m/s²."),
    answer: 4, tolerance: 0, unit: t("m/s²", "m/s²"),
    explanation: t("Acceleration = (16 − 4) ÷ 3 = 4 m/s².", "Cyflymiad = (16 − 4) ÷ 3 = 4 m/s²."),
  },
  {
    id: "phys-7", topicId: "phys-forces", kind: "numeric", marks: 2,
    prompt: t("A 1200 kg car accelerates at 2 m/s². Calculate the resultant force on it, in newtons.", "Mae car 1200 kg yn cyflymu ar 2 m/s². Cyfrifwch y grym canlyniadol arno, mewn newtonau."),
    answer: 2400, tolerance: 0, unit: t("N", "N"),
    explanation: t("F = m × a = 1200 × 2 = 2400 N.", "F = m × a = 1200 × 2 = 2400 N."),
  },
  {
    id: "phys-8", topicId: "phys-forces", kind: "mcq", marks: 1,
    prompt: t("What does the gradient of a distance-time graph show?", "Beth mae graddiant graff pellter-amser yn ei ddangos?"),
    options: opts(["a", "Speed", "Buanedd"], ["b", "Acceleration", "Cyflymiad"], ["c", "Distance", "Pellter"], ["d", "Force", "Grym"]),
    answer: "a",
    explanation: t("Gradient = change in distance ÷ change in time, which is speed.", "Graddiant = newid mewn pellter ÷ newid mewn amser, sef buanedd."),
  },
  {
    id: "phys-9", topicId: "phys-electricity", kind: "numeric", marks: 2,
    prompt: t("A current of 0.5 A flows through a 12 Ω resistor. Calculate the potential difference in volts.", "Mae cerrynt o 0.5 A yn llifo drwy wrthydd 12 Ω. Cyfrifwch y gwahaniaeth potensial mewn foltiau."),
    answer: 6, tolerance: 0, unit: t("V", "V"),
    explanation: t("V = I × R = 0.5 × 12 = 6 V.", "V = I × R = 0.5 × 12 = 6 V."),
  },
  {
    id: "phys-10", topicId: "phys-electricity", kind: "numeric", marks: 2,
    prompt: t("A current of 2 A flows for 30 s. How much charge flows, in coulombs?", "Mae cerrynt o 2 A yn llifo am 30 s. Faint o wefr sy'n llifo, mewn coulombau?"),
    answer: 60, tolerance: 0, unit: t("C", "C"),
    explanation: t("Q = I × t = 2 × 30 = 60 C.", "Q = I × t = 2 × 30 = 60 C."),
  },
  {
    id: "phys-11", topicId: "phys-electricity", kind: "numeric", marks: 1,
    prompt: t("Three resistors of 4 Ω, 6 Ω and 10 Ω are connected in series. What is the total resistance in ohms?", "Mae tri gwrthydd o 4 Ω, 6 Ω a 10 Ω wedi'u cysylltu mewn cyfres. Beth yw cyfanswm y gwrthiant mewn ohmau?"),
    answer: 20, tolerance: 0, unit: t("Ω", "Ω"),
    explanation: t("In series, resistances add: 4 + 6 + 10 = 20 Ω.", "Mewn cyfres, mae gwrthiannau'n adio: 4 + 6 + 10 = 20 Ω."),
  },
  {
    id: "phys-12", topicId: "phys-electricity", kind: "mcq", marks: 1,
    prompt: t("How should a voltmeter be connected to measure the potential difference across a bulb?", "Sut dylid cysylltu foltmedr i fesur y gwahaniaeth potensial ar draws bwlb?"),
    options: opts(
      ["a", "In parallel with the bulb", "Yn gyfochrog â'r bwlb"],
      ["b", "In series with the bulb", "Mewn cyfres â'r bwlb"],
      ["c", "In series with the battery", "Mewn cyfres â'r batri"],
      ["d", "It doesn't matter", "Does dim ots"],
    ),
    answer: "a",
    explanation: t("A voltmeter goes in parallel across a component. An ammeter goes in series.", "Mae foltmedr yn mynd yn gyfochrog ar draws cydran. Mae amedr yn mynd mewn cyfres."),
  },
];

export const physicsQuestions: Question[] = [...physicsQuestions1, ...physicsMoreQuestions];

const ids = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => `phys-${a + i}`);
export const physicsAssessments: Assessment[] = [
  {
    id: "phys-unit", kind: "unit", subjectId: "physics",
    title: { en: "Physics unit test", cy: "Prawf uned ffiseg" },
    description: { en: "Energy, forces, electricity, particles, atoms, waves and magnetism. Practice questions, not an official paper.", cy: "Egni, grymoedd, trydan, gronynnau, atomau, tonnau a magnetedd. Cwestiynau ymarfer, nid papur swyddogol." },
    questionIds: ids(1, 33), minutes: 60,
  },
];
