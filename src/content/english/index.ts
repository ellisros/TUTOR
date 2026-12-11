import type { Assessment, Lesson, Question, Topic } from "@/lib/content/types";
import { opts, t } from "../helpers";
import { englishMoreLessons, englishMoreQuestions } from "./more";

// AQA GCSE English Language (8700). Practice questions are written for TUTOR, not taken from
// official papers. Welsh text is a draft awaiting teacher review. The Welsh version explains the
// same English Language skills. It is not a Welsh Language course.

const AQA = "aqa-gcse-english-language";
const base = { subjectId: "english-language", cyStatus: "draft" as const };

const language: Lesson = {
  ...base,
  id: "eng-language-analysis",
  topicId: "eng-reading",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "Paper 1 and Paper 2, Reading" }],
  quiz: ["eng-1", "eng-2", "eng-3"],
  title: { en: "Analysing language", cy: "Dadansoddi iaith" },
  summary: {
    en: "How to spot language techniques and write about their effect with a point, evidence and explanation.",
    cy: "Sut i adnabod technegau iaith ac ysgrifennu am eu heffaith gyda phwynt, tystiolaeth ac esboniad.",
  },
  body: {
    en: [
      { type: "p", text: "Language questions reward close attention to a writer's word choices. Spotting a technique earns very little by itself. The marks are for explaining the effect it has on the reader." },
      { type: "h", text: "Common techniques" },
      { type: "list", items: ["Simile: compares one thing to another using 'like' or 'as'.", "Metaphor: says one thing is another.", "Personification: gives human qualities to something that is not human.", "Alliteration: repeats the same sound at the start of nearby words.", "Onomatopoeia: a word that sounds like its meaning, such as 'crash'.", "Semantic field: a group of words connected by theme."] },
      { type: "h", text: "Writing about effect: PEE" },
      { type: "list", ordered: true, items: ["Point: make a clear statement about what the writer is doing.", "Evidence: quote a short, exact phrase from the text.", "Explain: say what the word or technique suggests, and how it makes the reader feel or think."] },
      { type: "example", title: "The sentence 'The wind clawed at the windows.'", steps: ["Point: the writer personifies the wind to make it seem threatening.", "Evidence: 'clawed'.", "Explain: 'clawed' suggests an animal attacking, so the storm seems violent and alive, which makes the reader feel the people inside are in danger."], answer: "A point about personification, a precise quote, and an explanation of the effect" },
      { type: "callout", tone: "tip", text: "Zoom in on one or two words rather than a whole sentence. A verb such as 'clawed' or an adjective such as 'hollow' often gives you more to say than a technique name." },
      { type: "callout", tone: "warning", text: "'The writer uses a metaphor to make it more interesting' earns little credit. Say what idea the metaphor creates, and how the reader reacts." },
      {
        type: "terms",
        items: [
          { id: "simile", term: "Simile", def: "A comparison using 'like' or 'as'." },
          { id: "metaphor", term: "Metaphor", def: "A description that says one thing is another." },
          { id: "personification", term: "Personification", def: "Giving human qualities to something that is not human." },
          { id: "connotation", term: "Connotation", def: "The ideas and feelings a word suggests beyond its basic meaning." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae cwestiynau iaith yn gwobrwyo sylw manwl i ddewisiadau geiriau awdur. Prin yw'r marciau am adnabod techneg yn unig. Mae'r marciau am esbonio'r effaith mae'n ei chael ar y darllenydd." },
      { type: "h", text: "Technegau cyffredin" },
      { type: "list", items: ["Cymhariaeth: cymharu un peth ag un arall gan ddefnyddio 'fel' neu 'megis'.", "Trosiad: dweud mai un peth yw peth arall.", "Personoli: rhoi nodweddion dynol i rywbeth nad yw'n ddynol.", "Cyflythrennu: ailadrodd yr un sŵn ar ddechrau geiriau agos.", "Onomatopoeia: gair sy'n swnio fel ei ystyr, fel 'cras'.", "Maes semantig: grŵp o eiriau sy'n gysylltiedig drwy thema."] },
      { type: "h", text: "Ysgrifennu am effaith: PEE" },
      { type: "list", ordered: true, items: ["Pwynt: gwnewch ddatganiad clir am yr hyn mae'r awdur yn ei wneud.", "Tystiolaeth: dyfynnwch ymadrodd byr, manwl gywir o'r testun.", "Esboniad: dywedwch beth mae'r gair neu'r dechneg yn ei awgrymu, a sut mae'n gwneud i'r darllenydd deimlo neu feddwl."] },
      { type: "example", title: "Y frawddeg 'Crafangodd y gwynt wrth y ffenestri.'", steps: ["Pwynt: mae'r awdur yn personoli'r gwynt i wneud iddo ymddangos yn fygythiol.", "Tystiolaeth: 'crafangodd'.", "Esboniad: mae 'crafangodd' yn awgrymu anifail yn ymosod, felly mae'r storm yn ymddangos yn dreisgar ac yn fyw, sy'n gwneud i'r darllenydd deimlo bod y bobl y tu mewn mewn perygl."], answer: "Pwynt am bersonoli, dyfyniad manwl gywir, ac esboniad o'r effaith" },
      { type: "callout", tone: "tip", text: "Canolbwyntiwch ar un neu ddau air yn hytrach na brawddeg gyfan. Mae berf fel 'crafangodd' neu ansoddair fel 'gwag' yn aml yn rhoi mwy i chi ei ddweud nag enw techneg." },
      { type: "callout", tone: "warning", text: "Ychydig o glod a geir am 'mae'r awdur yn defnyddio trosiad i'w wneud yn fwy diddorol'. Dywedwch pa syniad mae'r trosiad yn ei greu, a sut mae'r darllenydd yn ymateb." },
      {
        type: "terms",
        items: [
          { id: "simile", term: "Cymhariaeth", def: "Cymhariaeth gan ddefnyddio 'fel' neu 'megis'." },
          { id: "metaphor", term: "Trosiad", def: "Disgrifiad sy'n dweud mai un peth yw peth arall." },
          { id: "personification", term: "Personoli", def: "Rhoi nodweddion dynol i rywbeth nad yw'n ddynol." },
          { id: "connotation", term: "Cynodiad", def: "Y syniadau a'r teimladau mae gair yn eu hawgrymu y tu hwnt i'w ystyr sylfaenol." },
        ],
      },
    ],
  },
};

const persuasive: Lesson = {
  ...base,
  id: "eng-persuasive-writing",
  topicId: "eng-writing",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "Paper 2, Writing" }],
  quiz: ["eng-5", "eng-6", "eng-7"],
  title: { en: "Writing to argue and persuade", cy: "Ysgrifennu i ddadlau a pherswadio" },
  summary: {
    en: "How to structure an argument, use rhetorical devices, and match tone to audience.",
    cy: "Sut i strwythuro dadl, defnyddio dyfeisiau rhethregol, a chyfateb tôn i'r gynulleidfa.",
  },
  body: {
    en: [
      { type: "p", text: "In a writing question you are asked to write for a specific audience and form, such as a speech, a letter, an article or a talk. First decide who you are writing to, and write the way they would respond to." },
      { type: "h", text: "Plan before you write" },
      { type: "list", items: ["Choose your view and keep to it.", "Pick three or four points and put the strongest first or last.", "Plan an opening that grabs attention, and an ending that leaves a clear message."] },
      { type: "h", text: "Rhetorical devices: DAFOREST" },
      { type: "list", items: ["Direct address: 'you'.", "Alliteration: repeated sounds for emphasis.", "Facts.", "Opinion.", "Rhetorical question.", "Emotive language.", "Statistics.", "Triple: a list of three."] },
      { type: "p", text: "Use some of these, not all of them. Choose the ones that suit your argument, and stop when they've done their job. A list of devices with nothing connecting them reads as a checklist." },
      { type: "h", text: "Structure and accuracy" },
      { type: "list", items: ["Use paragraphs, one for each main point.", "Link them with connectives such as 'however', 'moreover' and 'as a result'.", "Check spelling, punctuation and sentence variety. Marks for technical accuracy are a large part of the writing mark."] },
      { type: "example", title: "A strong opening for a speech about school start times", steps: ["Address the audience directly.", "Make a surprising claim.", "State your position."], answer: "'Raise your hand if you've ever fallen asleep in a first-period lesson. Almost every one of us has, and the cause is the clock, not laziness.'" },
      { type: "callout", tone: "tip", text: "Aim for a register that fits the audience. A speech to students can be warm and direct. A letter to a council should be more formal." },
      {
        type: "terms",
        items: [
          { id: "audience", term: "Audience", def: "The people the writing is aimed at." },
          { id: "rhetorical-question", term: "Rhetorical question", def: "A question asked for effect, not to get an answer." },
          { id: "emotive", term: "Emotive language", def: "Words chosen to make the reader feel something." },
          { id: "register", term: "Register", def: "How formal or informal the language is." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mewn cwestiwn ysgrifennu, gofynnir i chi ysgrifennu ar gyfer cynulleidfa a ffurf benodol, fel araith, llythyr, erthygl neu sgwrs. Penderfynwch yn gyntaf at bwy rydych chi'n ysgrifennu, ac ysgrifennwch yn y ffordd y byddan nhw'n ymateb iddi." },
      { type: "h", text: "Cynlluniwch cyn ysgrifennu" },
      { type: "list", items: ["Dewiswch eich barn a chadwch ati.", "Dewiswch dri neu bedwar pwynt a rhowch y cryfaf yn gyntaf neu'n olaf.", "Cynlluniwch agoriad sy'n dal sylw, a diweddglo sy'n gadael neges glir."] },
      { type: "h", text: "Dyfeisiau rhethregol: DAFOREST" },
      { type: "list", items: ["Cyfarch uniongyrchol: 'chi'.", "Cyflythrennu: ailadrodd seiniau er pwyslais.", "Ffeithiau.", "Barn.", "Cwestiwn rhethregol.", "Iaith emosiynol.", "Ystadegau.", "Tri: rhestr o dri."] },
      { type: "p", text: "Defnyddiwch rai o'r rhain, nid pob un. Dewiswch y rhai sy'n addas i'ch dadl, a stopiwch pan fyddan nhw wedi gwneud eu gwaith. Mae rhestr o ddyfeisiau heb ddim yn eu cysylltu yn darllen fel rhestr wirio." },
      { type: "h", text: "Strwythur a chywirdeb" },
      { type: "list", items: ["Defnyddiwch baragraffau, un ar gyfer pob prif bwynt.", "Cysylltwch nhw â chysyllteiriau fel 'fodd bynnag', 'ar ben hynny' ac 'o ganlyniad'.", "Gwiriwch sillafu, atalnodi ac amrywiaeth brawddegau. Mae marciau am gywirdeb technegol yn rhan fawr o'r marc ysgrifennu."] },
      { type: "example", title: "Agoriad cryf ar gyfer araith am amseroedd dechrau'r ysgol", steps: ["Cyfarchwch y gynulleidfa'n uniongyrchol.", "Gwnewch honiad syndod.", "Nodwch eich safbwynt."], answer: "'Codwch eich llaw os ydych chi erioed wedi cwympo i gysgu mewn gwers gyntaf. Mae bron pob un ohonom wedi gwneud, a'r cloc sydd ar fai, nid diogi.'" },
      { type: "callout", tone: "tip", text: "Anelwch at gywair sy'n addas i'r gynulleidfa. Gall araith i fyfyrwyr fod yn gynnes ac yn uniongyrchol. Dylai llythyr at gyngor fod yn fwy ffurfiol." },
      {
        type: "terms",
        items: [
          { id: "audience", term: "Cynulleidfa", def: "Y bobl y mae'r ysgrifennu wedi'i anelu atyn nhw." },
          { id: "rhetorical-question", term: "Cwestiwn rhethregol", def: "Cwestiwn a ofynnir er effaith, nid i gael ateb." },
          { id: "emotive", term: "Iaith emosiynol", def: "Geiriau a ddewisir i wneud i'r darllenydd deimlo rhywbeth." },
          { id: "register", term: "Cywair", def: "Pa mor ffurfiol neu anffurfiol yw'r iaith." },
        ],
      },
    ],
  },
};

export const englishLessons = [language, persuasive, ...englishMoreLessons];

const topic = (id: string, en: string, cy: string, specNote: string, lessons: string[]): Topic => ({ id, subjectId: "english-language", title: { en, cy }, specNote, lessons, planned: [] });
export const englishTopics: Topic[] = [
  topic("eng-reading", "Reading and analysis", "Darllen a dadansoddi", "AQA 8700 Reading", ["eng-language-analysis", "eng-inference", "eng-structure", "eng-evaluation", "eng-viewpoints"]),
  topic("eng-writing", "Writing", "Ysgrifennu", "AQA 8700 Writing", ["eng-persuasive-writing", "eng-descriptive", "eng-narrative", "eng-punctuation", "eng-writing-forms"]),
];

const englishQuestions1: Question[] = [
  {
    id: "eng-1", topicId: "eng-reading", kind: "mcq", marks: 1,
    prompt: t("'The wind clawed at the windows.' Which technique is used?", "'Crafangodd y gwynt wrth y ffenestri.' Pa dechneg a ddefnyddir?"),
    options: opts(["a", "Personification", "Personoli"], ["b", "Simile", "Cymhariaeth"], ["c", "Onomatopoeia", "Onomatopoeia"], ["d", "Alliteration", "Cyflythrennu"]),
    answer: "a",
    explanation: t("The wind is given an animal action, which is personification. A simile would use 'like' or 'as'.", "Rhoddir gweithred anifail i'r gwynt, sef personoli. Byddai cymhariaeth yn defnyddio 'fel' neu 'megis'."),
  },
  {
    id: "eng-2", topicId: "eng-reading", kind: "mcq", marks: 1,
    prompt: t("'Her smile was as cold as ice.' What is this?", "'Roedd ei gwên mor oer â rhew.' Beth yw hyn?"),
    options: opts(["a", "A simile", "Cymhariaeth"], ["b", "A metaphor", "Trosiad"], ["c", "Personification", "Personoli"], ["d", "A rhetorical question", "Cwestiwn rhethregol"]),
    answer: "a",
    explanation: t("It compares using 'as... as', so it is a simile.", "Mae'n cymharu gan ddefnyddio 'mor... â', felly cymhariaeth ydyw."),
  },
  {
    id: "eng-3", topicId: "eng-reading", kind: "order", marks: 3,
    prompt: t("Put the parts of a PEE paragraph in order.", "Rhowch rannau paragraff PEE yn eu trefn."),
    items: opts(
      ["p", "Point: a clear statement about the writer's choice", "Pwynt: datganiad clir am ddewis yr awdur"],
      ["e", "Evidence: a short, exact quotation", "Tystiolaeth: dyfyniad byr, manwl gywir"],
      ["x", "Explain: the effect on the reader", "Esboniad: yr effaith ar y darllenydd"],
    ),
    explanation: t("Point, evidence, explain.", "Pwynt, tystiolaeth, esboniad."),
  },
  {
    id: "eng-4", topicId: "eng-reading", kind: "written", marks: 4,
    prompt: t("Write one PEE paragraph about the effect of the word 'clawed' in 'The wind clawed at the windows.'", "Ysgrifennwch un paragraff PEE am effaith y gair 'crafangodd' yn 'Crafangodd y gwynt wrth y ffenestri.'"),
    markScheme: {
      en: ["A clear point about what the writer is doing, such as personifying the wind (1).", "A precise quotation, 'clawed' (1).", "An explanation of what the word suggests, such as an animal attacking (1).", "The effect on the reader, such as feeling the danger the people inside face (1)."],
      cy: ["Pwynt clir am yr hyn mae'r awdur yn ei wneud, fel personoli'r gwynt (1).", "Dyfyniad manwl gywir, 'crafangodd' (1).", "Esboniad o'r hyn mae'r gair yn ei awgrymu, fel anifail yn ymosod (1).", "Yr effaith ar y darllenydd, fel teimlo'r perygl mae'r bobl y tu mewn yn ei wynebu (1)."],
    },
    modelAnswer: t("The writer personifies the wind to make the storm seem threatening. The verb 'clawed' suggests an animal attacking, so the wind seems violent and alive. This makes the reader feel that the people inside the house are in danger.", "Mae'r awdur yn personoli'r gwynt i wneud i'r storm ymddangos yn fygythiol. Mae'r ferf 'crafangodd' yn awgrymu anifail yn ymosod, felly mae'r gwynt yn ymddangos yn dreisgar ac yn fyw. Mae hyn yn gwneud i'r darllenydd deimlo bod y bobl y tu mewn i'r tŷ mewn perygl."),
    explanation: t("One mark for each element.", "Un marc am bob elfen."),
  },
  {
    id: "eng-5", topicId: "eng-writing", kind: "mcq", marks: 1,
    prompt: t("'Isn't it time we all demanded better?' Which device is this?", "'Onid yw'n bryd i ni i gyd fynnu gwell?' Pa ddyfais yw hon?"),
    options: opts(["a", "A rhetorical question", "Cwestiwn rhethregol"], ["b", "A statistic", "Ystadegyn"], ["c", "An anecdote", "Hanesyn"], ["d", "A simile", "Cymhariaeth"]),
    answer: "a",
    explanation: t("It is a question asked for effect, not to get an answer.", "Cwestiwn a ofynnir er effaith, nid i gael ateb."),
  },
  {
    id: "eng-6", topicId: "eng-writing", kind: "mcq", marks: 1,
    prompt: t("Which is the best way to start a persuasive speech to students?", "Pa un yw'r ffordd orau i ddechrau araith berswadiol i fyfyrwyr?"),
    options: opts(
      ["a", "Address them directly and make a surprising claim", "Eu cyfarch yn uniongyrchol a gwneud honiad syndod"],
      ["b", "List every device you plan to use", "Rhestru pob dyfais rydych chi'n bwriadu ei defnyddio"],
      ["c", "Apologise for your lack of experience", "Ymddiheuro am eich diffyg profiad"],
      ["d", "Begin with a long definition", "Dechrau gyda diffiniad hir"],
    ),
    answer: "a",
    explanation: t("An opening that engages the audience sets up the argument.", "Mae agoriad sy'n ennyn y gynulleidfa yn paratoi'r ddadl."),
  },
  {
    id: "eng-7", topicId: "eng-writing", kind: "multi", marks: 3,
    prompt: t("Which three would improve a persuasive article?", "Pa dri fyddai'n gwella erthygl berswadiol?"),
    options: opts(
      ["a", "A clear paragraph for each main point", "Paragraff clir ar gyfer pob prif bwynt"],
      ["b", "Connectives such as 'however' and 'as a result'", "Cysyllteiriau fel 'fodd bynnag' ac 'o ganlyniad'"],
      ["c", "A register that suits the audience", "Cywair sy'n addas i'r gynulleidfa"],
      ["d", "Using every rhetorical device once", "Defnyddio pob dyfais rethregol unwaith"],
      ["e", "Ignoring spelling and punctuation", "Anwybyddu sillafu ac atalnodi"],
    ),
    answers: ["a", "b", "c"],
    explanation: t("Using every device makes the writing read like a checklist, and accuracy earns marks.", "Mae defnyddio pob dyfais yn gwneud i'r ysgrifennu ddarllen fel rhestr wirio, ac mae cywirdeb yn ennill marciau."),
  },
  {
    id: "eng-8", topicId: "eng-writing", kind: "written", marks: 4,
    prompt: t("Write the opening paragraph of a speech arguing that schools should start later in the morning.", "Ysgrifennwch baragraff agoriadol araith yn dadlau y dylai ysgolion ddechrau'n hwyrach yn y bore."),
    markScheme: {
      en: ["Addresses the audience directly (1).", "States a clear position (1).", "Uses at least one rhetorical device with purpose, such as a rhetorical question or statistic (1).", "Accurate spelling and punctuation, with an appropriate register (1)."],
      cy: ["Yn cyfarch y gynulleidfa'n uniongyrchol (1).", "Yn nodi safbwynt clir (1).", "Yn defnyddio o leiaf un ddyfais rethregol yn bwrpasol, fel cwestiwn rhethregol neu ystadegyn (1).", "Sillafu ac atalnodi cywir, gyda chywair priodol (1)."],
    },
    modelAnswer: t("Raise your hand if you've ever fallen asleep in a first lesson. Almost every one of us has, and the cause is the clock, not laziness. Teenagers need more sleep and their body clocks run later, so asking us to learn at 8:30 is asking us to fail. Today I will show you why school should start later.", "Codwch eich llaw os ydych chi erioed wedi cwympo i gysgu mewn gwers gyntaf. Mae bron pob un ohonom wedi gwneud, a'r cloc sydd ar fai, nid diogi. Mae angen mwy o gwsg ar bobl ifanc yn eu harddegau ac mae eu cloc corff yn rhedeg yn hwyrach, felly mae gofyn i ni ddysgu am 8:30 yn gofyn i ni fethu. Heddiw byddaf yn dangos i chi pam y dylai'r ysgol ddechrau'n hwyrach."),
    explanation: t("This is a sample answer. Different openings can earn full marks.", "Ateb enghreifftiol yw hwn. Gall agoriadau gwahanol ennill marciau llawn."),
  },
];

export const englishQuestions: Question[] = [...englishQuestions1, ...englishMoreQuestions];

const ids = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => `eng-${a + i}`);
export const englishAssessments: Assessment[] = [
  {
    id: "eng-unit", kind: "unit", subjectId: "english-language",
    title: { en: "English Language unit test", cy: "Prawf uned Iaith Saesneg" },
    description: { en: "Reading, analysis, comparison and writing skills. Practice questions, not an official paper.", cy: "Sgiliau darllen, dadansoddi, cymharu ac ysgrifennu. Cwestiynau ymarfer, nid papur swyddogol." },
    questionIds: ids(1, 32), minutes: 60,
  },
];
