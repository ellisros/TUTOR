import type { Assessment, Lesson, Question, Topic } from "@/lib/content/types";
import { opts, t } from "../helpers";
import { chemistryMoreLessons, chemistryMoreQuestions, chemistryMoreTopics } from "./more";

// AQA GCSE Chemistry (8462) sections 4.1, 4.2 and 4.4. Practice questions are written for TUTOR,
// not taken from official papers. Welsh text is a draft awaiting teacher review.

const AQA = "aqa-gcse-chemistry";
const base = { subjectId: "chemistry", cyStatus: "draft" as const };

const atoms: Lesson = {
  ...base,
  id: "chem-atoms",
  topicId: "chem-atomic",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: "4.1" }],
  quiz: ["chem-1", "chem-2", "chem-3"],
  title: { en: "Atoms, isotopes and the periodic table", cy: "Atomau, isotopau a'r tabl cyfnodol" },
  summary: {
    en: "Protons, neutrons and electrons, how electrons are arranged, and how the periodic table is organised.",
    cy: "Protonau, niwtronau ac electronau, sut mae electronau wedi'u trefnu, a sut mae'r tabl cyfnodol wedi'i drefnu.",
  },
  body: {
    en: [
      { type: "p", text: "Every atom has a tiny nucleus in the middle, made of protons and neutrons. Electrons move around the nucleus in shells." },
      { type: "list", items: ["Proton: relative charge +1, relative mass 1.", "Neutron: relative charge 0, relative mass 1.", "Electron: relative charge −1, very small mass."] },
      { type: "p", text: "An atom has no overall charge, so it has the same number of electrons as protons." },
      { type: "h", text: "Atomic number and mass number" },
      { type: "list", items: ["The atomic number is the number of protons. It decides which element the atom is.", "The mass number is the number of protons plus neutrons."] },
      { type: "example", title: "Neutrons in sodium-23", steps: ["Sodium has atomic number 11 and mass number 23.", "Neutrons = mass number − atomic number = 23 − 11 = 12."], answer: "12 neutrons" },
      { type: "p", text: "Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons. Carbon-12 and carbon-14 are both carbon, but they have 6 and 8 neutrons." },
      { type: "h", text: "Electron arrangement" },
      { type: "p", text: "Electrons fill the shell closest to the nucleus first. The first shell holds up to 2 electrons, and the next two hold up to 8 each. Chlorine has 17 electrons, so its arrangement is 2, 8, 7." },
      { type: "h", text: "The periodic table" },
      { type: "list", items: ["The elements are arranged in order of atomic number.", "A group is a column. Elements in the same group have the same number of outer electrons, so they react in similar ways. A period is a row.", "Group 1 (alkali metals) are soft and react with water to make hydrogen and an alkaline solution. They get more reactive going down the group.", "Group 7 (halogens) have molecules of two atoms. They get less reactive going down the group.", "Group 0 (noble gases) are unreactive because their outer shells are full."] },
      { type: "callout", tone: "exam", text: "The group number equals the number of electrons in the outer shell. For 2, 8, 2, the outer shell has 2 electrons, so the element is in Group 2." },
      {
        type: "terms",
        items: [
          { id: "atomic-number", term: "Atomic number", def: "The number of protons in an atom." },
          { id: "mass-number", term: "Mass number", def: "The number of protons plus neutrons in an atom." },
          { id: "isotope", term: "Isotope", def: "An atom of the same element with a different number of neutrons." },
          { id: "group", term: "Group", def: "A column of the periodic table. Elements in it have the same number of outer electrons." },
          { id: "noble-gas", term: "Noble gas", def: "An unreactive Group 0 element with a full outer shell." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae gan bob atom gnewyllyn bach yn y canol, wedi'i wneud o brotonau a niwtronau. Mae electronau yn symud o gwmpas y cnewyllyn mewn cragenau." },
      { type: "list", items: ["Proton: gwefr gymharol +1, màs cymharol 1.", "Niwtron: gwefr gymharol 0, màs cymharol 1.", "Electron: gwefr gymharol −1, màs bach iawn."] },
      { type: "p", text: "Does gan atom ddim gwefr gyffredinol, felly mae ganddo'r un nifer o electronau â phrotonau." },
      { type: "h", text: "Rhif atomig a rhif màs" },
      { type: "list", items: ["Y rhif atomig yw nifer y protonau. Mae'n penderfynu pa elfen yw'r atom.", "Y rhif màs yw nifer y protonau ynghyd â'r niwtronau."] },
      { type: "example", title: "Niwtronau mewn sodiwm-23", steps: ["Mae gan sodiwm rif atomig 11 a rhif màs 23.", "Niwtronau = rhif màs − rhif atomig = 23 − 11 = 12."], answer: "12 niwtron" },
      { type: "p", text: "Atomau o'r un elfen yw isotopau, â'r un nifer o brotonau ond gwahanol niferoedd o niwtronau. Mae carbon-12 a charbon-14 ill dau yn garbon, ond mae ganddyn nhw 6 ac 8 niwtron." },
      { type: "h", text: "Trefniant electronau" },
      { type: "p", text: "Mae electronau yn llenwi'r gragen agosaf at y cnewyllyn yn gyntaf. Mae'r gragen gyntaf yn dal hyd at 2 electron, ac mae'r ddwy nesaf yn dal hyd at 8 yr un. Mae gan glorin 17 electron, felly ei drefniant yw 2, 8, 7." },
      { type: "h", text: "Y tabl cyfnodol" },
      { type: "list", items: ["Mae'r elfennau wedi'u trefnu yn nhrefn rhif atomig.", "Colofn yw grŵp. Mae gan elfennau yn yr un grŵp yr un nifer o electronau allanol, felly maen nhw'n adweithio mewn ffyrdd tebyg. Rhes yw cyfnod.", "Mae Grŵp 1 (metelau alcalïaidd) yn feddal ac yn adweithio â dŵr i wneud hydrogen a hydoddiant alcalïaidd. Maen nhw'n mynd yn fwy adweithiol i lawr y grŵp.", "Mae gan Grŵp 7 (halogenau) foleciwlau o ddau atom. Maen nhw'n mynd yn llai adweithiol i lawr y grŵp.", "Mae Grŵp 0 (nwyon nobl) yn anadweithiol oherwydd bod eu cregyn allanol yn llawn."] },
      { type: "callout", tone: "exam", text: "Mae rhif y grŵp yn hafal i nifer yr electronau yn y gragen allanol. Ar gyfer 2, 8, 2, mae gan y gragen allanol 2 electron, felly mae'r elfen yng Ngrŵp 2." },
      {
        type: "terms",
        items: [
          { id: "atomic-number", term: "Rhif atomig", def: "Nifer y protonau mewn atom." },
          { id: "mass-number", term: "Rhif màs", def: "Nifer y protonau ynghyd â'r niwtronau mewn atom." },
          { id: "isotope", term: "Isotop", def: "Atom o'r un elfen â nifer gwahanol o niwtronau." },
          { id: "group", term: "Grŵp", def: "Colofn o'r tabl cyfnodol. Mae gan elfennau ynddi yr un nifer o electronau allanol." },
          { id: "noble-gas", term: "Nwy nobl", def: "Elfen anadweithiol Grŵp 0 â chragen allanol lawn." },
        ],
      },
    ],
  },
};

const bonding: Lesson = {
  ...base,
  id: "chem-bonding",
  topicId: "chem-atomic",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: "4.2" }],
  quiz: ["chem-5", "chem-6", "chem-7"],
  title: { en: "Ionic, covalent and metallic bonding", cy: "Bondio ïonig, cofalent a metelaidd" },
  summary: {
    en: "How atoms join together, and how the type of bonding explains melting points and conductivity.",
    cy: "Sut mae atomau'n uno, a sut mae'r math o fondio yn esbonio pwyntiau toddi a dargludedd.",
  },
  body: {
    en: [
      { type: "h", text: "Ionic bonding" },
      { type: "p", text: "A metal reacts with a non-metal by transferring electrons. The metal atom loses electrons to become a positive ion. The non-metal atom gains them to become a negative ion. The oppositely charged ions attract each other strongly." },
      { type: "list", items: ["Group 1 metals form 1+ ions, and Group 2 metals form 2+ ions.", "Group 6 non-metals form 2− ions, and Group 7 non-metals form 1− ions."] },
      { type: "example", title: "Sodium chloride, NaCl", steps: ["Sodium (2, 8, 1) loses 1 electron to become Na⁺.", "Chlorine (2, 8, 7) gains 1 electron to become Cl⁻."], answer: "Na⁺ and Cl⁻ attract in a giant lattice" },
      { type: "p", text: "Ionic compounds form a giant lattice. They have high melting points because a lot of energy is needed to break the strong attractions. They conduct electricity when molten or dissolved, because the ions are then free to move. They don't conduct as solids." },
      { type: "h", text: "Covalent bonding" },
      { type: "p", text: "Non-metal atoms share pairs of electrons. Simple molecules such as water and carbon dioxide have strong bonds inside each molecule but only weak forces between molecules. So they have low melting and boiling points, and they don't conduct electricity." },
      { type: "p", text: "Giant covalent structures, such as diamond and silicon dioxide, have a huge network of covalent bonds. They have very high melting points." },
      { type: "h", text: "Metallic bonding" },
      { type: "p", text: "Metals have a lattice of positive ions in a sea of delocalised electrons. The electrons are free to move, so metals conduct electricity and heat. The layers of ions can slide over each other, so metals can be bent and shaped." },
      { type: "callout", tone: "exam", text: "When you explain a melting point, say what is being broken. Ionic compounds: strong forces between ions. Simple molecules: weak forces between molecules. The covalent bonds inside the molecule don't break." },
      {
        type: "terms",
        items: [
          { id: "ion", term: "Ion", def: "An atom or group of atoms that has gained or lost electrons, so it has an overall charge." },
          { id: "ionic-bond", term: "Ionic bond", def: "The strong attraction between oppositely charged ions." },
          { id: "covalent-bond", term: "Covalent bond", def: "A shared pair of electrons between two non-metal atoms." },
          { id: "delocalised", term: "Delocalised electrons", def: "Electrons in a metal that are free to move through the whole structure." },
        ],
      },
    ],
    cy: [
      { type: "h", text: "Bondio ïonig" },
      { type: "p", text: "Mae metel yn adweithio â an-fetel drwy drosglwyddo electronau. Mae'r atom metel yn colli electronau i ddod yn ïon positif. Mae'r atom an-fetel yn eu hennill i ddod yn ïon negatif. Mae'r ïonau â gwefrau gwahanol yn denu ei gilydd yn gryf." },
      { type: "list", items: ["Mae metelau Grŵp 1 yn ffurfio ïonau 1+, ac mae metelau Grŵp 2 yn ffurfio ïonau 2+.", "Mae an-fetelau Grŵp 6 yn ffurfio ïonau 2−, ac mae an-fetelau Grŵp 7 yn ffurfio ïonau 1−."] },
      { type: "example", title: "Sodiwm clorid, NaCl", steps: ["Mae sodiwm (2, 8, 1) yn colli 1 electron i ddod yn Na⁺.", "Mae clorin (2, 8, 7) yn ennill 1 electron i ddod yn Cl⁻."], answer: "Mae Na⁺ a Cl⁻ yn denu ei gilydd mewn dellten enfawr" },
      { type: "p", text: "Mae cyfansoddion ïonig yn ffurfio dellten enfawr. Mae ganddyn nhw bwyntiau toddi uchel oherwydd bod angen llawer o egni i dorri'r atyniadau cryf. Maen nhw'n dargludo trydan pan fyddan nhw wedi toddi neu wedi'u hydoddi, oherwydd bod yr ïonau'n rhydd i symud wedyn. Dydyn nhw ddim yn dargludo fel solidau." },
      { type: "h", text: "Bondio cofalent" },
      { type: "p", text: "Mae atomau an-fetel yn rhannu parau o electronau. Mae gan foleciwlau syml fel dŵr a charbon deuocsid fondiau cryf y tu mewn i bob moleciwl ond dim ond grymoedd gwan rhwng moleciwlau. Felly mae ganddyn nhw bwyntiau toddi a berwi isel, a dydyn nhw ddim yn dargludo trydan." },
      { type: "p", text: "Mae gan adeileddau cofalent enfawr, fel diemwnt a silicon deuocsid, rwydwaith anferth o fondiau cofalent. Mae ganddyn nhw bwyntiau toddi uchel iawn." },
      { type: "h", text: "Bondio metelaidd" },
      { type: "p", text: "Mae gan fetelau ddellten o ïonau positif mewn môr o electronau dadleoledig. Mae'r electronau'n rhydd i symud, felly mae metelau'n dargludo trydan a gwres. Gall haenau'r ïonau lithro dros ei gilydd, felly gellir plygu a siapio metelau." },
      { type: "callout", tone: "exam", text: "Pan fyddwch chi'n esbonio pwynt toddi, dywedwch beth sy'n cael ei dorri. Cyfansoddion ïonig: grymoedd cryf rhwng ïonau. Moleciwlau syml: grymoedd gwan rhwng moleciwlau. Dydy'r bondiau cofalent y tu mewn i'r moleciwl ddim yn torri." },
      {
        type: "terms",
        items: [
          { id: "ion", term: "Ïon", def: "Atom neu grŵp o atomau sydd wedi ennill neu golli electronau, felly mae ganddo wefr gyffredinol." },
          { id: "ionic-bond", term: "Bond ïonig", def: "Yr atyniad cryf rhwng ïonau â gwefrau gwahanol." },
          { id: "covalent-bond", term: "Bond cofalent", def: "Pâr o electronau a rennir rhwng dau atom an-fetel." },
          { id: "delocalised", term: "Electronau dadleoledig", def: "Electronau mewn metel sy'n rhydd i symud drwy'r adeiledd cyfan." },
        ],
      },
    ],
  },
};

