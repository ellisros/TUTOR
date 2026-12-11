import type { Lesson } from "@/lib/content/types";
import { refs } from "../helpers";

// Welsh text is a draft awaiting teacher review.

const BOARDS = ["aqa", "edexcel", "ocr", "eduqas"];
const base = { subjectId: "mathematics", cyStatus: "draft" as const };

export const pythagorasTrig: Lesson = {
  ...base,
  id: "math-pythagoras-trig",
  topicId: "math-geometry",
  minutes: 14,
  specRefs: refs("mathematics", BOARDS, "Geometry and measures"),
  quiz: ["mth-21", "mth-22", "mth-24"],
  title: { en: "Pythagoras and trigonometry", cy: "Pythagoras a thrigonometreg" },
  summary: {
    en: "Find missing sides and angles in right-angled triangles.",
    cy: "Dod o hyd i ochrau ac onglau coll mewn trionglau sgwâr.",
  },
  body: {
    en: [
      { type: "h", text: "Pythagoras' theorem" },
      { type: "p", text: "In a right-angled triangle, the longest side is the hypotenuse. It is opposite the right angle. The squares of the two shorter sides add up to the square of the hypotenuse." },
      { type: "equation", text: "a² + b² = c²        (c is the hypotenuse)" },
      { type: "example", title: "Find the hypotenuse", steps: ["The shorter sides are 6 cm and 8 cm.", "c² = 6² + 8² = 36 + 64 = 100.", "c = √100 = 10."], answer: "10 cm" },
      { type: "example", title: "Find a shorter side", steps: ["The hypotenuse is 13 cm and one side is 5 cm.", "b² = 13² − 5² = 169 − 25 = 144.", "b = √144 = 12."], answer: "12 cm" },
      { type: "callout", tone: "warning", text: "To find a shorter side, subtract. To find the hypotenuse, add. Check that the hypotenuse is always the longest side." },
      { type: "h", text: "Trigonometry: SOH CAH TOA" },
      { type: "p", text: "Label the sides from the point of view of the angle you are using. The hypotenuse is opposite the right angle. The opposite side is across from your angle. The adjacent side is next to your angle." },
      { type: "list", items: ["sin θ = opposite ÷ hypotenuse (SOH)", "cos θ = adjacent ÷ hypotenuse (CAH)", "tan θ = opposite ÷ adjacent (TOA)"] },
      { type: "example", title: "Find a side", steps: ["The hypotenuse is 10 cm and the angle is 30°. You want the opposite side.", "Opposite and hypotenuse means sin: sin 30° = O ÷ 10.", "O = 10 × sin 30° = 10 × 0.5 = 5."], answer: "5 cm" },
      { type: "example", title: "Find an angle", steps: ["The opposite side is 3 cm and the adjacent side is 4 cm.", "tan θ = 3 ÷ 4 = 0.75.", "θ = tan⁻¹(0.75) = 36.87°."], answer: "36.9° (1 decimal place)" },
      { type: "callout", tone: "tip", text: "Check that your calculator is in degree mode. Look for a small D or DEG on the screen. Radian mode gives wrong answers for these questions." },
      {
        type: "terms",
        items: [
          { id: "hypotenuse", term: "Hypotenuse", def: "The longest side of a right-angled triangle, opposite the right angle." },
          { id: "opposite", term: "Opposite", def: "The side across from the angle you are using." },
          { id: "adjacent", term: "Adjacent", def: "The side next to the angle you are using, other than the hypotenuse." },
          { id: "inverse-trig", term: "Inverse trigonometric function", def: "Written sin⁻¹, cos⁻¹ or tan⁻¹. It turns a ratio back into an angle." },
        ],
      },
    ],
    cy: [
      { type: "h", text: "Theorem Pythagoras" },
      { type: "p", text: "Mewn triongl sgwâr, yr ochr hiraf yw'r hypotenws. Mae hi gyferbyn â'r ongl sgwâr. Mae sgwariau'r ddwy ochr fyrrach yn adio i sgwâr yr hypotenws." },
      { type: "equation", text: "a² + b² = c²        (c yw'r hypotenws)" },
      { type: "example", title: "Dewch o hyd i'r hypotenws", steps: ["Mae'r ochrau byrrach yn 6 cm ac 8 cm.", "c² = 6² + 8² = 36 + 64 = 100.", "c = √100 = 10."], answer: "10 cm" },
      { type: "example", title: "Dewch o hyd i ochr fyrrach", steps: ["Mae'r hypotenws yn 13 cm ac un ochr yn 5 cm.", "b² = 13² − 5² = 169 − 25 = 144.", "b = √144 = 12."], answer: "12 cm" },
      { type: "callout", tone: "warning", text: "I ddod o hyd i ochr fyrrach, tynnwch. I ddod o hyd i'r hypotenws, adiwch. Gwiriwch mai'r hypotenws yw'r ochr hiraf bob amser." },
      { type: "h", text: "Trigonometreg: SOH CAH TOA" },
      { type: "p", text: "Labelwch yr ochrau o safbwynt yr ongl rydych chi'n ei defnyddio. Mae'r hypotenws gyferbyn â'r ongl sgwâr. Mae'r ochr gyferbyn ar draws o'ch ongl. Mae'r ochr gyfagos wrth ymyl eich ongl." },
      { type: "list", items: ["sin θ = gyferbyn ÷ hypotenws (SOH)", "cos θ = cyfagos ÷ hypotenws (CAH)", "tan θ = gyferbyn ÷ cyfagos (TOA)"] },
      { type: "example", title: "Dewch o hyd i ochr", steps: ["Mae'r hypotenws yn 10 cm a'r ongl yn 30°. Rydych chi eisiau'r ochr gyferbyn.", "Mae gyferbyn a hypotenws yn golygu sin: sin 30° = G ÷ 10.", "G = 10 × sin 30° = 10 × 0.5 = 5."], answer: "5 cm" },
      { type: "example", title: "Dewch o hyd i ongl", steps: ["Mae'r ochr gyferbyn yn 3 cm a'r ochr gyfagos yn 4 cm.", "tan θ = 3 ÷ 4 = 0.75.", "θ = tan⁻¹(0.75) = 36.87°."], answer: "36.9° (1 lle degol)" },
      { type: "callout", tone: "tip", text: "Gwiriwch fod eich cyfrifiannell yn y modd graddau. Chwiliwch am D bach neu DEG ar y sgrin. Mae'r modd radianau yn rhoi atebion anghywir ar gyfer y cwestiynau hyn." },
      {
        type: "terms",
        items: [
          { id: "hypotenuse", term: "Hypotenws", def: "Ochr hiraf triongl sgwâr, gyferbyn â'r ongl sgwâr." },
          { id: "opposite", term: "Gyferbyn", def: "Yr ochr ar draws o'r ongl rydych chi'n ei defnyddio." },
          { id: "adjacent", term: "Cyfagos", def: "Yr ochr wrth ymyl yr ongl rydych chi'n ei defnyddio, ar wahân i'r hypotenws." },
          { id: "inverse-trig", term: "Ffwythiant trigonometrig gwrthdro", def: "Wedi'i ysgrifennu sin⁻¹, cos⁻¹ neu tan⁻¹. Mae'n troi cymhareb yn ôl yn ongl." },
        ],
      },
    ],
  },
};

