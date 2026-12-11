import type { Assessment, Lesson, Question, Topic } from "@/lib/content/types";
import { opts, t } from "../helpers";
import { computerScienceMoreLessons, computerScienceMoreQuestions, computerScienceMoreTopics } from "./more";

// AQA GCSE Computer Science (8525) sections 3.1, 3.3 and 3.4. Practice questions are written for
// TUTOR, not taken from official papers. Welsh text is a draft awaiting teacher review.

const AQA = "aqa-gcse-computer-science";
const base = { subjectId: "computer-science", cyStatus: "draft" as const };

const binary: Lesson = {
  ...base,
  id: "cs-binary",
  topicId: "cs-data",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: "3.3" }],
  quiz: ["cs-1", "cs-2", "cs-3"],
  title: { en: "Binary, hexadecimal and text", cy: "Deuaidd, hecsadegol a thestun" },
  summary: {
    en: "How computers store numbers and characters using binary, and how hexadecimal makes binary easier to read.",
    cy: "Sut mae cyfrifiaduron yn storio rhifau a nodau gan ddefnyddio deuaidd, a sut mae hecsadegol yn gwneud deuaidd yn haws i'w ddarllen.",
  },
  body: {
    en: [
      { type: "p", text: "Computers use binary, which has only two digits: 0 and 1. A single binary digit is a bit. 8 bits make a byte. Each place in a binary number is worth double the place to its right." },
      { type: "equation", text: "128   64   32   16   8   4   2   1" },
      { type: "example", title: "Binary to denary: 10110", steps: ["Place values from the right: 1, 2, 4, 8, 16.", "10110 has 1s in the 16, 4 and 2 places.", "16 + 4 + 2 = 22."], answer: "22" },
      { type: "example", title: "Denary to binary: 45", steps: ["45 − 32 = 13, so there is a 32.", "13 − 8 = 5, so there is an 8.", "5 − 4 = 1, so there is a 4 and a 1.", "In 8 bits: 0 0 1 0 1 1 0 1."], answer: "00101101" },
      { type: "h", text: "Binary addition" },
      { type: "p", text: "Add column by column from the right. 1 + 1 = 10 in binary, so write 0 and carry 1." },
      { type: "example", title: "0110 + 0011", steps: ["Right column: 0 + 1 = 1.", "Next: 1 + 1 = 10, write 0 and carry 1.", "Next: 1 + 0 + the carried 1 = 10, write 0 and carry 1.", "Left: 0 + 0 + the carried 1 = 1."], answer: "1001 (6 + 3 = 9)" },
      { type: "h", text: "Hexadecimal" },
      { type: "p", text: "Hexadecimal is base 16. It uses 0 to 9 and then A to F for 10 to 15. One hex digit stands for 4 bits, so it is much shorter to write than binary." },
      { type: "example", title: "Denary 255 in hex", steps: ["255 in binary is 1111 1111.", "1111 is 15, which is F, so the two groups give FF."], answer: "FF" },
      { type: "h", text: "Characters" },
      { type: "p", text: "Computers store text using a character set. In ASCII, each character has a number. For example, A is 65, B is 66 and C is 67, so D is 68. Lower-case a is 97." },
      { type: "callout", tone: "exam", text: "In a conversion, write down the place values 128 64 32 16 8 4 2 1 first, then fill them in. This keeps you from losing track." },
      {
        type: "terms",
        items: [
          { id: "bit", term: "Bit", def: "A single binary digit, 0 or 1." },
          { id: "byte", term: "Byte", def: "A group of 8 bits." },
          { id: "hex", term: "Hexadecimal", def: "A number system in base 16 that uses 0 to 9 and A to F." },
          { id: "ascii", term: "ASCII", def: "A character set that gives each character a number." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae cyfrifiaduron yn defnyddio deuaidd, sydd â dau ddigid yn unig: 0 ac 1. Did yw un digid deuaidd. Mae 8 did yn gwneud beit. Mae pob lle mewn rhif deuaidd yn werth dwywaith y lle i'w dde." },
      { type: "equation", text: "128   64   32   16   8   4   2   1" },
      { type: "example", title: "Deuaidd i ddegol: 10110", steps: ["Gwerthoedd lle o'r dde: 1, 2, 4, 8, 16.", "Mae 1au gan 10110 yn y llefydd 16, 4 a 2.", "16 + 4 + 2 = 22."], answer: "22" },
      { type: "example", title: "Degol i ddeuaidd: 45", steps: ["45 − 32 = 13, felly mae 32.", "13 − 8 = 5, felly mae 8.", "5 − 4 = 1, felly mae 4 ac 1.", "Mewn 8 did: 0 0 1 0 1 1 0 1."], answer: "00101101" },
      { type: "h", text: "Adio deuaidd" },
      { type: "p", text: "Adiwch golofn wrth golofn o'r dde. Mae 1 + 1 = 10 mewn deuaidd, felly ysgrifennwch 0 a chario 1." },
      { type: "example", title: "0110 + 0011", steps: ["Colofn dde: 0 + 1 = 1.", "Nesaf: 1 + 1 = 10, ysgrifennwch 0 a chario 1.", "Nesaf: 1 + 0 + yr 1 a gariwyd = 10, ysgrifennwch 0 a chario 1.", "Chwith: 0 + 0 + yr 1 a gariwyd = 1."], answer: "1001 (6 + 3 = 9)" },
      { type: "h", text: "Hecsadegol" },
      { type: "p", text: "Mae hecsadegol yn sail 16. Mae'n defnyddio 0 i 9 ac yna A i F ar gyfer 10 i 15. Mae un digid hecs yn cynrychioli 4 did, felly mae'n llawer byrrach i'w ysgrifennu na deuaidd." },
      { type: "example", title: "Degol 255 mewn hecs", steps: ["Mae 255 mewn deuaidd yn 1111 1111.", "Mae 1111 yn 15, sef F, felly mae'r ddau grŵp yn rhoi FF."], answer: "FF" },
      { type: "h", text: "Nodau" },
      { type: "p", text: "Mae cyfrifiaduron yn storio testun gan ddefnyddio set nodau. Yn ASCII, mae gan bob nod rif. Er enghraifft, A yw 65, B yw 66 ac C yw 67, felly D yw 68. Llythyren fach a yw 97." },
      { type: "callout", tone: "exam", text: "Mewn trosiad, ysgrifennwch y gwerthoedd lle 128 64 32 16 8 4 2 1 yn gyntaf, yna llenwch nhw. Mae hyn yn eich atal rhag colli trywydd." },
      {
        type: "terms",
        items: [
          { id: "bit", term: "Did", def: "Un digid deuaidd, 0 neu 1." },
          { id: "byte", term: "Beit", def: "Grŵp o 8 did." },
          { id: "hex", term: "Hecsadegol", def: "System rifau yn sail 16 sy'n defnyddio 0 i 9 ac A i F." },
          { id: "ascii", term: "ASCII", def: "Set nodau sy'n rhoi rhif i bob nod." },
        ],
      },
    ],
  },
};

const algorithms: Lesson = {
  ...base,
  id: "cs-algorithms",
  topicId: "cs-algorithms",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: "3.1" }],
  quiz: ["cs-5", "cs-6", "cs-7"],
  title: { en: "Searching and sorting algorithms", cy: "Algorithmau chwilio a threfnu" },
  summary: {
    en: "Linear search, binary search and bubble sort, and when each works.",
    cy: "Chwilio llinol, chwilio deuaidd a threfnu swigen, a phryd mae pob un yn gweithio.",
  },
  body: {
    en: [
      { type: "p", text: "An algorithm is a step-by-step set of instructions that solves a problem. Searching algorithms find an item in a list. Sorting algorithms put a list in order." },
      { type: "h", text: "Linear search" },
      { type: "p", text: "Check each item in turn from the start until you find the one you want, or reach the end. It works on any list, sorted or not, but it can be slow for a long list." },
      { type: "h", text: "Binary search" },
      { type: "p", text: "Binary search only works on a sorted list. It is much faster, because each step throws away half of the remaining items." },
      { type: "list", ordered: true, items: ["Look at the middle item.", "If it is the item you want, stop.", "If the item you want is smaller, search the left half. If it is larger, search the right half.", "Repeat with the half you kept until you find the item or run out of items."] },
      { type: "example", title: "Find 23 in 3, 8, 15, 23, 42, 57, 61", steps: ["The middle item of the 7 is 23.", "It matches, so you are done after 1 check."], answer: "Found at the first check" },
      { type: "p", text: "A sorted list of 7 items needs at most 3 checks. Each check halves the list: 7, then 3, then 1." },
      { type: "h", text: "Bubble sort" },
      { type: "p", text: "Compare each pair of neighbouring items from the start of the list. If they are in the wrong order, swap them. One pass takes the largest item to the end. Keep making passes until a whole pass makes no swaps." },
      { type: "example", title: "First pass over 5, 2, 4, 1", steps: ["Compare 5 and 2: swap, giving 2, 5, 4, 1.", "Compare 5 and 4: swap, giving 2, 4, 5, 1.", "Compare 5 and 1: swap, giving 2, 4, 1, 5."], answer: "2, 4, 1, 5 (the 5 has bubbled to the end)" },
      { type: "callout", tone: "exam", text: "Binary search needs the data in order. If an exam question gives an unsorted list, binary search is not suitable until it has been sorted." },
      {
        type: "terms",
        items: [
          { id: "algorithm", term: "Algorithm", def: "A step-by-step set of instructions that solves a problem." },
          { id: "linear-search", term: "Linear search", def: "Checking each item in turn until the target is found." },
          { id: "binary-search", term: "Binary search", def: "Repeatedly halving a sorted list to find an item." },
          { id: "bubble-sort", term: "Bubble sort", def: "Sorting by repeatedly comparing neighbouring items and swapping them if they are out of order." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Set gam wrth gam o gyfarwyddiadau sy'n datrys problem yw algorithm. Mae algorithmau chwilio yn dod o hyd i eitem mewn rhestr. Mae algorithmau trefnu yn rhoi rhestr mewn trefn." },
      { type: "h", text: "Chwilio llinol" },
      { type: "p", text: "Gwiriwch bob eitem yn ei thro o'r dechrau nes dod o hyd i'r un rydych chi ei heisiau, neu gyrraedd y diwedd. Mae'n gweithio ar unrhyw restr, wedi'i threfnu neu beidio, ond gall fod yn araf ar gyfer rhestr hir." },
      { type: "h", text: "Chwilio deuaidd" },
      { type: "p", text: "Dim ond ar restr wedi'i threfnu y mae chwilio deuaidd yn gweithio. Mae'n llawer cyflymach, oherwydd bod pob cam yn taflu hanner yr eitemau sy'n weddill i ffwrdd." },
      { type: "list", ordered: true, items: ["Edrychwch ar yr eitem ganol.", "Os mai hi yw'r eitem rydych chi ei heisiau, stopiwch.", "Os yw'r eitem rydych chi ei heisiau yn llai, chwiliwch yr hanner chwith. Os yw'n fwy, chwiliwch yr hanner dde.", "Ailadroddwch gyda'r hanner a gadwyd gennych nes dod o hyd i'r eitem neu ddefnyddio'r eitemau i gyd."] },
      { type: "example", title: "Dewch o hyd i 23 yn 3, 8, 15, 23, 42, 57, 61", steps: ["Eitem ganol y 7 yw 23.", "Mae'n cyfateb, felly rydych chi wedi gorffen ar ôl 1 gwiriad."], answer: "Wedi'i ganfod yn y gwiriad cyntaf" },
      { type: "p", text: "Mae rhestr wedi'i threfnu o 7 eitem angen 3 gwiriad ar y mwyaf. Mae pob gwiriad yn haneru'r rhestr: 7, yna 3, yna 1." },
      { type: "h", text: "Trefnu swigen" },
      { type: "p", text: "Cymharwch bob pâr o eitemau cyfagos o ddechrau'r rhestr. Os ydyn nhw yn y drefn anghywir, cyfnewidiwch nhw. Mae un tocyn yn mynd â'r eitem fwyaf i'r diwedd. Daliwch ati i wneud tocynnau nes bod tocyn cyfan yn gwneud dim cyfnewidiadau." },
      { type: "example", title: "Tocyn cyntaf dros 5, 2, 4, 1", steps: ["Cymharwch 5 a 2: cyfnewidiwch, gan roi 2, 5, 4, 1.", "Cymharwch 5 a 4: cyfnewidiwch, gan roi 2, 4, 5, 1.", "Cymharwch 5 ac 1: cyfnewidiwch, gan roi 2, 4, 1, 5."], answer: "2, 4, 1, 5 (mae'r 5 wedi bwrw i'r diwedd)" },
      { type: "callout", tone: "exam", text: "Mae angen y data mewn trefn ar gyfer chwilio deuaidd. Os bydd cwestiwn arholiad yn rhoi rhestr heb ei threfnu, dydy chwilio deuaidd ddim yn addas nes ei bod wedi'i threfnu." },
      {
        type: "terms",
        items: [
          { id: "algorithm", term: "Algorithm", def: "Set gam wrth gam o gyfarwyddiadau sy'n datrys problem." },
          { id: "linear-search", term: "Chwilio llinol", def: "Gwirio pob eitem yn ei thro nes dod o hyd i'r targed." },
          { id: "binary-search", term: "Chwilio deuaidd", def: "Haneru rhestr wedi'i threfnu dro ar ôl tro i ddod o hyd i eitem." },
          { id: "bubble-sort", term: "Trefnu swigen", def: "Trefnu drwy gymharu eitemau cyfagos dro ar ôl tro a'u cyfnewid os ydyn nhw allan o drefn." },
        ],
      },
    ],
  },
};

const logic: Lesson = {
  ...base,
  id: "cs-logic",
  topicId: "cs-logic",
  minutes: 8,
  specRefs: [{ qualificationId: AQA, ref: "3.4" }],
  quiz: ["cs-9", "cs-10", "cs-11"],
  title: { en: "Boolean logic and truth tables", cy: "Rhesymeg Boole a thablau gwirionedd" },
  summary: {
    en: "AND, OR and NOT, and how to work out the output of a logic expression.",
    cy: "AND, OR a NOT, a sut i weithio allan allbwn mynegiad rhesymeg.",
  },
  body: {
    en: [
      { type: "p", text: "Boolean logic works with values that are either true (1) or false (0). Three basic gates combine them." },
      { type: "list", items: ["NOT: reverses the input. NOT 1 is 0, and NOT 0 is 1.", "AND: the output is 1 only if both inputs are 1.", "OR: the output is 1 if at least one input is 1."] },
      { type: "h", text: "Truth tables" },
      { type: "p", text: "A truth table lists the output for every possible combination of inputs. With two inputs there are four rows." },
      { type: "list", items: ["A = 0, B = 0: AND gives 0, OR gives 0.", "A = 0, B = 1: AND gives 0, OR gives 1.", "A = 1, B = 0: AND gives 0, OR gives 1.", "A = 1, B = 1: AND gives 1, OR gives 1."] },
      { type: "h", text: "Combining gates" },
      { type: "p", text: "Work out brackets first, then NOT, then AND, then OR." },
      { type: "example", title: "Q = A AND (NOT B), with A = 1 and B = 0", steps: ["NOT B = NOT 0 = 1.", "A AND 1 = 1 AND 1 = 1."], answer: "Q = 1" },
      { type: "callout", tone: "tip", text: "Make a table with a column for each stage, such as NOT B, then the whole expression. Filling it in step by step avoids mistakes." },
      {
        type: "terms",
        items: [
          { id: "boolean", term: "Boolean", def: "A value that is either true (1) or false (0)." },
          { id: "and-gate", term: "AND", def: "Outputs 1 only if both inputs are 1." },
          { id: "or-gate", term: "OR", def: "Outputs 1 if at least one input is 1." },
          { id: "not-gate", term: "NOT", def: "Reverses the input." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae rhesymeg Boole yn gweithio gyda gwerthoedd sydd naill ai'n wir (1) neu'n ffug (0). Mae tair giât sylfaenol yn eu cyfuno." },
      { type: "list", items: ["NOT: yn gwrthdroi'r mewnbwn. Mae NOT 1 yn 0, ac mae NOT 0 yn 1.", "AND: dim ond os yw'r ddau fewnbwn yn 1 y mae'r allbwn yn 1.", "OR: mae'r allbwn yn 1 os yw o leiaf un mewnbwn yn 1."] },
      { type: "h", text: "Tablau gwirionedd" },
      { type: "p", text: "Mae tabl gwirionedd yn rhestru'r allbwn ar gyfer pob cyfuniad posibl o fewnbynnau. Gyda dau fewnbwn mae pedair rhes." },
      { type: "list", items: ["A = 0, B = 0: mae AND yn rhoi 0, mae OR yn rhoi 0.", "A = 0, B = 1: mae AND yn rhoi 0, mae OR yn rhoi 1.", "A = 1, B = 0: mae AND yn rhoi 0, mae OR yn rhoi 1.", "A = 1, B = 1: mae AND yn rhoi 1, mae OR yn rhoi 1."] },
      { type: "h", text: "Cyfuno giatiau" },
      { type: "p", text: "Gweithiwch allan y cromfachau yn gyntaf, yna NOT, yna AND, yna OR." },
      { type: "example", title: "Q = A AND (NOT B), gydag A = 1 a B = 0", steps: ["NOT B = NOT 0 = 1.", "A AND 1 = 1 AND 1 = 1."], answer: "Q = 1" },
      { type: "callout", tone: "tip", text: "Gwnewch dabl â cholofn ar gyfer pob cam, fel NOT B, yna'r mynegiad cyfan. Mae ei lenwi gam wrth gam yn osgoi camgymeriadau." },
      {
        type: "terms",
        items: [
          { id: "boolean", term: "Boole", def: "Gwerth sydd naill ai'n wir (1) neu'n ffug (0)." },
          { id: "and-gate", term: "AND", def: "Yn allbynnu 1 dim ond os yw'r ddau fewnbwn yn 1." },
          { id: "or-gate", term: "OR", def: "Yn allbynnu 1 os yw o leiaf un mewnbwn yn 1." },
          { id: "not-gate", term: "NOT", def: "Yn gwrthdroi'r mewnbwn." },
        ],
      },
    ],
  },
};

export const computerScienceLessons = [binary, algorithms, logic, ...computerScienceMoreLessons];

const topic = (id: string, en: string, cy: string, specNote: string, lessons: string[]): Topic => ({ id, subjectId: "computer-science", title: { en, cy }, specNote, lessons, planned: [] });
export const computerScienceTopics: Topic[] = [
  topic("cs-algorithms", "Algorithms", "Algorithmau", "AQA 3.1", ["cs-algorithms", "cs-computational-thinking"]),
  topic("cs-data", "Data representation", "Cynrychioli data", "AQA 3.3", ["cs-binary"]),
  topic("cs-logic", "Boolean logic", "Rhesymeg Boole", "AQA 3.4", ["cs-logic"]),
  ...computerScienceMoreTopics,
];

const computerScienceQuestions1: Question[] = [
  {
    id: "cs-1", topicId: "cs-data", kind: "mcq", marks: 1,
    prompt: t("What is the binary number 10110 in denary?", "Beth yw'r rhif deuaidd 10110 mewn degol?"),
    options: opts(["a", "22", "22"], ["b", "26", "26"], ["c", "11", "11"], ["d", "20", "20"]),
    answer: "a",
    explanation: t("16 + 4 + 2 = 22.", "16 + 4 + 2 = 22."),
  },
  {
    id: "cs-2", topicId: "cs-data", kind: "mcq", marks: 1,
    prompt: t("What is the denary number 255 in hexadecimal?", "Beth yw'r rhif degol 255 mewn hecsadegol?"),
    options: opts(["a", "FF", "FF"], ["b", "F0", "F0"], ["c", "FE", "FE"], ["d", "1F", "1F"]),
    answer: "a",
    explanation: t("255 is 1111 1111 in binary. Each group of 1111 is F, so the answer is FF.", "Mae 255 yn 1111 1111 mewn deuaidd. Mae pob grŵp o 1111 yn F, felly'r ateb yw FF."),
  },
  {
    id: "cs-3", topicId: "cs-data", kind: "numeric", marks: 2,
    prompt: t("What is the 8-bit binary number 00101101 in denary?", "Beth yw'r rhif deuaidd 8 did 00101101 mewn degol?"),
    answer: 45, tolerance: 0,
    explanation: t("32 + 8 + 4 + 1 = 45.", "32 + 8 + 4 + 1 = 45."),
  },
  {
    id: "cs-4", topicId: "cs-data", kind: "numeric", marks: 1,
    prompt: t("In ASCII, A is 65. What is the ASCII code for D?", "Mewn ASCII, A yw 65. Beth yw'r cod ASCII ar gyfer D?"),
    answer: 68, tolerance: 0,
    explanation: t("The letters follow in order: A 65, B 66, C 67, D 68.", "Mae'r llythrennau'n dilyn mewn trefn: A 65, B 66, C 67, D 68."),
  },
  {
    id: "cs-5", topicId: "cs-algorithms", kind: "mcq", marks: 1,
    prompt: t("What must be true of a list before you can use binary search on it?", "Beth sy'n rhaid bod yn wir am restr cyn y gallwch ddefnyddio chwilio deuaidd arni?"),
    options: opts(
      ["a", "It must be sorted", "Rhaid iddi fod wedi'i threfnu"],
      ["b", "It must contain numbers only", "Rhaid iddi gynnwys rhifau yn unig"],
      ["c", "It must have an even number of items", "Rhaid iddi fod â nifer eilrif o eitemau"],
      ["d", "It must contain no repeated values", "Rhaid iddi beidio â chynnwys gwerthoedd wedi'u hailadrodd"],
    ),
    answer: "a",
    explanation: t("Binary search throws away half the list by comparing with the middle item, which only works if the list is in order.", "Mae chwilio deuaidd yn taflu hanner y rhestr drwy gymharu â'r eitem ganol, sy'n gweithio dim ond os yw'r rhestr mewn trefn."),
  },
  {
    id: "cs-6", topicId: "cs-algorithms", kind: "order", marks: 3,
    prompt: t("Put the steps of a binary search in order.", "Rhowch gamau chwilio deuaidd yn eu trefn."),
    items: opts(
      ["mid", "Look at the middle item", "Edrych ar yr eitem ganol"],
      ["cmp", "Compare it with the item you want", "Ei chymharu â'r eitem rydych chi ei heisiau"],
      ["half", "Discard the half that cannot contain the item", "Taflu'r hanner na all gynnwys yr eitem"],
      ["rep", "Repeat with the remaining half", "Ailadrodd gyda'r hanner sy'n weddill"],
    ),
    explanation: t("Check the middle, compare, throw away half, then repeat.", "Gwiriwch y canol, cymharwch, taflwch hanner, yna ailadroddwch."),
  },
  {
    id: "cs-7", topicId: "cs-algorithms", kind: "mcq", marks: 2,
    prompt: t("A bubble sort makes one pass over 5, 2, 4, 1. What does the list look like after the first pass?", "Mae trefnu swigen yn gwneud un tocyn dros 5, 2, 4, 1. Sut mae'r rhestr yn edrych ar ôl y tocyn cyntaf?"),
    options: opts(["a", "2, 4, 1, 5", "2, 4, 1, 5"], ["b", "1, 2, 4, 5", "1, 2, 4, 5"], ["c", "2, 5, 4, 1", "2, 5, 4, 1"], ["d", "5, 4, 2, 1", "5, 4, 2, 1"]),
    answer: "a",
    explanation: t("The 5 is swapped with each neighbour in turn and ends up at the end. One pass doesn't fully sort the list.", "Caiff y 5 ei gyfnewid â phob cymydog yn ei dro ac mae'n gorffen ar y diwedd. Dydy un tocyn ddim yn trefnu'r rhestr yn llawn."),
  },
  {
    id: "cs-8", topicId: "cs-algorithms", kind: "numeric", marks: 2,
    prompt: t("A sorted list has 7 items. What is the maximum number of checks a binary search needs?", "Mae gan restr wedi'i threfnu 7 eitem. Beth yw'r nifer mwyaf o wiriadau sydd eu hangen ar chwilio deuaidd?"),
    answer: 3, tolerance: 0,
    explanation: t("Each check halves the list: 7, then 3, then 1. That is 3 checks.", "Mae pob gwiriad yn haneru'r rhestr: 7, yna 3, yna 1. Mae hynny'n 3 gwiriad."),
  },
  {
    id: "cs-9", topicId: "cs-logic", kind: "mcq", marks: 1,
    prompt: t("What is the output of A AND B when A = 1 and B = 0?", "Beth yw allbwn A AND B pan fo A = 1 a B = 0?"),
    options: opts(["a", "0", "0"], ["b", "1", "1"], ["c", "10", "10"], ["d", "It can't be worked out", "Ni ellir ei gyfrifo"]),
    answer: "a",
    explanation: t("AND outputs 1 only when both inputs are 1.", "Mae AND yn allbynnu 1 dim ond pan fo'r ddau fewnbwn yn 1."),
  },
  {
    id: "cs-10", topicId: "cs-logic", kind: "mcq", marks: 1,
    prompt: t("What is the value of NOT (1 OR 0)?", "Beth yw gwerth NOT (1 OR 0)?"),
    options: opts(["a", "0", "0"], ["b", "1", "1"], ["c", "10", "10"], ["d", "NOT", "NOT"]),
    answer: "a",
    explanation: t("1 OR 0 = 1, and NOT 1 = 0.", "Mae 1 OR 0 = 1, ac mae NOT 1 = 0."),
  },
  {
    id: "cs-11", topicId: "cs-logic", kind: "mcq", marks: 2,
    prompt: t("What is Q = A AND (NOT B) when A = 1 and B = 0?", "Beth yw Q = A AND (NOT B) pan fo A = 1 a B = 0?"),
    options: opts(["a", "1", "1"], ["b", "0", "0"], ["c", "10", "10"], ["d", "Undefined", "Heb ei ddiffinio"]),
    answer: "a",
    explanation: t("NOT 0 = 1, then 1 AND 1 = 1.", "NOT 0 = 1, yna 1 AND 1 = 1."),
  },
  {
    id: "cs-12", topicId: "cs-logic", kind: "written", marks: 2,
    prompt: t("Describe when an OR gate with two inputs gives an output of 1.", "Disgrifiwch pryd mae giât OR â dau fewnbwn yn rhoi allbwn o 1."),
    markScheme: {
      en: ["The output is 1 when at least one input is 1.", "It gives 0 only when both inputs are 0."],
      cy: ["Mae'r allbwn yn 1 pan fo o leiaf un mewnbwn yn 1.", "Mae'n rhoi 0 dim ond pan fo'r ddau fewnbwn yn 0."],
    },
    modelAnswer: t("An OR gate outputs 1 when at least one of its inputs is 1. It only outputs 0 when both inputs are 0.", "Mae giât OR yn allbynnu 1 pan fo o leiaf un o'i mewnbynnau yn 1. Mae'n allbynnu 0 dim ond pan fo'r ddau fewnbwn yn 0."),
    explanation: t("One mark for each point.", "Un marc am bob pwynt."),
  },
];

export const computerScienceQuestions: Question[] = [...computerScienceQuestions1, ...computerScienceMoreQuestions];

const ids = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => `cs-${a + i}`);
export const computerScienceAssessments: Assessment[] = [
  {
    id: "cs-unit", kind: "unit", subjectId: "computer-science",
    title: { en: "Computer Science unit test", cy: "Prawf cychwynnol cyfrifiadureg" },
    description: { en: "Data, algorithms, programming, systems, networks, security and impacts. Practice questions, not an official paper.", cy: "Data, algorithmau, rhaglennu, systemau, rhwydweithiau, diogelwch ac effeithiau. Cwestiynau ymarfer, nid papur swyddogol." },
    questionIds: ids(1, 33), minutes: 60,
  },
];