const acids: Lesson = {
  ...base,
  id: "chem-acids",
  topicId: "chem-reactions",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "4.4" }],
  quiz: ["chem-9", "chem-10", "chem-11"],
  title: { en: "Acids, alkalis and neutralisation", cy: "Asidau, alcalïau a niwtraleiddio" },
  summary: {
    en: "The pH scale, how acids react with alkalis, metals and carbonates, and how to name the salts.",
    cy: "Y raddfa pH, sut mae asidau'n adweithio ag alcalïau, metelau a charbonadau, a sut i enwi'r halwynau.",
  },
  body: {
    en: [
      { type: "p", text: "The pH scale runs from 0 to 14. A solution below 7 is acidic, 7 is neutral, and above 7 is alkaline. Acids make hydrogen ions (H⁺) in water. Alkalis make hydroxide ions (OH⁻)." },
      { type: "h", text: "Three reactions of acids" },
      { type: "list", items: ["Acid + alkali → salt + water (neutralisation).", "Acid + metal → salt + hydrogen.", "Acid + metal carbonate → salt + water + carbon dioxide."] },
      { type: "p", text: "In neutralisation, the hydrogen ions and hydroxide ions join to make water: H⁺ + OH⁻ → H₂O." },
      { type: "h", text: "Naming the salt" },
      { type: "p", text: "The first part of the name comes from the metal. The second part comes from the acid." },
      { type: "list", items: ["Hydrochloric acid makes chlorides.", "Sulfuric acid makes sulfates.", "Nitric acid makes nitrates."] },
      { type: "example", title: "Sulfuric acid + sodium hydroxide", steps: ["The metal part is sodium.", "Sulfuric acid gives a sulfate.", "Water is also made."], answer: "sodium sulfate + water" },
      { type: "h", text: "Balanced equations" },
      { type: "equation", text: "Mg + 2HCl → MgCl₂ + H₂" },
      { type: "p", text: "There must be the same number of each type of atom on both sides. Here there is 1 Mg, 2 H and 2 Cl on each side." },
      { type: "h", text: "Tests for the gases" },
      { type: "list", items: ["Hydrogen: a lit splint makes a squeaky pop.", "Carbon dioxide: bubble it through limewater. The limewater turns cloudy (milky)."] },
      { type: "callout", tone: "warning", text: "Only change the big numbers in front of formulae to balance an equation. Never change the small numbers, because that changes the substance." },
      {
        type: "terms",
        items: [
          { id: "neutralisation", term: "Neutralisation", def: "The reaction of an acid with an alkali to make a salt and water." },
          { id: "salt", term: "Salt", def: "A compound made when an acid reacts with a base, metal or carbonate." },
          { id: "ph", term: "pH", def: "A scale from 0 to 14 showing how acidic or alkaline a solution is." },
          { id: "limewater", term: "Limewater", def: "A solution that turns cloudy when carbon dioxide is bubbled through it." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae'r raddfa pH yn rhedeg o 0 i 14. Mae hydoddiant islaw 7 yn asidig, mae 7 yn niwtral, ac uwchlaw 7 yn alcalïaidd. Mae asidau yn gwneud ïonau hydrogen (H⁺) mewn dŵr. Mae alcalïau yn gwneud ïonau hydrocsid (OH⁻)." },
      { type: "h", text: "Tri adwaith asidau" },
      { type: "list", items: ["Asid + alcali → halen + dŵr (niwtraleiddio).", "Asid + metel → halen + hydrogen.", "Asid + metel carbonad → halen + dŵr + carbon deuocsid."] },
      { type: "p", text: "Wrth niwtraleiddio, mae'r ïonau hydrogen a'r ïonau hydrocsid yn uno i wneud dŵr: H⁺ + OH⁻ → H₂O." },
      { type: "h", text: "Enwi'r halen" },
      { type: "p", text: "Daw rhan gyntaf yr enw o'r metel. Daw'r ail ran o'r asid." },
      { type: "list", items: ["Mae asid hydroclorig yn gwneud cloridau.", "Mae asid sylffwrig yn gwneud sylffadau.", "Mae asid nitrig yn gwneud nitradau."] },
      { type: "example", title: "Asid sylffwrig + sodiwm hydrocsid", steps: ["Y rhan fetel yw sodiwm.", "Mae asid sylffwrig yn rhoi sylffad.", "Mae dŵr yn cael ei wneud hefyd."], answer: "sodiwm sylffad + dŵr" },
      { type: "h", text: "Hafaliadau cytbwys" },
      { type: "equation", text: "Mg + 2HCl → MgCl₂ + H₂" },
      { type: "p", text: "Rhaid bod yr un nifer o bob math o atom ar y ddwy ochr. Yma mae 1 Mg, 2 H a 2 Cl ar bob ochr." },
      { type: "h", text: "Profion ar gyfer y nwyon" },
      { type: "list", items: ["Hydrogen: mae sblint wedi'i danio yn gwneud pop gwichlyd.", "Carbon deuocsid: byrlymwch ef drwy ddŵr calch. Mae'r dŵr calch yn mynd yn gymylog (llaethog)."] },
      { type: "callout", tone: "warning", text: "Dim ond y rhifau mawr o flaen fformiwlâu y dylech eu newid i gydbwyso hafaliad. Peidiwch byth â newid y rhifau bach, oherwydd mae hynny'n newid y sylwedd." },
      {
        type: "terms",
        items: [
          { id: "neutralisation", term: "Niwtraleiddio", def: "Adwaith asid ag alcali i wneud halen a dŵr." },
          { id: "salt", term: "Halen", def: "Cyfansoddyn a wneir pan fydd asid yn adweithio â bas, metel neu garbonad." },
          { id: "ph", term: "pH", def: "Graddfa o 0 i 14 sy'n dangos pa mor asidig neu alcalïaidd yw hydoddiant." },
          { id: "limewater", term: "Dŵr calch", def: "Hydoddiant sy'n mynd yn gymylog pan fydd carbon deuocsid yn cael ei fyrlymu drwyddo." },
        ],
      },
    ],
  },
};

export const chemistryLessons = [atoms, bonding, acids, ...chemistryMoreLessons];

const topic = (id: string, en: string, cy: string, specNote: string, lessons: string[]): Topic => ({ id, subjectId: "chemistry", title: { en, cy }, specNote, lessons, planned: [] });
export const chemistryTopics: Topic[] = [
  topic("chem-atomic", "Atomic structure and bonding", "Adeiledd atomig a bondio", "AQA 4.1, 4.2", ["chem-atoms", "chem-bonding"]),
  topic("chem-reactions", "Chemical changes", "Newidiadau cemegol", "AQA 4.4", ["chem-acids", "chem-reactivity", "chem-electrolysis"]),
  ...chemistryMoreTopics,
];

const chemistryQuestions1: Question[] = [
  {
    id: "chem-1", topicId: "chem-atomic", kind: "numeric", marks: 1,
    prompt: t("Sodium has atomic number 11 and mass number 23. How many neutrons does an atom of sodium have?", "Mae gan sodiwm rif atomig 11 a rhif màs 23. Faint o niwtronau sydd gan atom sodiwm?"),
    answer: 12, tolerance: 0,
    explanation: t("Neutrons = mass number − atomic number = 23 − 11 = 12.", "Niwtronau = rhif màs − rhif atomig = 23 − 11 = 12."),
  },
  {
    id: "chem-2", topicId: "chem-atomic", kind: "mcq", marks: 1,
    prompt: t("Chlorine has atomic number 17. What is its electron arrangement?", "Mae gan glorin rif atomig 17. Beth yw ei drefniant electronau?"),
    options: opts(["a", "2, 8, 7", "2, 8, 7"], ["b", "2, 8, 8", "2, 8, 8"], ["c", "2, 7, 8", "2, 7, 8"], ["d", "2, 8, 6", "2, 8, 6"]),
    answer: "a",
    explanation: t("2 + 8 + 7 = 17. The first shell holds 2 and the second holds 8.", "2 + 8 + 7 = 17. Mae'r gragen gyntaf yn dal 2 a'r ail yn dal 8."),
  },
  {
    id: "chem-3", topicId: "chem-atomic", kind: "mcq", marks: 1,
    prompt: t("An element has the electron arrangement 2, 8, 2. Which group is it in?", "Mae gan elfen y trefniant electronau 2, 8, 2. Ym mha grŵp mae hi?"),
    options: opts(["a", "Group 2", "Grŵp 2"], ["b", "Group 3", "Grŵp 3"], ["c", "Group 12", "Grŵp 12"], ["d", "Group 1", "Grŵp 1"]),
    answer: "a",
    explanation: t("The outer shell has 2 electrons, so it is in Group 2.", "Mae gan y gragen allanol 2 electron, felly mae yng Ngrŵp 2."),
  },
  {
    id: "chem-4", topicId: "chem-atomic", kind: "mcq", marks: 1,
    prompt: t("What are isotopes?", "Beth yw isotopau?"),
    options: opts(
      ["a", "Atoms of the same element with different numbers of neutrons", "Atomau o'r un elfen â gwahanol niferoedd o niwtronau"],
      ["b", "Atoms of different elements with the same mass number", "Atomau o wahanol elfennau â'r un rhif màs"],
      ["c", "Atoms with different numbers of protons", "Atomau â gwahanol niferoedd o brotonau"],
      ["d", "Ions with the same charge", "Ïonau â'r un wefr"],
    ),
    answer: "a",
    explanation: t("Isotopes have the same number of protons but a different number of neutrons.", "Mae gan isotopau yr un nifer o brotonau ond nifer gwahanol o niwtronau."),
  },
  {
    id: "chem-5", topicId: "chem-atomic", kind: "mcq", marks: 1,
    prompt: t("Why can an ionic compound conduct electricity when it is molten?", "Pam gall cyfansoddyn ïonig ddargludo trydan pan fydd wedi toddi?"),
    options: opts(
      ["a", "The ions are free to move", "Mae'r ïonau'n rhydd i symud"],
      ["b", "It contains delocalised electrons", "Mae'n cynnwys electronau dadleoledig"],
      ["c", "It contains small molecules", "Mae'n cynnwys moleciwlau bach"],
      ["d", "Its atoms share electrons", "Mae ei atomau'n rhannu electronau"],
    ),
    answer: "a",
    explanation: t("In a solid, the ions are fixed in the lattice. When molten or dissolved, they can move and carry charge.", "Mewn solid, mae'r ïonau'n sefydlog yn y dellten. Pan fyddan nhw wedi toddi neu wedi'u hydoddi, gallan nhw symud a chario gwefr."),
  },
  {
    id: "chem-6", topicId: "chem-atomic", kind: "match", marks: 4,
    prompt: t("Match each substance to its structure.", "Cysylltwch bob sylwedd â'i adeiledd."),
    pairs: [
      { id: "nacl", left: t("Sodium chloride", "Sodiwm clorid"), right: t("Giant ionic lattice", "Dellten ïonig enfawr") },
      { id: "diamond", left: t("Diamond", "Diemwnt"), right: t("Giant covalent structure", "Adeiledd cofalent enfawr") },
      { id: "copper", left: t("Copper", "Copr"), right: t("Metallic lattice", "Dellten fetelaidd") },
      { id: "water", left: t("Water", "Dŵr"), right: t("Simple molecules", "Moleciwlau syml") },
    ],
    explanation: t("One mark for each correct match.", "Un marc am bob pâr cywir."),
  },
  {
    id: "chem-7", topicId: "chem-atomic", kind: "mcq", marks: 1,
    prompt: t("What is the charge on an ion formed by a Group 2 metal?", "Beth yw gwefr ïon a ffurfir gan fetel Grŵp 2?"),
    options: opts(["a", "2+", "2+"], ["b", "1+", "1+"], ["c", "2−", "2−"], ["d", "0", "0"]),
    answer: "a",
    explanation: t("Group 2 atoms have 2 outer electrons. They lose both to make a 2+ ion.", "Mae gan atomau Grŵp 2 2 electron allanol. Maen nhw'n colli'r ddau i wneud ïon 2+."),
  },
  {
    id: "chem-8", topicId: "chem-atomic", kind: "written", marks: 2,
    prompt: t("Explain why simple molecular substances have low melting points.", "Esboniwch pam mae gan sylweddau moleciwlaidd syml bwyntiau toddi isel."),
    markScheme: {
      en: ["There are only weak forces between the molecules.", "So little energy is needed to overcome them (the covalent bonds inside the molecules don't break)."],
      cy: ["Dim ond grymoedd gwan sydd rhwng y moleciwlau.", "Felly does dim angen llawer o egni i'w goresgyn (dydy'r bondiau cofalent y tu mewn i'r moleciwlau ddim yn torri)."],
    },
    modelAnswer: t("The forces between the molecules are weak, so only a small amount of energy is needed to overcome them. The strong covalent bonds inside each molecule stay intact.", "Mae'r grymoedd rhwng y moleciwlau yn wan, felly dim ond ychydig o egni sydd ei angen i'w goresgyn. Mae'r bondiau cofalent cryf y tu mewn i bob moleciwl yn aros yn gyfan."),
    explanation: t("One mark for each point.", "Un marc am bob pwynt."),
  },
  {
    id: "chem-9", topicId: "chem-reactions", kind: "mcq", marks: 1,
    prompt: t("Which salt forms when sulfuric acid reacts with sodium hydroxide?", "Pa halen sy'n ffurfio pan fydd asid sylffwrig yn adweithio â sodiwm hydrocsid?"),
    options: opts(["a", "Sodium sulfate", "Sodiwm sylffad"], ["b", "Sodium chloride", "Sodiwm clorid"], ["c", "Sodium nitrate", "Sodiwm nitrad"], ["d", "Sulfur hydroxide", "Sylffwr hydrocsid"]),
    answer: "a",
    explanation: t("The metal part comes from the alkali (sodium). The second part comes from the acid (sulfuric gives sulfate).", "Daw'r rhan fetel o'r alcali (sodiwm). Daw'r ail ran o'r asid (mae sylffwrig yn rhoi sylffad)."),
  },
  {
    id: "chem-10", topicId: "chem-reactions", kind: "mcq", marks: 1,
    prompt: t("How do you test for hydrogen gas?", "Sut ydych chi'n profi am nwy hydrogen?"),
    options: opts(
      ["a", "A lit splint makes a squeaky pop", "Mae sblint wedi'i danio yn gwneud pop gwichlyd"],
      ["b", "It turns limewater cloudy", "Mae'n troi dŵr calch yn gymylog"],
      ["c", "It relights a glowing splint", "Mae'n ailgynnau sblint disglair"],
      ["d", "It turns damp litmus paper white", "Mae'n troi papur litmws llaith yn wyn"],
    ),
    answer: "a",
    explanation: t("B is the test for carbon dioxide, C for oxygen and D for chlorine.", "Prawf am garbon deuocsid yw B, am ocsigen yw C ac am glorin yw D."),
  },
  {
    id: "chem-11", topicId: "chem-reactions", kind: "mcq", marks: 1,
    prompt: t("What is the pH of a neutral solution?", "Beth yw pH hydoddiant niwtral?"),
    options: opts(["a", "7", "7"], ["b", "0", "0"], ["c", "14", "14"], ["d", "1", "1"]),
    answer: "a",
    explanation: t("Below 7 is acidic and above 7 is alkaline.", "Mae islaw 7 yn asidig ac uwchlaw 7 yn alcalïaidd."),
  },
  {
    id: "chem-12", topicId: "chem-reactions", kind: "written", marks: 2,
    prompt: t("Write the word equation for magnesium reacting with hydrochloric acid.", "Ysgrifennwch yr hafaliad geiriau ar gyfer magnesiwm yn adweithio ag asid hydroclorig."),
    markScheme: {
      en: ["Reactants: magnesium + hydrochloric acid.", "Products: magnesium chloride + hydrogen."],
      cy: ["Adweithyddion: magnesiwm + asid hydroclorig.", "Cynhyrchion: magnesiwm clorid + hydrogen."],
    },
    modelAnswer: t("magnesium + hydrochloric acid → magnesium chloride + hydrogen", "magnesiwm + asid hydroclorig → magnesiwm clorid + hydrogen"),
    explanation: t("Acid + metal → salt + hydrogen. Hydrochloric acid makes a chloride.", "Asid + metel → halen + hydrogen. Mae asid hydroclorig yn gwneud clorid."),
  },
];

export const chemistryQuestions: Question[] = [...chemistryQuestions1, ...chemistryMoreQuestions];

const ids = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => `chem-${a + i}`);
export const chemistryAssessments: Assessment[] = [
  {
    id: "chem-unit", kind: "unit", subjectId: "chemistry",
    title: { en: "Chemistry unit test", cy: "Prawf uned cemeg" },
    description: { en: "Atoms, bonding, reactions, energy, rates and hydrocarbons. Practice questions, not an official paper.", cy: "Atomau, bondio, adweithiau, egni, cyfraddau a hydrocarbonau. Cwestiynau ymarfer, nid papur swyddogol." },
    questionIds: ids(1, 33), minutes: 60,
  },
];