export const circlesArea: Lesson = {
  ...base,
  id: "math-circles-area",
  topicId: "math-geometry",
  minutes: 10,
  specRefs: refs("mathematics", BOARDS, "Geometry and measures"),
  quiz: ["mth-25", "mth-26", "mth-27"],
  title: { en: "Area and circles", cy: "Arwynebedd a chylchoedd" },
  summary: {
    en: "Area of rectangles, triangles, parallelograms and trapeziums, plus circumference and area of a circle.",
    cy: "Arwynebedd petryalau, trionglau, paralelogramau a thrapesiymau, a hefyd cylchedd ac arwynebedd cylch.",
  },
  body: {
    en: [
      { type: "h", text: "Area of flat shapes" },
      { type: "list", items: ["Rectangle: base × height.", "Triangle: ½ × base × perpendicular height.", "Parallelogram: base × perpendicular height.", "Trapezium: ½ × (a + b) × h, where a and b are the parallel sides."] },
      { type: "example", title: "Area of a trapezium", steps: ["The parallel sides are 6 cm and 10 cm, and the height is 4 cm.", "Area = ½ × (6 + 10) × 4 = ½ × 16 × 4 = 32."], answer: "32 cm²" },
      { type: "callout", tone: "warning", text: "Use the perpendicular height, which is at right angles to the base. The sloping side of a triangle or parallelogram is not the height." },
      { type: "h", text: "Circles" },
      { type: "p", text: "The radius r is the distance from the centre to the edge. The diameter d is twice the radius. The circumference is the distance around the edge." },
      { type: "equation", text: "circumference C = πd = 2πr        area A = πr²" },
      { type: "example", title: "A circle with radius 5 cm", steps: ["C = 2 × π × 5 = 10π ≈ 31.4 cm.", "A = π × 5² = 25π ≈ 78.5 cm²."], answer: "C ≈ 31.4 cm, A ≈ 78.5 cm²" },
      { type: "p", text: "If a question says 'give your answer in terms of π', leave π in the answer. The circle above has an area of 25π cm²." },
      { type: "callout", tone: "warning", text: "A common slip is using the diameter in πr². Halve the diameter to get the radius first." },
      {
        type: "terms",
        items: [
          { id: "radius", term: "Radius", def: "The distance from the centre of a circle to its edge." },
          { id: "diameter", term: "Diameter", def: "A line across a circle through the centre. It is twice the radius." },
          { id: "circumference", term: "Circumference", def: "The distance around the edge of a circle." },
          { id: "perp-height", term: "Perpendicular height", def: "The height measured at right angles to the base." },
        ],
      },
    ],
    cy: [
      { type: "h", text: "Arwynebedd siapiau gwastad" },
      { type: "list", items: ["Petryal: sail × uchder.", "Triongl: ½ × sail × uchder perpendicwlar.", "Paralelogram: sail × uchder perpendicwlar.", "Trapesiwm: ½ × (a + b) × h, lle mae a a b yn ochrau paralel."] },
      { type: "example", title: "Arwynebedd trapesiwm", steps: ["Yr ochrau paralel yw 6 cm a 10 cm, a'r uchder yw 4 cm.", "Arwynebedd = ½ × (6 + 10) × 4 = ½ × 16 × 4 = 32."], answer: "32 cm²" },
      { type: "callout", tone: "warning", text: "Defnyddiwch yr uchder perpendicwlar, sydd ar ongl sgwâr i'r sail. Nid yw ochr letraws triongl neu baralelogram yn uchder." },
      { type: "h", text: "Cylchoedd" },
      { type: "p", text: "Y radiws r yw'r pellter o'r canol i'r ymyl. Y diamedr d yw dwywaith y radiws. Y cylchedd yw'r pellter o gwmpas yr ymyl." },
      { type: "equation", text: "cylchedd C = πd = 2πr        arwynebedd A = πr²" },
      { type: "example", title: "Cylch â radiws 5 cm", steps: ["C = 2 × π × 5 = 10π ≈ 31.4 cm.", "A = π × 5² = 25π ≈ 78.5 cm²."], answer: "C ≈ 31.4 cm, A ≈ 78.5 cm²" },
      { type: "p", text: "Os dywed cwestiwn 'rhowch eich ateb yn nhermau π', gadewch π yn yr ateb. Arwynebedd y cylch uchod yw 25π cm²." },
      { type: "callout", tone: "warning", text: "Slip cyffredin yw defnyddio'r diamedr yn πr². Haneruwch y diamedr i gael y radiws yn gyntaf." },
      {
        type: "terms",
        items: [
          { id: "radius", term: "Radiws", def: "Y pellter o ganol cylch i'w ymyl." },
          { id: "diameter", term: "Diamedr", def: "Llinell ar draws cylch drwy'r canol. Mae'n ddwywaith y radiws." },
          { id: "circumference", term: "Cylchedd", def: "Y pellter o gwmpas ymyl cylch." },
          { id: "perp-height", term: "Uchder perpendicwlar", def: "Yr uchder a fesurir ar ongl sgwâr i'r sail." },
        ],
      },
    ],
  },
};

