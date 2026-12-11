import type { Lesson, Question } from "@/lib/content/types";
import { opts, t } from "../helpers";

// More AQA GCSE English Language (8700). Practice questions are written for TUTOR, not taken
// from official papers. Welsh text is a draft awaiting teacher review. The Welsh version
// explains the same English Language skills. It is not a Welsh Language course.

const AQA = "aqa-gcse-english-language";
const base = { subjectId: "english-language", cyStatus: "draft" as const };

const inference: Lesson = {
  ...base,
  id: "eng-inference",
  topicId: "eng-reading",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "Paper 1 and Paper 2, Reading (AO1)" }],
  quiz: ["eng-9", "eng-10", "eng-11"],
  title: { en: "Retrieving information and making inferences", cy: "Adfer gwybodaeth a gwneud casgliadau" },
  summary: {
    en: "How to pull out facts from a text, and how to read between the lines.",
    cy: "Sut i dynnu ffeithiau o destun, a sut i ddarllen rhwng y llinellau.",
  },
  body: {
    en: [
      { type: "p", text: "The first reading question on each paper tests whether you can find and understand information. Some answers are stated directly. Others you have to work out from clues." },
      { type: "h", text: "Explicit information" },
      { type: "p", text: "Explicit information is stated outright in the text. To retrieve it, find the right part of the text, then copy or put into your own words only what the question asks for. Check the line numbers in the question, and the number of things it asks you to find." },
      { type: "h", text: "Implicit information" },
      { type: "p", text: "Implicit information is hinted at but not stated. You make an inference by combining clues from the text with your own sense of what they mean." },
      { type: "example", title: "'Maya stared at the empty chair and twisted the ring on her finger.'", steps: ["Clue: she stares at an empty chair.", "Clue: she twists a ring, a nervous habit.", "Inference: Maya is anxious or sad because someone she cares about is missing."], answer: "She is upset about an absent person" },
      { type: "h", text: "Supporting an inference" },
      { type: "list", items: ["Say what you think the text suggests.", "Back it up with a short quotation.", "Explain how the quotation points to your idea."] },
      { type: "callout", tone: "tip", text: "Stay close to the text. A good inference is one a reader could check against the words on the page, not a guess about what happens next." },
      { type: "callout", tone: "warning", text: "If the question says 'list four things', give four separate pieces of information. Do not write more than four, and do not repeat the same idea in different words." },
      {
        type: "terms",
        items: [
          { id: "explicit", term: "Explicit", def: "Stated clearly and directly in the text." },
          { id: "implicit", term: "Implicit", def: "Suggested by the text but not stated outright." },
          { id: "inference", term: "Inference", def: "A conclusion you reach by combining clues from the text." },
          { id: "retrieve", term: "Retrieve", def: "To find and pull out information from a text." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae'r cwestiwn darllen cyntaf ar bob papur yn profi a allwch ddod o hyd i wybodaeth a'i deall. Mae rhai atebion wedi'u datgan yn uniongyrchol. Mae'n rhaid i chi weithio allan eraill o gliwiau." },
      { type: "h", text: "Gwybodaeth eglur" },
      { type: "p", text: "Mae gwybodaeth eglur wedi'i datgan yn blaen yn y testun. I'w hadfer, dewch o hyd i'r rhan gywir o'r testun, yna copïwch neu rhowch yn eich geiriau eich hun yr hyn mae'r cwestiwn yn gofyn amdano yn unig. Gwiriwch rifau'r llinellau yn y cwestiwn, a nifer y pethau mae'n gofyn i chi ddod o hyd iddyn nhw." },
      { type: "h", text: "Gwybodaeth ymhlyg" },
      { type: "p", text: "Mae gwybodaeth ymhlyg wedi'i hawgrymu ond heb ei datgan. Rydych chi'n gwneud casgliad drwy gyfuno cliwiau o'r testun â'ch synnwyr eich hun o'r hyn maen nhw'n ei olygu." },
      { type: "example", title: "'Syllodd Maya ar y gadair wag a throelli'r fodrwy ar ei bys.'", steps: ["Cliw: mae hi'n syllu ar gadair wag.", "Cliw: mae hi'n troelli modrwy, arfer nerfus.", "Casgliad: mae Maya yn bryderus neu'n drist oherwydd bod rhywun y mae hi'n gofalu amdano ar goll."], answer: "Mae hi'n ofidus am berson sydd ddim yno" },
      { type: "h", text: "Cefnogi casgliad" },
      { type: "list", items: ["Dywedwch beth rydych chi'n meddwl mae'r testun yn ei awgrymu.", "Ategwch ef â dyfyniad byr.", "Esboniwch sut mae'r dyfyniad yn pwyntio at eich syniad."] },
      { type: "callout", tone: "tip", text: "Arhoswch yn agos at y testun. Casgliad da yw un y gallai darllenydd ei wirio yn erbyn y geiriau ar y dudalen, nid dyfaliad am yr hyn sy'n digwydd nesaf." },
      { type: "callout", tone: "warning", text: "Os yw'r cwestiwn yn dweud 'rhestrwch bedwar peth', rhowch bedwar darn gwahanol o wybodaeth. Peidiwch ag ysgrifennu mwy na phedwar, a pheidiwch ag ailadrodd yr un syniad mewn geiriau gwahanol." },
      {
        type: "terms",
        items: [
          { id: "explicit", term: "Eglur", def: "Wedi'i ddatgan yn glir ac yn uniongyrchol yn y testun." },
          { id: "implicit", term: "Ymhlyg", def: "Wedi'i awgrymu gan y testun ond heb ei ddatgan yn blaen." },
          { id: "inference", term: "Casgliad", def: "Casgliad rydych chi'n ei gyrraedd drwy gyfuno cliwiau o'r testun." },
          { id: "retrieve", term: "Adfer", def: "Dod o hyd i wybodaeth mewn testun a'i thynnu allan." },
        ],
      },
    ],
  },
};

const structure: Lesson = {
  ...base,
  id: "eng-structure",
  topicId: "eng-reading",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "Paper 1, Reading (AO2)" }],
  quiz: ["eng-12", "eng-13", "eng-14"],
  title: { en: "Analysing structure", cy: "Dadansoddi adeiledd" },
  summary: {
    en: "How a writer organises a text, and how to write about shifts in focus and mood.",
    cy: "Sut mae awdur yn trefnu testun, a sut i ysgrifennu am newidiadau mewn ffocws a hwyliau.",
  },
  body: {
    en: [
      { type: "p", text: "Structure is how a writer arranges a text to guide the reader's attention. Language questions look at word choices. Structure questions look at the order of ideas and why that order was chosen." },
      { type: "h", text: "What to look for" },
      { type: "list", items: ["Opening: what does the writer start with, and why? A description of a setting, a line of speech or a shocking event each pull the reader in differently.", "Shifts in focus: the writer moves from a wide view to a close detail, or from one character to another, or from the past to the present.", "Changes in mood or pace: tension builds, relaxes or breaks.", "Repetition and patterns: a repeated image or phrase ties the text together.", "Ending: does the text finish with a twist, a return to the start, or an open question?"] },
      { type: "h", text: "Writing about structure" },
      { type: "p", text: "Name what happens at a point in the text, then explain what the change does to the reader. Use words such as 'begins', 'then', 'shifts', 'builds' and 'ends'." },
      { type: "example", title: "A story opens with a wide view of a quiet street, then moves to a close-up of one lit window", steps: ["What happens: the focus narrows from the whole street to a single window.", "Effect: the reader's attention is drawn to that window, which creates curiosity about who is inside and what is happening."], answer: "A narrowing focus builds curiosity" },
      { type: "callout", tone: "exam", text: "A structure answer that only lists events ('first this happens, then that') earns little. Each point needs an effect on the reader." },
      {
        type: "terms",
        items: [
          { id: "structure", term: "Structure", def: "The way a writer organises and orders the parts of a text." },
          { id: "shift-in-focus", term: "Shift in focus", def: "A change in what the writer wants the reader to look at." },
          { id: "pace", term: "Pace", def: "How fast or slow the events of a text seem to move." },
          { id: "cyclical", term: "Cyclical structure", def: "A text that ends by returning to where it started." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Adeiledd yw'r ffordd mae awdur yn trefnu testun i arwain sylw'r darllenydd. Mae cwestiynau iaith yn edrych ar ddewisiadau geiriau. Mae cwestiynau adeiledd yn edrych ar drefn syniadau a pham y dewiswyd y drefn honno." },
      { type: "h", text: "Beth i chwilio amdano" },
      { type: "list", items: ["Agoriad: gyda beth mae'r awdur yn dechrau, a pham? Mae disgrifiad o leoliad, llinell o leferydd neu ddigwyddiad syfrdanol yn tynnu'r darllenydd i mewn mewn ffyrdd gwahanol.", "Newidiadau ffocws: mae'r awdur yn symud o olygfa eang i fanylyn agos, neu o un cymeriad i un arall, neu o'r gorffennol i'r presennol.", "Newidiadau mewn hwyliau neu gyflymder: mae tensiwn yn cynyddu, yn llacio neu'n torri.", "Ailadrodd a phatrymau: mae delwedd neu ymadrodd sy'n cael ei ailadrodd yn clymu'r testun at ei gilydd.", "Diweddglo: a yw'r testun yn gorffen â thro, dychweliad i'r dechrau, neu gwestiwn agored?"] },
      { type: "h", text: "Ysgrifennu am adeiledd" },
      { type: "p", text: "Enwch beth sy'n digwydd ar bwynt yn y testun, yna esboniwch beth mae'r newid yn ei wneud i'r darllenydd. Defnyddiwch eiriau fel 'yn dechrau', 'yna', 'yn symud', 'yn cynyddu' ac 'yn gorffen'." },
      { type: "example", title: "Mae stori yn agor â golygfa eang o stryd dawel, yna'n symud at agos-lun o un ffenestr olau", steps: ["Beth sy'n digwydd: mae'r ffocws yn culhau o'r stryd gyfan i un ffenestr.", "Effaith: tynnir sylw'r darllenydd at y ffenestr honno, sy'n creu chwilfrydedd ynghylch pwy sydd y tu mewn a beth sy'n digwydd."], answer: "Mae ffocws sy'n culhau yn cynyddu chwilfrydedd" },
      { type: "callout", tone: "exam", text: "Ychydig o glod a geir i ateb adeiledd sy'n rhestru digwyddiadau yn unig ('yn gyntaf mae hyn yn digwydd, yna hynny'). Mae angen effaith ar y darllenydd ar bob pwynt." },
      {
        type: "terms",
        items: [
          { id: "structure", term: "Adeiledd", def: "Y ffordd mae awdur yn trefnu ac yn trefnu rhannau testun." },
          { id: "shift-in-focus", term: "Newid ffocws", def: "Newid yn yr hyn mae'r awdur eisiau i'r darllenydd edrych arno." },
          { id: "pace", term: "Cyflymder", def: "Pa mor gyflym neu araf mae digwyddiadau testun yn ymddangos yn symud." },
          { id: "cyclical", term: "Adeiledd cylchol", def: "Testun sy'n gorffen drwy ddychwelyd i'r man lle dechreuodd." },
        ],
      },
    ],
  },
};

const evaluation: Lesson = {
  ...base,
  id: "eng-evaluation",
  topicId: "eng-reading",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "Paper 1, Reading (AO4)" }],
  quiz: ["eng-15", "eng-16", "eng-17"],
  title: { en: "Evaluating a text", cy: "Gwerthuso testun" },
  summary: {
    en: "How to judge how well a writer has done something, supporting your opinion with evidence.",
    cy: "Sut i farnu pa mor dda mae awdur wedi gwneud rhywbeth, gan gefnogi eich barn â thystiolaeth.",
  },
  body: {
    en: [
      { type: "p", text: "In an evaluation question you are given a statement about the text, for example 'the writer makes the reader feel the character's fear'. You decide how far you agree and explain why, using evidence." },
      { type: "h", text: "A reliable method" },
      { type: "list", ordered: true, items: ["Decide how far you agree: completely, mostly, partly.", "Pick two or three short quotations from different parts of the text, covering the section the question names.", "For each, explain what the words suggest and how they support or challenge the statement.", "Come to a clear overall judgement."] },
      { type: "h", text: "Useful sentence starters" },
      { type: "list", items: ["'I agree because the writer...'", "'This is clear when we read...'", "'The word ... suggests ... which makes the reader feel ...'", "'However, in the next section the mood changes, so I only partly agree.'"] },
      { type: "example", title: "Statement: 'The writer makes the room seem threatening.'", steps: ["Agree: I mostly agree.", "Evidence 1: 'shadows crouched in every corner'. The verb 'crouched' suggests animals about to pounce.", "Evidence 2: 'the door clicked shut'. The final sound suggests being trapped.", "Judgement: the writer builds a sense of danger through the setting."], answer: "A clear judgement backed by two explained quotations" },
      { type: "callout", tone: "tip", text: "Evaluate the writer's methods as well as the content. Say what the writer does, and what effect it has on you as a reader." },
      { type: "callout", tone: "warning", text: "Stay with the section the question names. Quotations from elsewhere in the text will not earn marks." },
      {
        type: "terms",
        items: [
          { id: "evaluate", term: "Evaluate", def: "To make a judgement about how successful something is, using evidence." },
          { id: "judgement", term: "Judgement", def: "Your overall decision, supported by reasons." },
          { id: "statement", term: "Statement", def: "The claim about the text that the question asks you to assess." },
          { id: "perspective", term: "Perspective", def: "A way of looking at a text or an idea." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mewn cwestiwn gwerthuso rhoddir datganiad i chi am y testun, er enghraifft 'mae'r awdur yn gwneud i'r darllenydd deimlo ofn y cymeriad'. Rydych chi'n penderfynu pa mor bell rydych chi'n cytuno ac yn esbonio pam, gan ddefnyddio tystiolaeth." },
      { type: "h", text: "Dull dibynadwy" },
      { type: "list", ordered: true, items: ["Penderfynwch pa mor bell rydych chi'n cytuno: yn llwyr, yn bennaf, yn rhannol.", "Dewiswch ddau neu dri dyfyniad byr o wahanol rannau o'r testun, gan gwmpasu'r adran mae'r cwestiwn yn ei henwi.", "Ar gyfer pob un, esboniwch beth mae'r geiriau'n ei awgrymu a sut maen nhw'n cefnogi neu'n herio'r datganiad.", "Dewch i farn gyffredinol glir."] },
      { type: "h", text: "Dechreuadau brawddegau defnyddiol" },
      { type: "list", items: ["'Rwy'n cytuno oherwydd bod yr awdur...'", "'Mae hyn yn glir pan fyddwn ni'n darllen...'", "'Mae'r gair ... yn awgrymu ... sy'n gwneud i'r darllenydd deimlo ...'", "'Fodd bynnag, yn yr adran nesaf mae'r hwyliau'n newid, felly dim ond yn rhannol rwy'n cytuno.'"] },
      { type: "example", title: "Datganiad: 'Mae'r awdur yn gwneud i'r ystafell ymddangos yn fygythiol.'", steps: ["Cytuno: rwy'n cytuno'n bennaf.", "Tystiolaeth 1: 'cyrcydodd cysgodion ym mhob cornel'. Mae'r ferf 'cyrcydodd' yn awgrymu anifeiliaid ar fin neidio.", "Tystiolaeth 2: 'cliciodd y drws ar gau'. Mae'r sain olaf yn awgrymu cael eich dal.", "Barn: mae'r awdur yn adeiladu ymdeimlad o berygl drwy'r lleoliad."], answer: "Barn glir wedi'i chefnogi gan ddau ddyfyniad wedi'u hesbonio" },
      { type: "callout", tone: "tip", text: "Gwerthuswch ddulliau'r awdur yn ogystal â'r cynnwys. Dywedwch beth mae'r awdur yn ei wneud, a pha effaith mae'n ei chael arnoch chi fel darllenydd." },
      { type: "callout", tone: "warning", text: "Arhoswch gyda'r adran mae'r cwestiwn yn ei henwi. Ni fydd dyfyniadau o fannau eraill yn y testun yn ennill marciau." },
      {
        type: "terms",
        items: [
          { id: "evaluate", term: "Gwerthuso", def: "Gwneud barn am ba mor llwyddiannus yw rhywbeth, gan ddefnyddio tystiolaeth." },
          { id: "judgement", term: "Barn", def: "Eich penderfyniad cyffredinol, wedi'i gefnogi gan resymau." },
          { id: "statement", term: "Datganiad", def: "Yr honiad am y testun mae'r cwestiwn yn gofyn i chi ei asesu." },
          { id: "perspective", term: "Safbwynt", def: "Ffordd o edrych ar destun neu syniad." },
        ],
      },
    ],
  },
};

const viewpoints: Lesson = {
  ...base,
  id: "eng-viewpoints",
  topicId: "eng-reading",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: "Paper 2, Reading (AO1 and AO3)" }],
  quiz: ["eng-18", "eng-19", "eng-20"],
  title: { en: "Comparing writers' viewpoints", cy: "Cymharu safbwyntiau awduron" },
  summary: {
    en: "How to compare two non-fiction texts and the methods each writer uses to put across a viewpoint.",
    cy: "Sut i gymharu dau destun ffeithiol a'r dulliau mae pob awdur yn eu defnyddio i gyfleu safbwynt.",
  },
  body: {
    en: [
      { type: "p", text: "Paper 2 gives you two non-fiction texts, often from different centuries. One question asks you to compare the writers' viewpoints and how they put them across." },
      { type: "h", text: "Viewpoint and perspective" },
      { type: "p", text: "A viewpoint is the opinion or attitude a writer has about a topic. A perspective is the position they write from, such as a visitor, a parent or an expert. Both shape what the writer chooses to say." },
      { type: "h", text: "How to compare" },
      { type: "list", ordered: true, items: ["Identify each writer's main viewpoint in a short phrase.", "Find one or two short quotations from each text.", "Explain the methods used, such as tone, word choice, facts, opinion, anecdote or repetition.", "Use comparison words: 'similarly', 'whereas', 'in contrast', 'both writers'.", "Say how the writers' attitudes are alike and different."] },
      { type: "example", title: "Two texts about the same city", steps: ["Text A: the writer feels delighted. Quote: 'the streets sparkled with life'. The upbeat verb and image create an admiring tone.", "Text B: the writer feels overwhelmed. Quote: 'I was crushed by the noise'. The violent verb 'crushed' shows discomfort.", "Comparison: both writers feel strongly, but A is positive whereas B is negative."], answer: "A comparison that names both attitudes and the methods" },
      { type: "callout", tone: "exam", text: "Spend about equal time on each text, and weave them together in the same paragraph. Writing about one text and then the other is a weaker approach." },
      { type: "callout", tone: "tip", text: "For older texts, do not be put off by unfamiliar words. Use the context and the tone to work out the attitude." },
      {
        type: "terms",
        items: [
          { id: "viewpoint", term: "Viewpoint", def: "The opinion or attitude a writer holds about a topic." },
          { id: "tone", term: "Tone", def: "The attitude a writer's voice conveys, such as angry, amused or admiring." },
          { id: "anecdote", term: "Anecdote", def: "A short personal story used to support a point." },
          { id: "compare", term: "Compare", def: "To look at how two things are alike and different." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae Papur 2 yn rhoi dau destun ffeithiol i chi, yn aml o wahanol ganrifoedd. Mae un cwestiwn yn gofyn i chi gymharu safbwyntiau'r awduron a sut maen nhw'n eu cyfleu." },
      { type: "h", text: "Safbwynt a phersbectif" },
      { type: "p", text: "Safbwynt yw'r farn neu'r agwedd sydd gan awdur am bwnc. Persbectif yw'r safle maen nhw'n ysgrifennu ohono, fel ymwelydd, rhiant neu arbenigwr. Mae'r ddau yn llunio'r hyn mae'r awdur yn dewis ei ddweud." },
      { type: "h", text: "Sut i gymharu" },
      { type: "list", ordered: true, items: ["Nodwch brif safbwynt pob awdur mewn ymadrodd byr.", "Dewch o hyd i un neu ddau ddyfyniad byr o bob testun.", "Esboniwch y dulliau a ddefnyddir, fel tôn, dewis geiriau, ffeithiau, barn, hanesyn neu ailadrodd.", "Defnyddiwch eiriau cymharu: 'yn yr un modd', 'tra', 'mewn cyferbyniad', 'mae'r ddau awdur'.", "Dywedwch sut mae agweddau'r awduron yn debyg ac yn wahanol."] },
      { type: "example", title: "Dau destun am yr un ddinas", steps: ["Testun A: mae'r awdur yn teimlo'n falch. Dyfyniad: 'disgleiriodd y strydoedd â bywyd'. Mae'r ferf a'r ddelwedd siriol yn creu tôn edmygus.", "Testun B: mae'r awdur yn teimlo wedi'i lethu. Dyfyniad: 'cefais fy mathru gan y sŵn'. Mae'r ferf dreisgar 'mathru' yn dangos anesmwythyd.", "Cymhariaeth: mae'r ddau awdur yn teimlo'n gryf, ond mae A yn gadarnhaol tra bod B yn negyddol."], answer: "Cymhariaeth sy'n enwi'r ddwy agwedd a'r dulliau" },
      { type: "callout", tone: "exam", text: "Treuliwch tua'r un amser ar bob testun, a'u plethu at ei gilydd yn yr un paragraff. Mae ysgrifennu am un testun ac yna'r llall yn ddull gwannach." },
      { type: "callout", tone: "tip", text: "Gyda thestunau hŷn, peidiwch â chael eich digalonni gan eiriau anghyfarwydd. Defnyddiwch y cyd-destun a'r tôn i weithio allan yr agwedd." },
      {
        type: "terms",
        items: [
          { id: "viewpoint", term: "Safbwynt", def: "Y farn neu'r agwedd mae awdur yn ei dal am bwnc." },
          { id: "tone", term: "Tôn", def: "Yr agwedd mae llais awdur yn ei chyfleu, fel dig, difyr neu edmygus." },
          { id: "anecdote", term: "Hanesyn", def: "Stori bersonol fer a ddefnyddir i gefnogi pwynt." },
          { id: "compare", term: "Cymharu", def: "Edrych ar sut mae dau beth yn debyg ac yn wahanol." },
        ],
      },
    ],
  },
};

const descriptive: Lesson = {
  ...base,
  id: "eng-descriptive",
  topicId: "eng-writing",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "Paper 1, Writing (AO5 and AO6)" }],
  quiz: ["eng-21", "eng-22", "eng-23"],
  title: { en: "Descriptive writing", cy: "Ysgrifennu disgrifiadol" },
  summary: {
    en: "How to create a vivid scene using the senses, precise words and a clear focus.",
    cy: "Sut i greu golygfa fyw gan ddefnyddio'r synhwyrau, geiriau manwl gywir a ffocws clir.",
  },
  body: {
    en: [
      { type: "p", text: "In Paper 1 Question 5 you can choose to describe a scene from a picture or a title. Good description makes the reader see, hear and feel the place, and it stays focused on one moment." },
      { type: "h", text: "Plan the scene" },
      { type: "list", items: ["Choose a focus: one place at one moment, not a whole story.", "Think of all five senses, not just sight.", "Decide on a mood, such as eerie, peaceful or tense.", "Move around the scene like a camera: wide view, then closer details, then a final image."] },
      { type: "h", text: "Techniques that work" },
      { type: "list", items: ["Precise verbs and nouns: 'the gate groaned' says more than 'the gate opened noisily'.", "Figurative language used sparingly, such as a single striking simile or metaphor.", "Sentences of different lengths. A short sentence after a long one can have impact.", "Show, do not tell: describe a trembling hand rather than saying 'she was nervous'."] },
      { type: "example", title: "From telling to showing", steps: ["Telling: 'The kitchen was a mess.'", "Showing: 'Plates leaned in the sink in a greasy tower, and the smell of burnt toast hung in the air.'"], answer: "Specific details let the reader draw the conclusion" },
      { type: "callout", tone: "tip", text: "Aim for quality over quantity. A well-crafted page, spelt and punctuated accurately, scores better than three rushed ones." },
      {
        type: "terms",
        items: [
          { id: "sensory", term: "Sensory detail", def: "Description that appeals to sight, sound, smell, taste or touch." },
          { id: "show-dont-tell", term: "Show, don't tell", def: "Using details and actions to suggest a feeling instead of naming it." },
          { id: "atmosphere", term: "Atmosphere", def: "The mood or feeling a piece of writing creates." },
          { id: "focus", term: "Focus", def: "The single moment or image a piece of writing concentrates on." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Ym Mhapur 1 Cwestiwn 5 gallwch ddewis disgrifio golygfa o lun neu deitl. Mae disgrifiad da yn gwneud i'r darllenydd weld, clywed a theimlo'r lle, ac mae'n aros yn ffocysedig ar un foment." },
      { type: "h", text: "Cynlluniwch yr olygfa" },
      { type: "list", items: ["Dewiswch ffocws: un lle ar un foment, nid stori gyfan.", "Meddyliwch am bob un o'r pum synnwyr, nid golwg yn unig.", "Penderfynwch ar hwyl, fel iasol, heddychlon neu llawn tensiwn.", "Symudwch o gwmpas yr olygfa fel camera: golygfa eang, yna manylion agosach, yna delwedd olaf."] },
      { type: "h", text: "Technegau sy'n gweithio" },
      { type: "list", items: ["Berfau ac enwau manwl gywir: mae 'griddfanodd y glwyd' yn dweud mwy nag 'agorodd y glwyd yn swnllyd'.", "Iaith ffigurol a ddefnyddir yn gynnil, fel un gymhariaeth neu drosiad trawiadol.", "Brawddegau o wahanol hyd. Gall brawddeg fer ar ôl un hir gael effaith.", "Dangoswch, peidiwch â dweud: disgrifiwch law grynedig yn hytrach na dweud 'roedd hi'n nerfus'."] },
      { type: "example", title: "O ddweud i ddangos", steps: ["Dweud: 'Roedd y gegin yn llanast.'", "Dangos: 'Pwysai platiau yn y sinc mewn tŵr seimllyd, ac roedd arogl tost wedi llosgi yn hongian yn yr aer.'"], answer: "Mae manylion penodol yn gadael i'r darllenydd dynnu'r casgliad" },
      { type: "callout", tone: "tip", text: "Anelwch am ansawdd yn hytrach na maint. Mae tudalen wedi'i saernïo'n dda, wedi'i sillafu a'i atalnodi'n gywir, yn sgorio'n well na thair wedi'u brysio." },
      {
        type: "terms",
        items: [
          { id: "sensory", term: "Manylyn synhwyraidd", def: "Disgrifiad sy'n apelio at olwg, sain, arogl, blas neu gyffyrddiad." },
          { id: "show-dont-tell", term: "Dangos, peidio â dweud", def: "Defnyddio manylion a gweithredoedd i awgrymu teimlad yn lle ei enwi." },
          { id: "atmosphere", term: "Awyrgylch", def: "Yr hwyl neu'r teimlad mae darn o ysgrifennu yn ei greu." },
          { id: "focus", term: "Ffocws", def: "Yr un foment neu ddelwedd mae darn o ysgrifennu yn canolbwyntio arni." },
        ],
      },
    ],
  },
};

const narrative: Lesson = {
  ...base,
  id: "eng-narrative",
  topicId: "eng-writing",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "Paper 1, Writing (AO5 and AO6)" }],
  quiz: ["eng-24", "eng-25", "eng-26"],
  title: { en: "Narrative writing", cy: "Ysgrifennu naratif" },
  summary: {
    en: "How to plan and write a short story with a clear shape, a strong opening and a satisfying ending.",
    cy: "Sut i gynllunio ac ysgrifennu stori fer â siâp clir, agoriad cryf a diweddglo boddhaol.",
  },
  body: {
    en: [
      { type: "p", text: "The narrative option asks for a story. In about 45 minutes you cannot tell a whole novel. A short story with a small cast and a single event works best." },
      { type: "h", text: "A simple shape" },
      { type: "list", ordered: true, items: ["Opening: introduce a character and a setting, and hook the reader quickly.", "Build-up: raise the tension or introduce a problem.", "Climax: the turning point, the most intense moment.", "Resolution: show how things end, or how the character has changed."] },
      { type: "h", text: "Ways to open" },
      { type: "list", items: ["In the middle of the action.", "With a line of dialogue.", "With a striking description of the setting.", "With a puzzling statement that makes the reader ask questions."] },
      { type: "h", text: "Crafting the story" },
      { type: "list", items: ["Limit the characters to one or two, and give them clear motives.", "Use a consistent narrator (first or third person) and tense throughout.", "Vary the pace: slow down for important moments, and speed up for action.", "Plan a deliberate ending, such as a twist or a return to the opening image. Do not end with 'and then I woke up'."] },
      { type: "callout", tone: "tip", text: "Spend five minutes planning. A short plan with the opening, the problem, the climax and the ending keeps the story from wandering." },
      {
        type: "terms",
        items: [
          { id: "climax", term: "Climax", def: "The most intense moment of a story, where the tension peaks." },
          { id: "resolution", term: "Resolution", def: "The part of a story where the problem is resolved or the outcome is shown." },
          { id: "narrator", term: "Narrator", def: "The voice that tells the story." },
          { id: "twist", term: "Twist", def: "An unexpected turn in the plot." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae'r opsiwn naratif yn gofyn am stori. Mewn tua 45 munud ni allwch ddweud nofel gyfan. Mae stori fer â chast bach a digwyddiad sengl yn gweithio orau." },
      { type: "h", text: "Siâp syml" },
      { type: "list", ordered: true, items: ["Agoriad: cyflwynwch gymeriad a lleoliad, a bachwch y darllenydd yn gyflym.", "Adeiladu: codwch y tensiwn neu cyflwynwch broblem.", "Uchafbwynt: y trobwynt, y foment fwyaf dwys.", "Datrysiad: dangoswch sut mae pethau'n gorffen, neu sut mae'r cymeriad wedi newid."] },
      { type: "h", text: "Ffyrdd o agor" },
      { type: "list", items: ["Yng nghanol y weithred.", "Gyda llinell o ddeialog.", "Gyda disgrifiad trawiadol o'r lleoliad.", "Gyda datganiad dryslyd sy'n gwneud i'r darllenydd ofyn cwestiynau."] },
      { type: "h", text: "Saernïo'r stori" },
      { type: "list", items: ["Cyfyngwch y cymeriadau i un neu ddau, a rhowch gymhellion clir iddyn nhw.", "Defnyddiwch lefarydd cyson (person cyntaf neu drydydd) ac amser drwyddi draw.", "Amrywiwch y cyflymder: arafwch ar gyfer eiliadau pwysig, a chyflymwch ar gyfer gweithred.", "Cynlluniwch ddiweddglo bwriadol, fel tro neu ddychweliad i'r ddelwedd agoriadol. Peidiwch â gorffen gyda 'ac yna deffrais'."] },
      { type: "callout", tone: "tip", text: "Treuliwch bum munud yn cynllunio. Mae cynllun byr gyda'r agoriad, y broblem, yr uchafbwynt a'r diweddglo yn cadw'r stori rhag crwydro." },
      {
        type: "terms",
        items: [
          { id: "climax", term: "Uchafbwynt", def: "Moment fwyaf dwys stori, lle mae'r tensiwn ar ei uchaf." },
          { id: "resolution", term: "Datrysiad", def: "Y rhan o stori lle mae'r broblem yn cael ei datrys neu'r canlyniad yn cael ei ddangos." },
          { id: "narrator", term: "Adroddwr", def: "Y llais sy'n dweud y stori." },
          { id: "twist", term: "Tro", def: "Troad annisgwyl yn y plot." },
        ],
      },
    ],
  },
};

const punctuation: Lesson = {
  ...base,
  id: "eng-punctuation",
  topicId: "eng-writing",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: "Paper 1 and Paper 2, Writing (AO6)" }],
  quiz: ["eng-27", "eng-28", "eng-29"],
  title: { en: "Punctuation and sentence variety", cy: "Atalnodi ac amrywiaeth brawddegau" },
  summary: {
    en: "Using commas, apostrophes, semicolons and varied sentence types accurately.",
    cy: "Defnyddio atalnodau, collnodau, hanner colonau a mathau amrywiol o frawddegau yn gywir.",
  },
  body: {
    en: [
      { type: "p", text: "A fifth of the writing marks is for technical accuracy: spelling, punctuation and grammar. Accurate punctuation and a mix of sentence types make writing clear and show control." },
      { type: "h", text: "Commas" },
      { type: "list", items: ["Separate items in a list: 'bread, milk and eggs'.", "Mark off an introductory phrase: 'After the storm, the streets were quiet.'", "Mark off extra information in the middle of a sentence: 'My brother, who is ten, loves football.'", "Use a comma plus a connective such as 'but' or 'so' to join two full sentences. A comma alone cannot join them, which is called a comma splice."] },
      { type: "h", text: "Apostrophes" },
      { type: "list", items: ["Omission: 'don't' shows letters are missing.", "Possession: 'the girl's bag' (one girl), 'the girls' bags' (more than one girl).", "Never use an apostrophe for a plural: 'apples', not 'apple's'.", "'Its' (belonging to it) has no apostrophe. 'It's' means 'it is' or 'it has'."] },
      { type: "h", text: "Semicolons and colons" },
      { type: "list", items: ["A semicolon joins two closely linked full sentences: 'It was late; the shops had closed.'", "A colon introduces a list, an explanation or a quotation: 'She had one aim: to win.'"] },
      { type: "h", text: "Sentence variety" },
      { type: "p", text: "Mix simple sentences (one clause), compound sentences (two clauses joined by 'and', 'but', 'so') and complex sentences (a main clause with a subordinate clause). Start sentences in different ways, using a verb, an adverb or a subordinate clause." },
      { type: "callout", tone: "warning", text: "A comma splice is one of the most common errors: 'It was raining, we went home.' Fix it with a full stop, a semicolon or a connective." },
      {
        type: "terms",
        items: [
          { id: "clause", term: "Clause", def: "A group of words with a subject and a verb." },
          { id: "comma-splice", term: "Comma splice", def: "An error where two full sentences are joined by a comma alone." },
          { id: "subordinate-clause", term: "Subordinate clause", def: "A clause that adds detail but cannot stand alone as a sentence." },
          { id: "semicolon", term: "Semicolon", def: "A punctuation mark that links two closely related full sentences." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae un rhan o bump o'r marciau ysgrifennu am gywirdeb technegol: sillafu, atalnodi a gramadeg. Mae atalnodi cywir a chymysgedd o fathau o frawddegau yn gwneud ysgrifennu yn glir ac yn dangos rheolaeth." },
      { type: "h", text: "Atalnodau" },
      { type: "list", items: ["Gwahanu eitemau mewn rhestr: 'bara, llaeth ac wyau'.", "Nodi ymadrodd rhagarweiniol: 'Ar ôl y storm, roedd y strydoedd yn dawel.'", "Nodi gwybodaeth ychwanegol yng nghanol brawddeg: 'Mae fy mrawd, sy'n ddeg oed, wrth ei fodd â phêl-droed.'", "Defnyddio atalnod ynghyd â chysylltair fel 'ond' neu 'felly' i uno dwy frawddeg lawn. Ni all atalnod yn unig eu huno, a elwir yn splis atalnod."] },
      { type: "h", text: "Collnodau" },
      { type: "list", items: ["Hepgor: mae 'don't' yn dangos bod llythrennau ar goll.", "Meddiant: 'the girl's bag' (un ferch), 'the girls' bags' (mwy nag un ferch).", "Peidiwch byth â defnyddio collnod ar gyfer lluosog: 'apples', nid 'apple's'.", "Nid oes gan 'its' (yn perthyn iddo) gollnod. Mae 'it's' yn golygu 'it is' neu 'it has'."] },
      { type: "h", text: "Hanner colonau a cholonau" },
      { type: "list", items: ["Mae hanner colon yn uno dwy frawddeg lawn sydd â chysylltiad agos: 'It was late; the shops had closed.'", "Mae colon yn cyflwyno rhestr, esboniad neu ddyfyniad: 'She had one aim: to win.'"] },
      { type: "h", text: "Amrywiaeth brawddegau" },
      { type: "p", text: "Cymysgwch frawddegau syml (un cymal), brawddegau cyfansawdd (dau gymal wedi'u huno gan 'ac', 'ond', 'felly') a brawddegau cymhleth (prif gymal â chymal is). Dechreuwch frawddegau mewn gwahanol ffyrdd, gan ddefnyddio berf, adferf neu gymal is." },
      { type: "callout", tone: "warning", text: "Mae splis atalnod yn un o'r gwallau mwyaf cyffredin: 'It was raining, we went home.' Trwsiwch ef ag atalnod llawn, hanner colon neu gysylltair." },
      {
        type: "terms",
        items: [
          { id: "clause", term: "Cymal", def: "Grŵp o eiriau â goddrych a berf." },
          { id: "comma-splice", term: "Splis atalnod", def: "Gwall lle mae dwy frawddeg lawn yn cael eu huno gan atalnod yn unig." },
          { id: "subordinate-clause", term: "Cymal is", def: "Cymal sy'n ychwanegu manylion ond na all sefyll ar ei ben ei hun fel brawddeg." },
          { id: "semicolon", term: "Hanner colon", def: "Atalnod sy'n cysylltu dwy frawddeg lawn sydd â chysylltiad agos." },
        ],
      },
    ],
  },
};

const forms: Lesson = {
  ...base,
  id: "eng-writing-forms",
  topicId: "eng-writing",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "Paper 2, Writing (AO5 and AO6)" }],
  quiz: ["eng-30", "eng-31", "eng-32"],
  title: { en: "Letters, articles and speeches", cy: "Llythyrau, erthyglau ac areithiau" },
  summary: {
    en: "The conventions of the forms you may be asked to write on Paper 2, and how to match audience and purpose.",
    cy: "Confensiynau'r ffurfiau y gofynnir i chi eu hysgrifennu ar Bapur 2, a sut i gyfateb cynulleidfa a phwrpas.",
  },
  body: {
    en: [
      { type: "p", text: "Paper 2 Question 5 gives you a form (such as a letter, an article or a speech), an audience and a purpose. Examiners check that you have used the right form, tone and register." },
      { type: "h", text: "Audience, purpose, form" },
      { type: "p", text: "Before writing, ask who you are writing for, what you want them to think or do, and which form fits. A letter to a headteacher is more formal than an article for a teen magazine." },
      { type: "h", text: "Conventions" },
      { type: "list", items: ["Formal letter: your address and the date, 'Dear Mr Evans', clear paragraphs, a polite tone, and 'Yours sincerely' if you know the name or 'Yours faithfully' if you do not.", "Article: an eye-catching headline, an opening that grabs attention, a clear viewpoint, and a strong ending. Subheadings are optional.", "Speech: address the audience directly ('ladies and gentlemen', 'you'), use rhetorical questions and repetition, and finish by saying what you want them to do or think."] },
      { type: "h", text: "Register" },
      { type: "p", text: "Register is how formal your language is. Use standard English and avoid slang for a formal audience. For a younger or friendlier audience, a lighter, more conversational tone may suit." },
      { type: "callout", tone: "tip", text: "Reread the question's audience and purpose halfway through. Your tone should stay consistent from start to finish." },
      { type: "callout", tone: "warning", text: "Do not just copy the content of the reading texts. Write with your own ideas and examples." },
      {
        type: "terms",
        items: [
          { id: "audience", term: "Audience", def: "The people a text is written for." },
          { id: "purpose", term: "Purpose", def: "What a writer wants a text to achieve, such as to inform, argue or persuade." },
          { id: "register", term: "Register", def: "How formal or informal the language of a text is." },
          { id: "convention", term: "Convention", def: "A feature readers expect in a particular form of writing." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae Cwestiwn 5 Papur 2 yn rhoi ffurf i chi (fel llythyr, erthygl neu araith), cynulleidfa a phwrpas. Mae arholwyr yn gwirio eich bod wedi defnyddio'r ffurf, y tôn a'r cywair cywir." },
      { type: "h", text: "Cynulleidfa, pwrpas, ffurf" },
      { type: "p", text: "Cyn ysgrifennu, gofynnwch i bwy rydych chi'n ysgrifennu, beth rydych chi eisiau iddyn nhw ei feddwl neu ei wneud, a pha ffurf sy'n addas. Mae llythyr at bennaeth yn fwy ffurfiol nag erthygl ar gyfer cylchgrawn i bobl ifanc." },
      { type: "h", text: "Confensiynau" },
      { type: "list", items: ["Llythyr ffurfiol: eich cyfeiriad a'r dyddiad, 'Annwyl Mr Evans', paragraffau clir, tôn gwrtais, ac 'Yours sincerely' os ydych chi'n gwybod yr enw neu 'Yours faithfully' os nad ydych.", "Erthygl: pennawd trawiadol, agoriad sy'n gafael mewn sylw, safbwynt clir, a diweddglo cryf. Mae is-benawdau yn ddewisol.", "Araith: annerchwch y gynulleidfa'n uniongyrchol ('foneddigion a boneddigesau', 'chi'), defnyddiwch gwestiynau rhethregol ac ailadrodd, a gorffennwch drwy ddweud beth rydych chi eisiau iddyn nhw ei wneud neu ei feddwl."] },
      { type: "h", text: "Cywair" },
      { type: "p", text: "Cywair yw pa mor ffurfiol yw eich iaith. Defnyddiwch Saesneg safonol ac osgoi bratiaith ar gyfer cynulleidfa ffurfiol. Ar gyfer cynulleidfa iau neu fwy cyfeillgar, gall tôn ysgafnach, mwy sgyrsiol fod yn addas." },
      { type: "callout", tone: "tip", text: "Ailddarllenwch gynulleidfa a phwrpas y cwestiwn hanner ffordd drwodd. Dylai eich tôn aros yn gyson o'r dechrau i'r diwedd." },
      { type: "callout", tone: "warning", text: "Peidiwch â chopïo cynnwys y testunau darllen. Ysgrifennwch â'ch syniadau a'ch enghreifftiau eich hun." },
      {
        type: "terms",
        items: [
          { id: "audience", term: "Cynulleidfa", def: "Y bobl y mae testun wedi'i ysgrifennu ar eu cyfer." },
          { id: "purpose", term: "Pwrpas", def: "Yr hyn mae awdur eisiau i destun ei gyflawni, fel hysbysu, dadlau neu berswadio." },
          { id: "register", term: "Cywair", def: "Pa mor ffurfiol neu anffurfiol yw iaith testun." },
          { id: "convention", term: "Confensiwn", def: "Nodwedd mae darllenwyr yn ei disgwyl mewn ffurf benodol o ysgrifennu." },
        ],
      },
    ],
  },
};

export const englishMoreLessons = [inference, structure, evaluation, viewpoints, descriptive, narrative, punctuation, forms];

export const englishMoreQuestions: Question[] = [
  {
    id: "eng-9", topicId: "eng-reading", kind: "mcq", marks: 1,
    prompt: t("'Maya stared at the empty chair and twisted the ring on her finger.' What can you infer?", "'Syllodd Maya ar y gadair wag a throelli'r fodrwy ar ei bys.' Beth allwch chi ei gasglu?"),
    options: opts(["a", "She is anxious or sad about someone who is missing", "Mae hi'n bryderus neu'n drist am rywun sydd ar goll"], ["b", "She is very happy", "Mae hi'n hapus iawn"], ["c", "She is angry with the chair", "Mae hi'n ddig wrth y gadair"], ["d", "She is bored", "Mae hi wedi diflasu"]),
    answer: "a",
    explanation: t("The empty chair and the nervous habit are clues to her worry.", "Mae'r gadair wag a'r arfer nerfus yn gliwiau i'w phryder."),
  },
  {
    id: "eng-10", topicId: "eng-reading", kind: "mcq", marks: 1,
    prompt: t("What is the difference between explicit and implicit information?", "Beth yw'r gwahaniaeth rhwng gwybodaeth eglur ac ymhlyg?"),
    options: opts(
      ["a", "Explicit is stated directly, implicit is only suggested", "Mae eglur wedi'i ddatgan yn uniongyrchol, mae ymhlyg ond wedi'i awgrymu"],
      ["b", "Explicit is false, implicit is true", "Mae eglur yn gelwyddog, mae ymhlyg yn wir"],
      ["c", "Explicit is in the title only", "Mae eglur yn y teitl yn unig"],
      ["d", "There is no difference", "Nid oes gwahaniaeth"],
    ),
    answer: "a",
    explanation: t("You retrieve explicit information and infer implicit information.", "Rydych chi'n adfer gwybodaeth eglur ac yn casglu gwybodaeth ymhlyg."),
  },
  {
    id: "eng-11", topicId: "eng-reading", kind: "mcq", marks: 1,
    prompt: t("A question says 'List four things'. How many pieces of information should you give?", "Mae cwestiwn yn dweud 'Rhestrwch bedwar peth'. Faint o ddarnau o wybodaeth ddylech chi eu rhoi?"),
    options: opts(["a", "Four separate pieces", "Pedwar darn ar wahân"], ["b", "As many as possible", "Cymaint â phosibl"], ["c", "One long sentence", "Un frawddeg hir"], ["d", "Two", "Dau"]),
    answer: "a",
    explanation: t("Give exactly the number asked for, and keep each one separate.", "Rhowch yn union y nifer y gofynnir amdano, a chadwch bob un ar wahân."),
  },
  {
    id: "eng-12", topicId: "eng-reading", kind: "mcq", marks: 1,
    prompt: t("A story begins with a wide view of a town, then focuses on one house. What is this?", "Mae stori'n dechrau gydag golygfa eang o dref, yna'n canolbwyntio ar un tŷ. Beth yw hyn?"),
    options: opts(["a", "A shift in focus", "Newid ffocws"], ["b", "A simile", "Cymhariaeth"], ["c", "Alliteration", "Cyflythrennu"], ["d", "A rhetorical question", "Cwestiwn rhethregol"]),
    answer: "a",
    explanation: t("Moving from wide to narrow guides the reader's attention.", "Mae symud o eang i gul yn arwain sylw'r darllenydd."),
  },
  {
    id: "eng-13", topicId: "eng-reading", kind: "mcq", marks: 1,
    prompt: t("What is a cyclical structure?", "Beth yw adeiledd cylchol?"),
    options: opts(
      ["a", "A text that ends by returning to where it began", "Testun sy'n gorffen drwy ddychwelyd i'r man y dechreuodd"],
      ["b", "A text with no ending", "Testun heb ddiwedd"],
      ["c", "A text written in a circle", "Testun wedi'i ysgrifennu mewn cylch"],
      ["d", "A text with many characters", "Testun â llawer o gymeriadau"],
    ),
    answer: "a",
    explanation: t("Echoing the opening can give a sense of completion or of things going round.", "Gall adleisio'r agoriad roi ymdeimlad o gwblhau neu o bethau'n mynd rownd."),
  },
  {
    id: "eng-14", topicId: "eng-reading", kind: "written", marks: 4,
    prompt: t("A story opens with a calm description of a beach, then a sudden scream interrupts. How does this structure affect the reader? Write one paragraph.", "Mae stori'n agor gyda disgrifiad tawel o draeth, yna mae sgrech sydyn yn torri ar draws. Sut mae'r adeiledd hwn yn effeithio ar y darllenydd? Ysgrifennwch un paragraff."),
    markScheme: {
      en: ["Identifies the shift from calm to sudden danger (1).", "Links it to the reader being lulled, then shocked (1).", "Refers to a specific detail, such as the contrast of the peaceful opening with the scream (1).", "Explains the overall effect, such as creating tension or suspense (1)."],
      cy: ["Yn nodi'r newid o dawelwch i berygl sydyn (1).", "Yn ei gysylltu â'r darllenydd yn cael ei lonyddu, yna ei syfrdanu (1).", "Yn cyfeirio at fanylyn penodol, fel cyferbyniad yr agoriad heddychlon â'r sgrech (1).", "Yn esbonio'r effaith gyffredinol, fel creu tensiwn neu ddisgwyliad (1)."],
    },
    modelAnswer: t("The writer begins with a calm, peaceful description of the beach, which relaxes the reader. The sudden scream then breaks the mood. This sharp shift from calm to danger shocks the reader and creates tension, because we now expect something bad to happen.", "Mae'r awdur yn dechrau gyda disgrifiad tawel, heddychlon o'r traeth, sy'n ymlacio'r darllenydd. Yna mae'r sgrech sydyn yn torri'r hwyl. Mae'r newid sydyn hwn o dawelwch i berygl yn syfrdanu'r darllenydd ac yn creu tensiwn, oherwydd ein bod nawr yn disgwyl i rywbeth drwg ddigwydd."),
    explanation: t("Name the shift, then explain its effect on the reader.", "Enwch y newid, yna esboniwch ei effaith ar y darllenydd."),
  },
  {
    id: "eng-15", topicId: "eng-reading", kind: "mcq", marks: 1,
    prompt: t("In an evaluation question, what should you give at the end?", "Mewn cwestiwn gwerthuso, beth ddylech chi ei roi ar y diwedd?"),
    options: opts(["a", "A clear overall judgement", "Barn gyffredinol glir"], ["b", "A summary of the whole text", "Crynodeb o'r testun cyfan"], ["c", "A new story", "Stori newydd"], ["d", "A list of techniques", "Rhestr o dechnegau"]),
    answer: "a",
    explanation: t("Say how far you agree with the statement and why.", "Dywedwch pa mor bell rydych chi'n cytuno â'r datganiad a pham."),
  },
  {
    id: "eng-16", topicId: "eng-reading", kind: "mcq", marks: 1,
    prompt: t("Which part of the text should your quotations come from?", "O ba ran o'r testun y dylai eich dyfyniadau ddod?"),
    options: opts(["a", "The section the question names", "Yr adran mae'r cwestiwn yn ei henwi"], ["b", "Anywhere in the text", "Unrhyw le yn y testun"], ["c", "Only the title", "Y teitl yn unig"], ["d", "The last line only", "Y llinell olaf yn unig"]),
    answer: "a",
    explanation: t("Quotations from outside the named section will not earn marks.", "Ni fydd dyfyniadau o'r tu allan i'r adran a enwir yn ennill marciau."),
  },
  {
    id: "eng-17", topicId: "eng-reading", kind: "order", marks: 4,
    prompt: t("Put the steps of an evaluation answer in order.", "Rhowch gamau ateb gwerthuso yn eu trefn."),
    items: opts(
      ["decide", "Decide how far you agree", "Penderfynu pa mor bell rydych chi'n cytuno"],
      ["quotes", "Choose short quotations from the named section", "Dewis dyfyniadau byr o'r adran a enwir"],
      ["explain", "Explain how each quotation supports or challenges the statement", "Esbonio sut mae pob dyfyniad yn cefnogi neu'n herio'r datganiad"],
      ["judge", "Give an overall judgement", "Rhoi barn gyffredinol"],
    ),
    explanation: t("Agree, find evidence, explain it, then conclude.", "Cytuno, dod o hyd i dystiolaeth, ei hesbonio, yna dod i gasgliad."),
  },
  {
    id: "eng-18", topicId: "eng-reading", kind: "mcq", marks: 1,
    prompt: t("What is a writer's viewpoint?", "Beth yw safbwynt awdur?"),
    options: opts(["a", "The opinion or attitude they hold about a topic", "Y farn neu'r agwedd sydd ganddyn nhw am bwnc"], ["b", "Where they live", "Ble maen nhw'n byw"], ["c", "The title of the text", "Teitl y testun"], ["d", "The number of words", "Nifer y geiriau"]),
    answer: "a",
    explanation: t("Viewpoint is shown through tone, word choice and the points made.", "Dangosir safbwynt drwy dôn, dewis geiriau a'r pwyntiau a wneir."),
  },
  {
    id: "eng-19", topicId: "eng-reading", kind: "multi", marks: 3,
    prompt: t("Which three are comparison words?", "Pa dri sy'n eiriau cymharu?"),
    options: opts(["a", "Whereas", "Tra"], ["b", "Similarly", "Yn yr un modd"], ["c", "In contrast", "Mewn cyferbyniad"], ["d", "Yesterday", "Ddoe"], ["e", "Banana", "Banana"]),
    answers: ["a", "b", "c"],
    explanation: t("Comparison words link the two texts, showing likeness or difference.", "Mae geiriau cymharu yn cysylltu'r ddau destun, gan ddangos tebygrwydd neu wahaniaeth."),
  },
  {
    id: "eng-20", topicId: "eng-reading", kind: "mcq", marks: 1,
    prompt: t("What is the best way to organise a comparison answer?", "Beth yw'r ffordd orau o drefnu ateb cymharu?"),
    options: opts(
      ["a", "Weave both texts together in each paragraph", "Plethu'r ddau destun at ei gilydd ym mhob paragraff"],
      ["b", "Write about one text and then the other", "Ysgrifennu am un testun ac yna'r llall"],
      ["c", "Write about only one text", "Ysgrifennu am un testun yn unig"],
      ["d", "Copy both texts", "Copïo'r ddau destun"],
    ),
    answer: "a",
    explanation: t("Weaving makes the comparison clear in every paragraph.", "Mae plethu yn gwneud y gymhariaeth yn glir ym mhob paragraff."),
  },
  {
    id: "eng-21", topicId: "eng-writing", kind: "mcq", marks: 1,
    prompt: t("Which sentence shows rather than tells?", "Pa frawddeg sy'n dangos yn hytrach na dweud?"),
    options: opts(
      ["a", "Her hands trembled as she folded the letter.", "Crynodd ei dwylo wrth iddi blygu'r llythyr."],
      ["b", "She was nervous.", "Roedd hi'n nerfus."],
      ["c", "She felt bad.", "Roedd hi'n teimlo'n ddrwg."],
      ["d", "She was a nervous person.", "Roedd hi'n berson nerfus."],
    ),
    answer: "a",
    explanation: t("A physical detail lets the reader work out the feeling.", "Mae manylyn corfforol yn gadael i'r darllenydd weithio allan y teimlad."),
  },
  {
    id: "eng-22", topicId: "eng-writing", kind: "mcq", marks: 1,
    prompt: t("In descriptive writing, which is better to focus on?", "Mewn ysgrifennu disgrifiadol, pa un sy'n well canolbwyntio arno?"),
    options: opts(["a", "One place at one moment", "Un lle ar un foment"], ["b", "A whole year of events", "Blwyddyn gyfan o ddigwyddiadau"], ["c", "Five different places", "Pum lle gwahanol"], ["d", "A list of facts", "Rhestr o ffeithiau"]),
    answer: "a",
    explanation: t("A narrow focus lets you add richer detail.", "Mae ffocws cul yn gadael i chi ychwanegu manylion cyfoethocach."),
  },
  {
    id: "eng-23", topicId: "eng-writing", kind: "written", marks: 3,
    prompt: t("Rewrite 'The room was scary' to show the feeling using sensory detail.", "Ailysgrifennwch 'Roedd yr ystafell yn frawychus' i ddangos y teimlad gan ddefnyddio manylion synhwyraidd."),
    markScheme: {
      en: ["Avoids naming the feeling directly (1).", "Uses at least one precise sensory detail, such as a sound, smell or sight (1).", "Creates an eerie or frightening mood through word choice (1)."],
      cy: ["Yn osgoi enwi'r teimlad yn uniongyrchol (1).", "Yn defnyddio o leiaf un manylyn synhwyraidd manwl gywir, fel sŵn, arogl neu olwg (1).", "Yn creu hwyl iasol neu frawychus drwy ddewis geiriau (1)."],
    },
    modelAnswer: t("A damp chill clung to the air, and somewhere in the dark a floorboard creaked.", "Roedd oerfel llaith yn glynu wrth yr aer, ac yn rhywle yn y tywyllwch gwichiodd estyllen lawr."),
    explanation: t("Show the fear through what can be sensed.", "Dangoswch yr ofn drwy'r hyn y gellir ei synhwyro."),
  },
  {
    id: "eng-24", topicId: "eng-writing", kind: "order", marks: 4,
    prompt: t("Put the parts of a story in order.", "Rhowch rannau stori yn eu trefn."),
    items: opts(
      ["open", "Opening", "Agoriad"],
      ["build", "Build-up", "Adeiladu"],
      ["climax", "Climax", "Uchafbwynt"],
      ["resolve", "Resolution", "Datrysiad"],
    ),
    explanation: t("Opening, build-up, climax, resolution.", "Agoriad, adeiladu, uchafbwynt, datrysiad."),
  },
  {
    id: "eng-25", topicId: "eng-writing", kind: "mcq", marks: 1,
    prompt: t("What is the climax of a story?", "Beth yw uchafbwynt stori?"),
    options: opts(["a", "The most intense moment", "Y foment fwyaf dwys"], ["b", "The first sentence", "Y frawddeg gyntaf"], ["c", "The title", "Y teitl"], ["d", "The last word", "Y gair olaf"]),
    answer: "a",
    explanation: t("The tension peaks at the climax, and then things are resolved.", "Mae'r tensiwn ar ei uchaf yn yr uchafbwynt, ac yna caiff pethau eu datrys."),
  },
  {
    id: "eng-26", topicId: "eng-writing", kind: "mcq", marks: 1,
    prompt: t("Which is a good tip for narrative writing?", "Pa un sy'n awgrym da ar gyfer ysgrifennu naratif?"),
    options: opts(
      ["a", "Limit the cast to one or two characters", "Cyfyngu'r cast i un neu ddau gymeriad"],
      ["b", "Introduce ten characters", "Cyflwyno deg cymeriad"],
      ["c", "Switch tense every paragraph", "Newid amser bob paragraff"],
      ["d", "End with 'and then I woke up'", "Gorffen gyda 'ac yna deffrais'"],
    ),
    answer: "a",
    explanation: t("A small cast keeps a short story focused.", "Mae cast bach yn cadw stori fer yn ffocysedig."),
  },
  {
    id: "eng-27", topicId: "eng-writing", kind: "mcq", marks: 1,
    prompt: t("Which sentence uses its/it's correctly?", "Pa frawddeg sy'n defnyddio its/it's yn gywir?"),
    options: opts(
      ["a", "It's raining, so the dog is in its bed.", "It's raining, so the dog is in its bed."],
      ["b", "Its raining, so the dog is in it's bed.", "Its raining, so the dog is in it's bed."],
      ["c", "It's raining, so the dog is in it's bed.", "It's raining, so the dog is in it's bed."],
      ["d", "Its raining, so the dog is in its' bed.", "Its raining, so the dog is in its' bed."],
    ),
    answer: "a",
    explanation: t("'It's' means 'it is'. 'Its' shows belonging, with no apostrophe.", "Mae 'it's' yn golygu 'it is'. Mae 'its' yn dangos perchenogaeth, heb gollnod."),
  },
  {
    id: "eng-28", topicId: "eng-writing", kind: "mcq", marks: 1,
    prompt: t("Which is a comma splice?", "Pa un sy'n splis atalnod?"),
    options: opts(
      ["a", "It was raining, we went home.", "It was raining, we went home."],
      ["b", "It was raining, so we went home.", "It was raining, so we went home."],
      ["c", "It was raining; we went home.", "It was raining; we went home."],
      ["d", "It was raining. We went home.", "It was raining. We went home."],
    ),
    answer: "a",
    explanation: t("Two full sentences cannot be joined by a comma alone.", "Ni ellir uno dwy frawddeg lawn gan atalnod yn unig."),
  },
  {
    id: "eng-29", topicId: "eng-writing", kind: "match", marks: 4,
    prompt: t("Match each punctuation mark to its use.", "Cysylltwch bob atalnod â'i ddefnydd."),
    pairs: [
      { id: "comma", left: t("Comma", "Atalnod"), right: t("Separates items in a list", "Gwahanu eitemau mewn rhestr") },
      { id: "semicolon", left: t("Semicolon", "Hanner colon"), right: t("Links two closely related sentences", "Cysylltu dwy frawddeg â chysylltiad agos") },
      { id: "colon", left: t("Colon", "Colon"), right: t("Introduces a list or explanation", "Cyflwyno rhestr neu esboniad") },
      { id: "apostrophe", left: t("Apostrophe", "Collnod"), right: t("Shows missing letters or possession", "Dangos llythrennau coll neu feddiant") },
    ],
    explanation: t("Each mark has a clear job.", "Mae gan bob atalnod waith clir."),
  },
  {
    id: "eng-30", topicId: "eng-writing", kind: "mcq", marks: 1,
    prompt: t("How should you end a formal letter that begins 'Dear Mr Evans'?", "Sut ddylech chi orffen llythyr ffurfiol sy'n dechrau 'Dear Mr Evans'?"),
    options: opts(["a", "Yours sincerely", "Yours sincerely"], ["b", "Yours faithfully", "Yours faithfully"], ["c", "Love from", "Love from"], ["d", "See you", "See you"]),
    answer: "a",
    explanation: t("Use 'sincerely' when you know the name, and 'faithfully' when you begin 'Dear Sir or Madam'.", "Defnyddiwch 'sincerely' pan fyddwch chi'n gwybod yr enw, a 'faithfully' pan fyddwch chi'n dechrau 'Dear Sir or Madam'."),
  },
  {
    id: "eng-31", topicId: "eng-writing", kind: "mcq", marks: 1,
    prompt: t("What is register?", "Beth yw cywair?"),
    options: opts(
      ["a", "How formal or informal the language is", "Pa mor ffurfiol neu anffurfiol yw'r iaith"],
      ["b", "The length of a text", "Hyd testun"],
      ["c", "The number of paragraphs", "Nifer y paragraffau"],
      ["d", "The writer's name", "Enw'r awdur"],
    ),
    answer: "a",
    explanation: t("Match the register to the audience and purpose.", "Cyfatebwch y cywair â'r gynulleidfa a'r pwrpas."),
  },
  {
    id: "eng-32", topicId: "eng-writing", kind: "multi", marks: 3,
    prompt: t("Which three are features of a speech?", "Pa dri sy'n nodweddion araith?"),
    options: opts(["a", "Addressing the audience directly", "Annerch y gynulleidfa'n uniongyrchol"], ["b", "Rhetorical questions", "Cwestiynau rhethregol"], ["c", "Repetition", "Ailadrodd"], ["d", "An address and date at the top", "Cyfeiriad a dyddiad ar y brig"], ["e", "A byline", "Llinell awdur"]),
    answers: ["a", "b", "c"],
    explanation: t("An address and date belong to a letter, and a byline to an article.", "Mae cyfeiriad a dyddiad yn perthyn i lythyr, a llinell awdur i erthygl."),
  },
];
