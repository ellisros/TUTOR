import type { Question } from "@/lib/content/types";
import { opts, t } from "../helpers";

// TUTOR practice questions for GCSE Maths. Written for this platform; none are taken from official papers.

const T = {
  number: "math-number",
  algebra: "math-algebra",
  ratio: "math-ratio",
  geometry: "math-geometry",
  stats: "math-stats",
};

export const mathsQuestions: Question[] = [
  // ---- Fractions ----
  {
    id: "mth-1", topicId: T.number, kind: "mcq", marks: 1,
    prompt: t("Work out 2/3 + 1/6.", "Cyfrifwch 2/3 + 1/6."),
    options: opts(["a", "5/6", "5/6"], ["b", "3/9", "3/9"], ["c", "3/6", "3/6"], ["d", "2/18", "2/18"]),
    answer: "a",
    explanation: t("2/3 = 4/6, and 4/6 + 1/6 = 5/6. Add the numerators once the denominators match, and keep the denominator.", "2/3 = 4/6, ac mae 4/6 + 1/6 = 5/6. Adiwch y rhifiaduron unwaith y bydd yr enwaduron yn cyfateb, a chadwch yr enwadur."),
  },
  {
    id: "mth-2", topicId: T.number, kind: "mcq", marks: 1,
    prompt: t("Work out 3/4 ÷ 2/5.", "Cyfrifwch 3/4 ÷ 2/5."),
    options: opts(["a", "15/8", "15/8"], ["b", "6/20", "6/20"], ["c", "8/15", "8/15"], ["d", "5/8", "5/8"]),
    answer: "a",
    explanation: t("Flip the second fraction and multiply: 3/4 × 5/2 = 15/8.", "Trowch yr ail ffracsiwn a lluoswch: 3/4 × 5/2 = 15/8."),
  },
  {
    id: "mth-3", topicId: T.number, kind: "numeric", marks: 2,
    prompt: t("Work out 2/3 × 3/5. Give your answer as a decimal.", "Cyfrifwch 2/3 × 3/5. Rhowch eich ateb fel degolyn."),
    answer: 0.4, tolerance: 0.001,
    explanation: t("2/3 × 3/5 = 6/15 = 2/5 = 0.4.", "2/3 × 3/5 = 6/15 = 2/5 = 0.4."),
  },
  {
    id: "mth-4", topicId: T.number, kind: "written", marks: 3,
    prompt: t("Work out 1 1/2 × 2 1/3. Give your answer as a mixed number.", "Cyfrifwch 1 1/2 × 2 1/3. Rhowch eich ateb fel rhif cymysg."),
    markScheme: {
      en: ["Change to improper fractions: 3/2 and 7/3.", "Multiply: 21/6 (or 7/2).", "Answer 3 1/2."],
      cy: ["Newid yn ffracsiynau amhriodol: 3/2 a 7/3.", "Lluosi: 21/6 (neu 7/2).", "Ateb 3 1/2."],
    },
    modelAnswer: t("1 1/2 = 3/2 and 2 1/3 = 7/3. 3/2 × 7/3 = 21/6 = 7/2 = 3 1/2.", "1 1/2 = 3/2 a 2 1/3 = 7/3. 3/2 × 7/3 = 21/6 = 7/2 = 3 1/2."),
    explanation: t("One mark for each stage.", "Un marc am bob cam."),
  },

  // ---- Percentages ----
  {
    id: "mth-5", topicId: T.number, kind: "numeric", marks: 1,
    prompt: t("Find 35% of 240.", "Dewch o hyd i 35% o 240."),
    answer: 84, tolerance: 0,
    explanation: t("35% = 0.35. 0.35 × 240 = 84.", "35% = 0.35. 0.35 × 240 = 84."),
  },
  {
    id: "mth-6", topicId: T.number, kind: "numeric", marks: 2,
    prompt: t("A coat costs £150. It is reduced by 12% in a sale. What is the sale price in pounds?", "Mae cot yn costio £150. Caiff ei gostwng 12% mewn sêl. Beth yw pris y sêl mewn punnoedd?"),
    answer: 132, tolerance: 0.01, unit: t("£", "£"),
    explanation: t("100% − 12% = 88%, so multiply by 0.88. 150 × 0.88 = 132.", "100% − 12% = 88%, felly lluoswch â 0.88. 150 × 0.88 = 132."),
  },
  {
    id: "mth-7", topicId: T.number, kind: "numeric", marks: 2,
    prompt: t("After a 25% increase, a price is £60. What was the original price in pounds?", "Ar ôl cynnydd o 25%, pris yw £60. Beth oedd y pris gwreiddiol mewn punnoedd?"),
    answer: 48, tolerance: 0.01, unit: t("£", "£"),
    explanation: t("The multiplier is 1.25. Original = 60 ÷ 1.25 = 48.", "Y lluosydd yw 1.25. Gwreiddiol = 60 ÷ 1.25 = 48."),
  },
  {
    id: "mth-8", topicId: T.number, kind: "mcq", marks: 1,
    prompt: t("A value goes from 50 to 40. What is the percentage change?", "Mae gwerth yn mynd o 50 i 40. Beth yw'r newid canrannol?"),
    options: opts(["a", "20% decrease", "Gostyngiad o 20%"], ["b", "25% decrease", "Gostyngiad o 25%"], ["c", "10% decrease", "Gostyngiad o 10%"], ["d", "20% increase", "Cynnydd o 20%"]),
    answer: "a",
    explanation: t("The change is 10, and 10 ÷ 50 × 100 = 20. Divide by the original (50), not the new value.", "Y newid yw 10, ac mae 10 ÷ 50 × 100 = 20. Rhannwch â'r gwreiddiol (50), nid y gwerth newydd."),
  },

  // ---- Ratio ----
  {
    id: "mth-9", topicId: T.ratio, kind: "mcq", marks: 1,
    prompt: t("Write 12 : 18 in its simplest form.", "Ysgrifennwch 12 : 18 yn ei ffurf symlaf."),
    options: opts(["a", "2 : 3", "2 : 3"], ["b", "3 : 2", "3 : 2"], ["c", "6 : 9", "6 : 9"], ["d", "4 : 6", "4 : 6"]),
    answer: "a",
    explanation: t("Divide both by 6 to get 2 : 3. The others are equivalent but not fully simplified, or in the wrong order.", "Rhannwch y ddau â 6 i gael 2 : 3. Mae'r lleill yn gywerth ond heb eu symleiddio'n llawn, neu yn y drefn anghywir."),
  },
  {
    id: "mth-10", topicId: T.ratio, kind: "numeric", marks: 3,
    prompt: t("Share £84 in the ratio 5 : 7. How many pounds is the larger share?", "Rhannwch £84 yn y gymhareb 5 : 7. Faint o bunnoedd yw'r gyfran fwyaf?"),
    answer: 49, tolerance: 0, unit: t("£", "£"),
    explanation: t("5 + 7 = 12 parts. £84 ÷ 12 = £7 per part. The larger share is 7 × £7 = £49.", "5 + 7 = 12 rhan. £84 ÷ 12 = £7 y rhan. Y gyfran fwyaf yw 7 × £7 = £49."),
  },
  {
    id: "mth-11", topicId: T.ratio, kind: "numeric", marks: 2,
    prompt: t("5 apples cost £2.25. How much do 8 apples cost, in pounds?", "Mae 5 afal yn costio £2.25. Faint mae 8 afal yn ei gostio, mewn punnoedd?"),
    answer: 3.6, tolerance: 0.005, unit: t("£", "£"),
    explanation: t("1 apple = £2.25 ÷ 5 = £0.45. 8 apples = 8 × £0.45 = £3.60.", "1 afal = £2.25 ÷ 5 = £0.45. 8 afal = 8 × £0.45 = £3.60."),
  },
  {
    id: "mth-12", topicId: T.ratio, kind: "mcq", marks: 2,
    prompt: t("A 300 g bag costs £1.20. A 500 g bag costs £1.90. Which is better value?", "Mae bag 300 g yn costio £1.20. Mae bag 500 g yn costio £1.90. Pa un sy'n well gwerth?"),
    options: opts(["a", "The 500 g bag", "Y bag 500 g"], ["b", "The 300 g bag", "Y bag 300 g"], ["c", "They are the same", "Maen nhw'r un fath"], ["d", "You can't tell", "Allwch chi ddim dweud"]),
    answer: "a",
    explanation: t("300 g bag: 120p ÷ 300 = 0.4p per gram. 500 g bag: 190p ÷ 500 = 0.38p per gram. The lower price per gram is the better value.", "Bag 300 g: 120c ÷ 300 = 0.4c y gram. Bag 500 g: 190c ÷ 500 = 0.38c y gram. Y pris is y gram yw'r gwerth gorau."),
  },

  // ---- Equations ----
  {
    id: "mth-13", topicId: T.algebra, kind: "numeric", marks: 2,
    prompt: t("Solve 4x − 7 = 21.", "Datryswch 4x − 7 = 21."),
    answer: 7, tolerance: 0,
    explanation: t("Add 7: 4x = 28. Divide by 4: x = 7.", "Adiwch 7: 4x = 28. Rhannwch â 4: x = 7."),
  },
  {
    id: "mth-14", topicId: T.algebra, kind: "numeric", marks: 3,
    prompt: t("Solve 7x + 3 = 5x + 15.", "Datryswch 7x + 3 = 5x + 15."),
    answer: 6, tolerance: 0,
    explanation: t("Subtract 5x: 2x + 3 = 15. Subtract 3: 2x = 12. Divide by 2: x = 6.", "Tynnwch 5x: 2x + 3 = 15. Tynnwch 3: 2x = 12. Rhannwch â 2: x = 6."),
  },
  {
    id: "mth-15", topicId: T.algebra, kind: "numeric", marks: 2,
    prompt: t("Solve 3(x + 2) = 24.", "Datryswch 3(x + 2) = 24."),
    answer: 6, tolerance: 0,
    explanation: t("Divide by 3: x + 2 = 8. Subtract 2: x = 6.", "Rhannwch â 3: x + 2 = 8. Tynnwch 2: x = 6."),
  },
  {
    id: "mth-16", topicId: T.algebra, kind: "written", marks: 2,
    prompt: t("Solve x/3 − 2 = 4. Show your working.", "Datryswch x/3 − 2 = 4. Dangoswch eich gwaith."),
    markScheme: {
      en: ["Add 2 to both sides: x/3 = 6.", "Multiply both sides by 3: x = 18."],
      cy: ["Adio 2 at y ddwy ochr: x/3 = 6.", "Lluosi'r ddwy ochr â 3: x = 18."],
    },
    modelAnswer: t("x/3 − 2 = 4, so x/3 = 6, so x = 18.", "x/3 − 2 = 4, felly x/3 = 6, felly x = 18."),
    explanation: t("One mark for each step.", "Un marc am bob cam."),
  },

  // ---- Expanding and factorising ----
  {
    id: "mth-17", topicId: T.algebra, kind: "mcq", marks: 2,
    prompt: t("Expand and simplify (x + 2)(x + 6).", "Ehangwch a symleiddiwch (x + 2)(x + 6)."),
    options: opts(["a", "x² + 8x + 12", "x² + 8x + 12"], ["b", "x² + 12", "x² + 12"], ["c", "x² + 8x + 8", "x² + 8x + 8"], ["d", "2x + 8", "2x + 8"]),
    answer: "a",
    explanation: t("x² + 6x + 2x + 12 = x² + 8x + 12.", "x² + 6x + 2x + 12 = x² + 8x + 12."),
  },
  {
    id: "mth-18", topicId: T.algebra, kind: "mcq", marks: 1,
    prompt: t("Factorise 8x + 12.", "Ffactoriwch 8x + 12."),
    options: opts(["a", "4(2x + 3)", "4(2x + 3)"], ["b", "2(4x + 6)", "2(4x + 6)"], ["c", "8(x + 12)", "8(x + 12)"], ["d", "4(2x + 12)", "4(2x + 12)"]),
    answer: "a",
    explanation: t("The highest common factor of 8 and 12 is 4. Option B is a factorisation, but not fully factorised.", "Ffactor cyffredin mwyaf 8 a 12 yw 4. Mae opsiwn B yn ffactorio, ond heb ei ffactorio'n llawn."),
  },
  {
    id: "mth-19", topicId: T.algebra, kind: "mcq", marks: 2,
    prompt: t("Factorise x² + 5x + 6.", "Ffactoriwch x² + 5x + 6."),
    options: opts(["a", "(x + 2)(x + 3)", "(x + 2)(x + 3)"], ["b", "(x + 1)(x + 6)", "(x + 1)(x + 6)"], ["c", "(x − 2)(x − 3)", "(x − 2)(x − 3)"], ["d", "(x + 5)(x + 1)", "(x + 5)(x + 1)"]),
    answer: "a",
    explanation: t("Two numbers that multiply to 6 and add to 5 are 2 and 3.", "Dau rif sy'n lluosi i 6 ac yn adio i 5 yw 2 a 3."),
  },
  {
    id: "mth-20", topicId: T.algebra, kind: "match", marks: 3,
    prompt: t("Match each expression to its factorised form.", "Cysylltwch bob mynegiad â'i ffurf wedi'i ffactorio."),
    pairs: [
      { id: "dots", left: t("x² − 16", "x² − 16"), right: t("(x − 4)(x + 4)", "(x − 4)(x + 4)") },
      { id: "quad", left: t("x² + 9x + 20", "x² + 9x + 20"), right: t("(x + 4)(x + 5)", "(x + 4)(x + 5)") },
      { id: "lin", left: t("2x + 10", "2x + 10"), right: t("2(x + 5)", "2(x + 5)") },
    ],
    explanation: t("One mark for each correct match.", "Un marc am bob pâr cywir."),
  },

  // ---- Pythagoras and trigonometry ----
  {
    id: "mth-21", topicId: T.geometry, kind: "numeric", marks: 2,
    prompt: t("A right-angled triangle has shorter sides of 9 cm and 12 cm. Find the hypotenuse in cm.", "Mae gan driongl sgwâr ochrau byrrach o 9 cm a 12 cm. Dewch o hyd i'r hypotenws mewn cm."),
    answer: 15, tolerance: 0, unit: t("cm", "cm"),
    explanation: t("9² + 12² = 81 + 144 = 225, and √225 = 15.", "9² + 12² = 81 + 144 = 225, ac mae √225 = 15."),
  },
  {
    id: "mth-22", topicId: T.geometry, kind: "numeric", marks: 2,
    prompt: t("A right-angled triangle has a hypotenuse of 17 cm and one side of 8 cm. Find the other side in cm.", "Mae gan driongl sgwâr hypotenws o 17 cm ac un ochr o 8 cm. Dewch o hyd i'r ochr arall mewn cm."),
    answer: 15, tolerance: 0, unit: t("cm", "cm"),
    explanation: t("17² − 8² = 289 − 64 = 225, and √225 = 15.", "17² − 8² = 289 − 64 = 225, ac mae √225 = 15."),
  },
  {
    id: "mth-23", topicId: T.geometry, kind: "numeric", marks: 2,
    prompt: t("In a right-angled triangle, the hypotenuse is 12 cm and one angle is 30°. Find the length of the side opposite the 30° angle, in cm.", "Mewn triongl sgwâr, yr hypotenws yw 12 cm ac un ongl yw 30°. Dewch o hyd i hyd yr ochr gyferbyn â'r ongl 30°, mewn cm."),
    answer: 6, tolerance: 0.01, unit: t("cm", "cm"),
    explanation: t("Opposite and hypotenuse means sin. 12 × sin 30° = 12 × 0.5 = 6.", "Mae gyferbyn a hypotenws yn golygu sin. 12 × sin 30° = 12 × 0.5 = 6."),
  },
  {
    id: "mth-24", topicId: T.geometry, kind: "numeric", marks: 2,
    prompt: t("In a right-angled triangle, the side opposite angle θ is 3 cm and the side adjacent to it is 4 cm. Find θ to 1 decimal place, in degrees.", "Mewn triongl sgwâr, mae'r ochr gyferbyn ag ongl θ yn 3 cm a'r ochr gyfagos yn 4 cm. Dewch o hyd i θ i 1 lle degol, mewn graddau."),
    answer: 36.9, tolerance: 0.1, unit: t("°", "°"),
    explanation: t("tan θ = 3 ÷ 4 = 0.75, so θ = tan⁻¹(0.75) = 36.87°, which is 36.9° to 1 decimal place.", "tan θ = 3 ÷ 4 = 0.75, felly θ = tan⁻¹(0.75) = 36.87°, sef 36.9° i 1 lle degol."),
  },

  // ---- Area and circles ----
  {
    id: "mth-25", topicId: T.geometry, kind: "numeric", marks: 2,
    prompt: t("A circle has a diameter of 10 cm. Find its circumference in cm. Use π = 3.14.", "Mae gan gylch ddiamedr o 10 cm. Dewch o hyd i'w gylchedd mewn cm. Defnyddiwch π = 3.14."),
    answer: 31.4, tolerance: 0.1, unit: t("cm", "cm"),
    explanation: t("C = πd = 3.14 × 10 = 31.4.", "C = πd = 3.14 × 10 = 31.4."),
  },
  {
    id: "mth-26", topicId: T.geometry, kind: "numeric", marks: 2,
    prompt: t("A circle has a radius of 6 cm. Find its area in cm², correct to 1 decimal place.", "Mae gan gylch radiws o 6 cm. Dewch o hyd i'w arwynebedd mewn cm², yn gywir i 1 lle degol."),
    answer: 113.1, tolerance: 0.2, unit: t("cm²", "cm²"),
    explanation: t("A = πr² = π × 36 = 113.097…, which is 113.1.", "A = πr² = π × 36 = 113.097…, sef 113.1."),
  },
  {
    id: "mth-27", topicId: T.geometry, kind: "numeric", marks: 2,
    prompt: t("A trapezium has parallel sides of 6 cm and 10 cm and a height of 4 cm. Find its area in cm².", "Mae gan drapesiwm ochrau paralel o 6 cm a 10 cm ac uchder o 4 cm. Dewch o hyd i'w arwynebedd mewn cm²."),
    answer: 32, tolerance: 0, unit: t("cm²", "cm²"),
    explanation: t("Area = ½ × (6 + 10) × 4 = 32.", "Arwynebedd = ½ × (6 + 10) × 4 = 32."),
  },
  {
    id: "mth-28", topicId: T.geometry, kind: "mcq", marks: 2,
    prompt: t("A circle has a diameter of 8 cm. What is its area, in terms of π?", "Mae gan gylch ddiamedr o 8 cm. Beth yw ei arwynebedd, yn nhermau π?"),
    options: opts(["a", "16π cm²", "16π cm²"], ["b", "64π cm²", "64π cm²"], ["c", "8π cm²", "8π cm²"], ["d", "4π cm²", "4π cm²"]),
    answer: "a",
    explanation: t("The radius is 4 cm. Area = π × 4² = 16π. Using 8 as the radius would give 64π.", "Y radiws yw 4 cm. Arwynebedd = π × 4² = 16π. Byddai defnyddio 8 fel y radiws yn rhoi 64π."),
  },

  // ---- Averages ----
  {
    id: "mth-29", topicId: T.stats, kind: "numeric", marks: 2,
    prompt: t("Find the mean of 4, 8, 6, 10 and 12.", "Dewch o hyd i gymedr 4, 8, 6, 10 a 12."),
    answer: 8, tolerance: 0,
    explanation: t("4 + 8 + 6 + 10 + 12 = 40, and 40 ÷ 5 = 8.", "4 + 8 + 6 + 10 + 12 = 40, ac mae 40 ÷ 5 = 8."),
  },
  {
    id: "mth-30", topicId: T.stats, kind: "numeric", marks: 2,
    prompt: t("Find the median of 9, 2, 7, 4, 12 and 5.", "Dewch o hyd i ganolrif 9, 2, 7, 4, 12 a 5."),
    answer: 6, tolerance: 0,
    explanation: t("In order: 2, 4, 5, 7, 9, 12. The middle two are 5 and 7, so the median is 6.", "Mewn trefn: 2, 4, 5, 7, 9, 12. Y ddau ganol yw 5 a 7, felly'r canolrif yw 6."),
  },
  {
    id: "mth-31", topicId: T.stats, kind: "numeric", marks: 1,
    prompt: t("Find the range of 15, 3, 22 and 8.", "Dewch o hyd i amrediad 15, 3, 22 ac 8."),
    answer: 19, tolerance: 0,
    explanation: t("22 − 3 = 19.", "22 − 3 = 19."),
  },
  {
    id: "mth-32", topicId: T.stats, kind: "numeric", marks: 3,
    prompt: t("Scores 1, 2, 3 and 4 have frequencies 3, 4, 2 and 1. Find the mean score.", "Mae gan sgorau 1, 2, 3 a 4 amlderau 3, 4, 2 ac 1. Dewch o hyd i'r sgôr gymedrig."),
    answer: 2.1, tolerance: 0.001,
    explanation: t("1×3 + 2×4 + 3×2 + 4×1 = 3 + 8 + 6 + 4 = 21. Total frequency = 10. 21 ÷ 10 = 2.1.", "1×3 + 2×4 + 3×2 + 4×1 = 3 + 8 + 6 + 4 = 21. Cyfanswm yr amlder = 10. 21 ÷ 10 = 2.1."),
  },

  // ---- Probability ----
  {
    id: "mth-33", topicId: T.stats, kind: "mcq", marks: 1,
    prompt: t("The probability that a bus is late is 0.35. What is the probability that it is not late?", "Tebygolrwydd bod bws yn hwyr yw 0.35. Beth yw'r tebygolrwydd nad yw'n hwyr?"),
    options: opts(["a", "0.65", "0.65"], ["b", "0.35", "0.35"], ["c", "0.7", "0.7"], ["d", "1.35", "1.35"]),
    answer: "a",
    explanation: t("P(not late) = 1 − 0.35 = 0.65.", "P(ddim yn hwyr) = 1 − 0.35 = 0.65."),
  },
  {
    id: "mth-34", topicId: T.stats, kind: "numeric", marks: 2,
    prompt: t("A fair six-sided die is rolled. What is the probability of a prime number? Give a decimal.", "Caiff dis teg chwe ochr ei rolio. Beth yw'r tebygolrwydd o rif cysefin? Rhowch ddegolyn."),
    answer: 0.5, tolerance: 0.001,
    explanation: t("The primes on a die are 2, 3 and 5, so P = 3/6 = 0.5. The number 1 is not prime.", "Y rhifau cysefin ar ddis yw 2, 3 a 5, felly P = 3/6 = 0.5. Dydy'r rhif 1 ddim yn gysefin."),
  },
  {
    id: "mth-35", topicId: T.stats, kind: "numeric", marks: 2,
    prompt: t("The probability of rain on any day is 0.3, and days are independent. What is the probability of rain on both of two days?", "Tebygolrwydd glaw ar unrhyw ddiwrnod yw 0.3, ac mae diwrnodau'n annibynnol. Beth yw'r tebygolrwydd o law ar y ddau o ddau ddiwrnod?"),
    answer: 0.09, tolerance: 0.0005,
    explanation: t("0.3 × 0.3 = 0.09.", "0.3 × 0.3 = 0.09."),
  },
  {
    id: "mth-36", topicId: T.stats, kind: "numeric", marks: 2,
    prompt: t("A fair die is rolled 120 times. How many 4s do you expect?", "Caiff dis teg ei rolio 120 gwaith. Faint o 4au rydych chi'n eu disgwyl?"),
    answer: 20, tolerance: 0,
    explanation: t("P(4) = 1/6. 1/6 × 120 = 20.", "P(4) = 1/6. 1/6 × 120 = 20."),
  },
];