export const averages: Lesson = {
  ...base,
  id: "math-averages",
  topicId: "math-stats",
  minutes: 8,
  specRefs: refs("mathematics", BOARDS, "Statistics"),
  quiz: ["mth-29", "mth-30", "mth-31"],
  title: { en: "Averages and range", cy: "Cyfartaleddau ac amrediad" },
  summary: {
    en: "Mean, median, mode and range, including the mean from a frequency table.",
    cy: "Cymedr, canolrif, modd ac amrediad, gan gynnwys y cymedr o dabl amlder.",
  },
  body: {
    en: [
      { type: "list", items: ["Mean: add up all the values and divide by how many there are.", "Median: the middle value when the data is in order. With an even number of values, it is halfway between the middle two.", "Mode: the value that occurs most often.", "Range: the largest value minus the smallest. It measures how spread out the data is."] },
      { type: "example", title: "Data: 3, 7, 4, 7, 9", steps: ["Mean = (3 + 7 + 4 + 7 + 9) ÷ 5 = 30 ÷ 5 = 6.", "In order: 3, 4, 7, 7, 9, so the median is 7.", "The mode is 7, because it appears twice.", "Range = 9 − 3 = 6."], answer: "Mean 6, median 7, mode 7, range 6" },
      { type: "h", text: "The mean from a frequency table" },
      { type: "p", text: "Multiply each value by its frequency, add these up, then divide by the total frequency." },
      { type: "example", title: "Scores 1, 2 and 3 have frequencies 2, 3 and 5", steps: ["Multiply: 1 × 2 = 2, 2 × 3 = 6, 3 × 5 = 15. The total is 23.", "Total frequency = 2 + 3 + 5 = 10.", "Mean = 23 ÷ 10 = 2.3."], answer: "2.3" },
      { type: "callout", tone: "warning", text: "Put the data in order before you find the median. The middle of an unordered list is meaningless." },
      {
        type: "terms",
        items: [
          { id: "mean", term: "Mean", def: "The total of the values divided by the number of values." },
          { id: "median", term: "Median", def: "The middle value when the data is in order." },
          { id: "mode", term: "Mode", def: "The most common value." },
          { id: "range", term: "Range", def: "The largest value minus the smallest value." },
        ],
      },
    ],
    cy: [
      { type: "list", items: ["Cymedr: adiwch yr holl werthoedd a rhannwch â faint sydd ohonyn nhw.", "Canolrif: y gwerth canol pan fydd y data mewn trefn. Gyda nifer eilrif o werthoedd, mae hanner ffordd rhwng y ddau ganol.", "Modd: y gwerth sy'n digwydd amlaf.", "Amrediad: y gwerth mwyaf namyn y lleiaf. Mae'n mesur pa mor wasgaredig yw'r data."] },
      { type: "example", title: "Data: 3, 7, 4, 7, 9", steps: ["Cymedr = (3 + 7 + 4 + 7 + 9) ÷ 5 = 30 ÷ 5 = 6.", "Mewn trefn: 3, 4, 7, 7, 9, felly'r canolrif yw 7.", "Y modd yw 7, oherwydd ei fod yn ymddangos ddwywaith.", "Amrediad = 9 − 3 = 6."], answer: "Cymedr 6, canolrif 7, modd 7, amrediad 6" },
      { type: "h", text: "Y cymedr o dabl amlder" },
      { type: "p", text: "Lluoswch bob gwerth â'i amlder, adiwch y rhain, yna rhannwch â'r cyfanswm amlder." },
      { type: "example", title: "Mae gan sgorau 1, 2 a 3 amlderau 2, 3 a 5", steps: ["Lluoswch: 1 × 2 = 2, 2 × 3 = 6, 3 × 5 = 15. Y cyfanswm yw 23.", "Cyfanswm yr amlder = 2 + 3 + 5 = 10.", "Cymedr = 23 ÷ 10 = 2.3."], answer: "2.3" },
      { type: "callout", tone: "warning", text: "Rhowch y data mewn trefn cyn dod o hyd i'r canolrif. Does dim ystyr i ganol rhestr heb drefn." },
      {
        type: "terms",
        items: [
          { id: "mean", term: "Cymedr", def: "Cyfanswm y gwerthoedd wedi'i rannu â nifer y gwerthoedd." },
          { id: "median", term: "Canolrif", def: "Y gwerth canol pan fydd y data mewn trefn." },
          { id: "mode", term: "Modd", def: "Y gwerth mwyaf cyffredin." },
          { id: "range", term: "Amrediad", def: "Y gwerth mwyaf namyn y gwerth lleiaf." },
        ],
      },
    ],
  },
};

