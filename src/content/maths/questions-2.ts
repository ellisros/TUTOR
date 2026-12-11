import type { Question } from "@/lib/content/types";
import { opts, t } from "../helpers";

// TUTOR practice questions for GCSE Maths. Written for this platform; none are taken from official papers.

const T = { number: "math-number", algebra: "math-algebra", ratio: "math-ratio", geometry: "math-geometry" };

export const mathsQuestions2: Question[] = [
  // ---- Indices and standard form ----
  {
    id: "mth-37", topicId: T.number, kind: "mcq", marks: 1,
    prompt: t("Simplify x³ × x⁴.", "Symleiddiwch x³ × x⁴."),
    options: opts(["a", "x⁷", "x⁷"], ["b", "x¹²", "x¹²"], ["c", "2x⁷", "2x⁷"], ["d", "x¹", "x¹"]),
    answer: "a",
    explanation: t("Add the indices when you multiply with the same base: 3 + 4 = 7.", "Adiwch yr indecsau wrth luosi gyda'r un sail: 3 + 4 = 7."),
  },
  {
    id: "mth-38", topicId: T.number, kind: "numeric", marks: 2,
    prompt: t("Work out 2⁻³ as a decimal.", "Cyfrifwch 2⁻³ fel degolyn."),
    answer: 0.125, tolerance: 0.0005,
    explanation: t("2⁻³ = 1 ÷ 2³ = 1 ÷ 8 = 0.125.", "2⁻³ = 1 ÷ 2³ = 1 ÷ 8 = 0.125."),
  },
  {
    id: "mth-39", topicId: T.number, kind: "mcq", marks: 1,
    prompt: t("Write 45 000 in standard form.", "Ysgrifennwch 45 000 mewn ffurf safonol."),
    options: opts(["a", "4.5 × 10⁴", "4.5 × 10⁴"], ["b", "45 × 10³", "45 × 10³"], ["c", "4.5 × 10³", "4.5 × 10³"], ["d", "0.45 × 10⁵", "0.45 × 10⁵"]),
    answer: "a",
    explanation: t("The decimal point moves 4 places, giving 4.5 × 10⁴. In B and D the first number is not between 1 and 10.", "Mae'r pwynt degol yn symud 4 lle, gan roi 4.5 × 10⁴. Yn B a D dydy'r rhif cyntaf ddim rhwng 1 a 10."),
  },
  {
    id: "mth-40", topicId: T.number, kind: "numeric", marks: 2,
    prompt: t("Work out (3 × 10⁴) × (2 × 10³). Give your answer as an ordinary number.", "Cyfrifwch (3 × 10⁴) × (2 × 10³). Rhowch eich ateb fel rhif cyffredin."),
    answer: 60000000, tolerance: 0,
    explanation: t("3 × 2 = 6 and 10⁴ × 10³ = 10⁷, so the answer is 6 × 10⁷ = 60 000 000.", "3 × 2 = 6 ac mae 10⁴ × 10³ = 10⁷, felly'r ateb yw 6 × 10⁷ = 60 000 000."),
  },

  // ---- Straight-line graphs ----
  {
    id: "mth-41", topicId: T.algebra, kind: "numeric", marks: 2,
    prompt: t("Find the gradient of the line through (1, 2) and (5, 10).", "Dewch o hyd i raddiant y llinell drwy (1, 2) a (5, 10)."),
    answer: 2, tolerance: 0,
    explanation: t("Change in y = 8 and change in x = 4, so the gradient is 8 ÷ 4 = 2.", "Newid yn y = 8 a newid yn x = 4, felly'r graddiant yw 8 ÷ 4 = 2."),
  },
  {
    id: "mth-42", topicId: T.algebra, kind: "mcq", marks: 1,
    prompt: t("What is the y-intercept of y = 3x − 5?", "Beth yw rhyngdoriad y y = 3x − 5?"),
    options: opts(["a", "−5", "−5"], ["b", "3", "3"], ["c", "5", "5"], ["d", "−3", "−3"]),
    answer: "a",
    explanation: t("In y = mx + c, c is the y-intercept. Here c = −5. The gradient is 3.", "Yn y = mx + c, c yw'r rhyngdoriad y. Yma c = −5. Y graddiant yw 3."),
  },
  {
    id: "mth-43", topicId: T.algebra, kind: "mcq", marks: 1,
    prompt: t("Which line is parallel to y = 2x + 1?", "Pa linell sy'n baralel i y = 2x + 1?"),
    options: opts(["a", "y = 2x − 7", "y = 2x − 7"], ["b", "y = x + 1", "y = x + 1"], ["c", "y = −2x + 1", "y = −2x + 1"], ["d", "y = ½x + 1", "y = ½x + 1"]),
    answer: "a",
    explanation: t("Parallel lines have the same gradient, 2.", "Mae gan linellau paralel yr un graddiant, 2."),
  },
  {
    id: "mth-44", topicId: T.algebra, kind: "numeric", marks: 2,
    prompt: t("A line has gradient −3 and passes through (0, 4). Find y when x = 2.", "Mae gan linell raddiant −3 ac mae'n mynd drwy (0, 4). Dewch o hyd i y pan fo x = 2."),
    answer: -2, tolerance: 0,
    explanation: t("The equation is y = −3x + 4. When x = 2, y = −6 + 4 = −2.", "Yr hafaliad yw y = −3x + 4. Pan fo x = 2, y = −6 + 4 = −2."),
  },

  // ---- Angles and polygons ----
  {
    id: "mth-45", topicId: T.geometry, kind: "numeric", marks: 2,
    prompt: t("What is the sum of the interior angles of a hexagon, in degrees?", "Beth yw swm onglau mewnol hecsagon, mewn graddau?"),
    answer: 720, tolerance: 0,
    explanation: t("(6 − 2) × 180 = 720.", "(6 − 2) × 180 = 720."),
  },
  {
    id: "mth-46", topicId: T.geometry, kind: "numeric", marks: 2,
    prompt: t("What is the size of one exterior angle of a regular octagon, in degrees?", "Beth yw maint un ongl allanol octagon rheolaidd, mewn graddau?"),
    answer: 45, tolerance: 0,
    explanation: t("Exterior angles add up to 360°, and an octagon has 8: 360 ÷ 8 = 45.", "Mae onglau allanol yn adio i 360°, ac mae gan octagon 8: 360 ÷ 8 = 45."),
  },
  {
    id: "mth-47", topicId: T.geometry, kind: "mcq", marks: 1,
    prompt: t("Which pair of angles on parallel lines are equal and form a Z shape?", "Pa bâr o onglau ar linellau paralel sy'n hafal ac yn ffurfio siâp Z?"),
    options: opts(["a", "Alternate angles", "Onglau halternaidd"], ["b", "Co-interior angles", "Onglau cyd-fewnol"], ["c", "Angles on a straight line", "Onglau ar linell syth"], ["d", "Angles around a point", "Onglau o gwmpas pwynt"]),
    answer: "a",
    explanation: t("Alternate angles are equal. Co-interior angles add up to 180°.", "Mae onglau halternaidd yn hafal. Mae onglau cyd-fewnol yn adio i 180°."),
  },
  {
    id: "mth-48", topicId: T.geometry, kind: "numeric", marks: 2,
    prompt: t("A regular polygon has an exterior angle of 30°. How many sides does it have?", "Mae gan bolygon rheolaidd ongl allanol o 30°. Faint o ochrau sydd ganddo?"),
    answer: 12, tolerance: 0,
    explanation: t("360 ÷ 30 = 12.", "360 ÷ 30 = 12."),
  },

  // ---- Volume and surface area ----
  {
    id: "mth-49", topicId: T.geometry, kind: "numeric", marks: 1,
    prompt: t("Find the volume of a cuboid measuring 3 cm by 4 cm by 5 cm, in cm³.", "Dewch o hyd i gyfaint ciwboid sy'n mesur 3 cm wrth 4 cm wrth 5 cm, mewn cm³."),
    answer: 60, tolerance: 0, unit: t("cm³", "cm³"),
    explanation: t("3 × 4 × 5 = 60.", "3 × 4 × 5 = 60."),
  },
  {
    id: "mth-50", topicId: T.geometry, kind: "numeric", marks: 2,
    prompt: t("A cylinder has radius 3 cm and height 10 cm. Find its volume in cm³ to 1 decimal place.", "Mae gan silindr radiws 3 cm ac uchder 10 cm. Dewch o hyd i'w gyfaint mewn cm³ i 1 lle degol."),
    answer: 282.7, tolerance: 0.2, unit: t("cm³", "cm³"),
    explanation: t("V = π × 3² × 10 = 90π = 282.7.", "V = π × 3² × 10 = 90π = 282.7."),
  },
  {
    id: "mth-51", topicId: T.geometry, kind: "numeric", marks: 2,
    prompt: t("Find the surface area of a cube with side 5 cm, in cm².", "Dewch o hyd i arwynebedd arwyneb ciwb ag ochr 5 cm, mewn cm²."),
    answer: 150, tolerance: 0, unit: t("cm²", "cm²"),
    explanation: t("Each face is 25 cm² and there are 6 faces: 6 × 25 = 150.", "Mae pob wyneb yn 25 cm² ac mae 6 wyneb: 6 × 25 = 150."),
  },
  {
    id: "mth-52", topicId: T.geometry, kind: "numeric", marks: 2,
    prompt: t("A prism has a cross-section of area 12 cm² and a length of 7 cm. Find its volume in cm³.", "Mae gan brism drawstoriad ag arwynebedd 12 cm² a hyd o 7 cm. Dewch o hyd i'w gyfaint mewn cm³."),
    answer: 84, tolerance: 0, unit: t("cm³", "cm³"),
    explanation: t("Volume = area of cross-section × length = 12 × 7 = 84.", "Cyfaint = arwynebedd trawstoriad × hyd = 12 × 7 = 84."),
  },

  // ---- Compound measures ----
  {
    id: "mth-53", topicId: T.ratio, kind: "numeric", marks: 2,
    prompt: t("A car travels 150 km in 2.5 hours. Find its average speed in km/h.", "Mae car yn teithio 150 km mewn 2.5 awr. Dewch o hyd i'w fuanedd cyfartalog mewn km/awr."),
    answer: 60, tolerance: 0, unit: t("km/h", "km/awr"),
    explanation: t("Speed = 150 ÷ 2.5 = 60.", "Buanedd = 150 ÷ 2.5 = 60."),
  },
  {
    id: "mth-54", topicId: T.ratio, kind: "numeric", marks: 2,
    prompt: t("A block has mass 540 g and volume 200 cm³. Find its density in g/cm³.", "Mae gan floc fàs 540 g a chyfaint 200 cm³. Dewch o hyd i'w ddwysedd mewn g/cm³."),
    answer: 2.7, tolerance: 0.01, unit: t("g/cm³", "g/cm³"),
    explanation: t("Density = mass ÷ volume = 540 ÷ 200 = 2.7.", "Dwysedd = màs ÷ cyfaint = 540 ÷ 200 = 2.7."),
  },
  {
    id: "mth-55", topicId: T.ratio, kind: "numeric", marks: 2,
    prompt: t("A runner travels at 12 m/s for 40 s. How far does the runner go, in metres?", "Mae rhedwr yn teithio ar 12 m/s am 40 s. Pa mor bell mae'r rhedwr yn mynd, mewn metrau?"),
    answer: 480, tolerance: 0, unit: t("m", "m"),
    explanation: t("Distance = speed × time = 12 × 40 = 480.", "Pellter = buanedd × amser = 12 × 40 = 480."),
  },
  {
    id: "mth-56", topicId: T.ratio, kind: "mcq", marks: 2,
    prompt: t("Convert 72 km/h to m/s.", "Trosiwch 72 km/awr i m/s."),
    options: opts(["a", "20 m/s", "20 m/s"], ["b", "72 m/s", "72 m/s"], ["c", "259.2 m/s", "259.2 m/s"], ["d", "1.2 m/s", "1.2 m/s"]),
    answer: "a",
    explanation: t("Divide km/h by 3.6 to get m/s: 72 ÷ 3.6 = 20.", "Rhannwch km/awr â 3.6 i gael m/s: 72 ÷ 3.6 = 20."),
  },
];