export const probability: Lesson = {
  ...base,
  id: "math-probability",
  topicId: "math-stats",
  minutes: 10,
  specRefs: refs("mathematics", BOARDS, "Probability"),
  quiz: ["mth-33", "mth-34", "mth-35"],
  title: { en: "Probability", cy: "Tebygolrwydd" },
  summary: {
    en: "The probability scale, equally likely outcomes, independent events and expected frequency.",
    cy: "Y raddfa tebygolrwydd, canlyniadau cyfartebol, digwyddiadau annibynnol ac amlder disgwyliedig.",
  },
  body: {
    en: [
      { type: "p", text: "Probability measures how likely something is, on a scale from 0 (impossible) to 1 (certain). You can write it as a fraction, a decimal or a percentage." },
      { type: "equation", text: "P(event) = number of ways it can happen ÷ total number of equally likely outcomes" },
      { type: "example", title: "A bag has 3 red and 5 blue counters", steps: ["There are 3 + 5 = 8 counters.", "P(red) = 3/8."], answer: "3/8" },
      { type: "h", text: "Rules to remember" },
      { type: "list", items: ["All the probabilities of the outcomes of an event add up to 1.", "P(not A) = 1 − P(A).", "For events that can't happen together: P(A or B) = P(A) + P(B).", "For independent events (one doesn't affect the other): P(A and B) = P(A) × P(B)."] },
      { type: "example", title: "Two fair coins, both heads", steps: ["The tosses are independent.", "P(both heads) = 1/2 × 1/2 = 1/4."], answer: "1/4" },
      { type: "h", text: "Expected frequency" },
      { type: "equation", text: "expected number = probability × number of trials" },
      { type: "example", title: "Roll a fair die 60 times. How many sixes do you expect?", steps: ["P(six) = 1/6.", "1/6 × 60 = 10."], answer: "About 10" },
      { type: "callout", tone: "warning", text: "'Expect' doesn't mean 'will get'. Real results vary, and more trials usually get closer to the expected number." },
      {
        type: "terms",
        items: [
          { id: "probability", term: "Probability", def: "A number from 0 to 1 that shows how likely an event is." },
          { id: "independent", term: "Independent events", def: "Events where one outcome doesn't change the chance of the other." },
          { id: "mutually-exclusive", term: "Mutually exclusive", def: "Events that can't happen at the same time." },
          { id: "expected", term: "Expected frequency", def: "Probability times the number of trials." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae tebygolrwydd yn mesur pa mor debygol yw rhywbeth, ar raddfa o 0 (amhosibl) i 1 (sicr). Gallwch ei ysgrifennu fel ffracsiwn, degolyn neu ganran." },
      { type: "equation", text: "P(digwyddiad) = nifer y ffyrdd y gall ddigwydd ÷ cyfanswm nifer y canlyniadau cyfartebol" },
      { type: "example", title: "Mae gan fag 3 chownter coch a 5 glas", steps: ["Mae 3 + 5 = 8 cownter.", "P(coch) = 3/8."], answer: "3/8" },
      { type: "h", text: "Rheolau i'w cofio" },
      { type: "list", items: ["Mae holl debygolrwyddau canlyniadau digwyddiad yn adio i 1.", "P(nid A) = 1 − P(A).", "Ar gyfer digwyddiadau na allan nhw ddigwydd gyda'i gilydd: P(A neu B) = P(A) + P(B).", "Ar gyfer digwyddiadau annibynnol (dydy un ddim yn effeithio ar y llall): P(A a B) = P(A) × P(B)."] },
      { type: "example", title: "Dau ddarn arian teg, y ddau'n dangos pen", steps: ["Mae'r tafliadau'n annibynnol.", "P(y ddau'n dangos pen) = 1/2 × 1/2 = 1/4."], answer: "1/4" },
      { type: "h", text: "Amlder disgwyliedig" },
      { type: "equation", text: "nifer disgwyliedig = tebygolrwydd × nifer y treialon" },
      { type: "example", title: "Rholiwch ddis teg 60 gwaith. Faint o chwechau rydych chi'n eu disgwyl?", steps: ["P(chwech) = 1/6.", "1/6 × 60 = 10."], answer: "Tua 10" },
      { type: "callout", tone: "warning", text: "Dydy 'disgwyl' ddim yn golygu 'cewch chi'. Mae canlyniadau go iawn yn amrywio, ac mae mwy o dreialon fel arfer yn dod yn nes at y nifer disgwyliedig." },
      {
        type: "terms",
        items: [
          { id: "probability", term: "Tebygolrwydd", def: "Rhif o 0 i 1 sy'n dangos pa mor debygol yw digwyddiad." },
          { id: "independent", term: "Digwyddiadau annibynnol", def: "Digwyddiadau lle nad yw un canlyniad yn newid siawns y llall." },
          { id: "mutually-exclusive", term: "Cyd-eithriadol", def: "Digwyddiadau na allan nhw ddigwydd ar yr un pryd." },
          { id: "expected", term: "Amlder disgwyliedig", def: "Tebygolrwydd wedi'i luosi â nifer y treialon." },
        ],
      },
    ],
  },
};
