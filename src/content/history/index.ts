import type { Assessment, Lesson, Question, Topic } from "@/lib/content/types";
import { opts, t } from "../helpers";
import { historyMoreLessons, historyMoreQuestions, historyMoreTopics } from "./more";

// AQA GCSE History (8145), Conflict and tension 1918 to 1939. Practice questions are written for
// TUTOR, not taken from official papers. Welsh text is a draft awaiting teacher review.

const AQA = "aqa-gcse-history";
const base = { subjectId: "history", cyStatus: "draft" as const };

const versailles: Lesson = {
  ...base,
  id: "hist-versailles",
  topicId: "hist-conflict",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "Conflict and tension, 1918 to 1939" }],
  quiz: ["hist-1", "hist-2", "hist-3"],
  title: { en: "The Treaty of Versailles", cy: "Cytundeb Versailles" },
  summary: {
    en: "What the peacemakers wanted, what the treaty did to Germany, and why Germans hated it.",
    cy: "Beth roedd y gwneuthurwyr heddwch ei eisiau, beth wnaeth y cytundeb i'r Almaen, a pham roedd Almaenwyr yn ei gasáu.",
  },
  body: {
    en: [
      { type: "p", text: "The First World War ended with an armistice on 11 November 1918. The peace treaty with Germany was signed at Versailles, near Paris, on 28 June 1919. Germany was not invited to the negotiations. It had to sign the treaty or face invasion, so Germans called it a Diktat, meaning a dictated peace." },
      { type: "h", text: "The Big Three" },
      { type: "list", items: ["Georges Clemenceau of France wanted to punish Germany and make it too weak to attack again.", "David Lloyd George of Britain wanted Germany to be punished but not crushed, because Britain needed Germany as a trading partner.", "Woodrow Wilson of the USA wanted a fair peace based on his Fourteen Points, including self-determination and a League of Nations."] },
      { type: "h", text: "The terms" },
      { type: "list", items: ["War guilt: Germany had to accept blame for the war (Article 231).", "Reparations: Germany had to pay compensation. The figure was set in 1921 at £6.6 billion.", "Territory: Germany lost about 13% of its land, including Alsace-Lorraine to France. All its overseas colonies were taken and given to Britain and France as mandates.", "Military: the army was limited to 100,000 men, with no tanks, no air force and only a small navy. The Rhineland was demilitarised."] },
      { type: "h", text: "German reaction" },
      { type: "p", text: "Germans were angry about the war guilt clause, the reparations and the loss of land. Many felt that politicians had betrayed the army by agreeing to an armistice. The government that signed the treaty became known as the 'November criminals'. This anger helped extremist parties such as the Nazis gain support." },
      { type: "callout", tone: "exam", text: "For a 'how far' or 'importance' question, give a judgement as well as a list of terms. Weigh which terms did the most damage to Germany, and say why." },
      {
        type: "terms",
        items: [
          { id: "diktat", term: "Diktat", def: "A dictated peace. The German name for the Treaty of Versailles." },
          { id: "reparations", term: "Reparations", def: "Payments made by a defeated country to compensate for war damage." },
          { id: "self-determination", term: "Self-determination", def: "The idea that a people should be able to choose their own government." },
          { id: "demilitarised", term: "Demilitarised", def: "Not allowed to have an army or weapons in an area." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Daeth y Rhyfel Byd Cyntaf i ben gyda chadoediad ar 11 Tachwedd 1918. Llofnodwyd y cytundeb heddwch gyda'r Almaen yn Versailles, ger Paris, ar 28 Mehefin 1919. Doedd yr Almaen ddim wedi'i gwahodd i'r trafodaethau. Roedd rhaid iddi lofnodi'r cytundeb neu wynebu goresgyniad, felly galwodd Almaenwyr ef yn Diktat, sy'n golygu heddwch a orfodwyd." },
      { type: "h", text: "Y Tri Mawr" },
      { type: "list", items: ["Roedd Georges Clemenceau o Ffrainc eisiau cosbi'r Almaen a'i gwneud hi'n rhy wan i ymosod eto.", "Roedd David Lloyd George o Brydain eisiau i'r Almaen gael ei chosbi ond nid ei malu, oherwydd bod Prydain angen yr Almaen fel partner masnachu.", "Roedd Woodrow Wilson o'r UDA eisiau heddwch teg yn seiliedig ar ei Bedwar Pwynt ar Ddeg, gan gynnwys hunanbenderfyniad a Chynghrair y Cenhedloedd."] },
      { type: "h", text: "Y telerau" },
      { type: "list", items: ["Euogrwydd rhyfel: roedd rhaid i'r Almaen dderbyn bai am y rhyfel (Erthygl 231).", "Iawndal: roedd rhaid i'r Almaen dalu iawndal. Gosodwyd y ffigur yn 1921 ar £6.6 biliwn.", "Tiriogaeth: collodd yr Almaen tua 13% o'i thir, gan gynnwys Alsace-Lorraine i Ffrainc. Cymerwyd ei threfedigaethau tramor i gyd a'u rhoi i Brydain a Ffrainc fel mandadau.", "Milwrol: cyfyngwyd y fyddin i 100,000 o ddynion, heb danciau, heb awyrlu a dim ond llynges fach. Dadfilitareiddiwyd y Rheindir."] },
      { type: "h", text: "Ymateb yr Almaen" },
      { type: "p", text: "Roedd Almaenwyr yn ddig am gymal euogrwydd y rhyfel, yr iawndal a cholli tir. Roedd llawer yn teimlo bod gwleidyddion wedi bradychu'r fyddin drwy gytuno i gadoediad. Daeth y llywodraeth a lofnododd y cytundeb yn adnabyddus fel 'troseddwyr Tachwedd'. Helpodd y dicter hwn bleidiau eithafol fel y Natsïaid i ennill cefnogaeth." },
      { type: "callout", tone: "exam", text: "Ar gyfer cwestiwn 'i ba raddau' neu 'pwysigrwydd', rhowch farn yn ogystal â rhestr o delerau. Pwyswch pa delerau wnaeth y niwed mwyaf i'r Almaen, a dywedwch pam." },
      {
        type: "terms",
        items: [
          { id: "diktat", term: "Diktat", def: "Heddwch a orfodwyd. Yr enw Almaeneg ar Gytundeb Versailles." },
          { id: "reparations", term: "Iawndal", def: "Taliadau a wneir gan wlad a drechwyd i wneud iawn am ddifrod rhyfel." },
          { id: "self-determination", term: "Hunanbenderfyniad", def: "Y syniad y dylai pobl allu dewis eu llywodraeth eu hunain." },
          { id: "demilitarised", term: "Dadfilitareiddio", def: "Heb ganiatâd i gael byddin neu arfau mewn ardal." },
        ],
      },
    ],
  },
};

const league: Lesson = {
  ...base,
  id: "hist-league",
  topicId: "hist-conflict",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "Conflict and tension, 1918 to 1939" }],
  quiz: ["hist-5", "hist-6", "hist-7"],
  title: { en: "The League of Nations", cy: "Cynghrair y Cenhedloedd" },
  summary: {
    en: "The League's aims, how it was organised, its early successes and why it failed in the 1930s.",
    cy: "Nodau'r Gynghrair, sut roedd wedi'i threfnu, ei llwyddiannau cynnar a pham y methodd yn y 1930au.",
  },
  body: {
    en: [
      { type: "p", text: "The League of Nations was set up in 1920 after the First World War. Its aims were to keep peace through collective security, to encourage disarmament, to tackle disputes through negotiation, and to improve living and working conditions around the world." },
      { type: "h", text: "How it worked" },
      { type: "list", items: ["The Assembly: all members met once a year, and each had one vote.", "The Council: the main powers (Britain, France, Italy and Japan as permanent members) met more often to deal with crises.", "The Court of International Justice: it judged disputes between countries.", "Agencies: bodies working on health, labour and refugees."] },
      { type: "p", text: "Decisions had to be unanimous, which made action slow. The League had no army of its own. It relied on members to impose economic sanctions or to supply troops." },
      { type: "h", text: "Weaknesses" },
      { type: "list", items: ["The USA never joined, even though Wilson had proposed the League. The US Senate voted against it.", "Germany was not allowed to join until 1926, and the USSR joined in 1934.", "Britain and France were the leading members, but they were weakened by the war and often put their own interests first."] },
      { type: "h", text: "Successes and failures" },
      { type: "p", text: "In the 1920s the League settled the Aaland Islands dispute between Sweden and Finland in 1921, and helped to end a war between Greece and Bulgaria in 1925. It was weaker when a major power was involved. In 1923 Mussolini's Italy took Corfu after the murder of an Italian general in Greece, and the League's decision was overruled in favour of Italy." },
      { type: "p", text: "In the 1930s the Great Depression made countries focus on their own economies. In 1931 Japan invaded Manchuria. The League criticised Japan, and Japan left the League. In 1935 Italy invaded Abyssinia. The League imposed sanctions, but they didn't include oil, and Britain and France secretly tried to make a deal with Mussolini. After this, the League lost almost all its authority." },
      { type: "callout", tone: "exam", text: "A good answer separates reasons: structural weaknesses (no army, unanimous votes, missing members) and the effect of events (the Depression, aggression by Japan and Italy). Then it judges which mattered most." },
      {
        type: "terms",
        items: [
          { id: "collective-security", term: "Collective security", def: "The idea that countries protect each other by acting together against an aggressor." },
          { id: "sanctions", term: "Sanctions", def: "Penalties, usually economic, used to pressure a country to change its behaviour." },
          { id: "disarmament", term: "Disarmament", def: "Reducing the number of weapons and the size of armed forces." },
          { id: "unanimous", term: "Unanimous", def: "Agreed by everyone, with no votes against." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Sefydlwyd Cynghrair y Cenhedloedd yn 1920 ar ôl y Rhyfel Byd Cyntaf. Ei nodau oedd cadw heddwch drwy ddiogelwch cyfunol, annog diarfogi, mynd i'r afael ag anghydfodau drwy drafod, a gwella amodau byw a gweithio o gwmpas y byd." },
      { type: "h", text: "Sut roedd yn gweithio" },
      { type: "list", items: ["Y Cynulliad: roedd yr holl aelodau'n cwrdd unwaith y flwyddyn, a phob un â phleidlais.", "Y Cyngor: roedd y prif bwerau (Prydain, Ffrainc, yr Eidal a Japan fel aelodau parhaol) yn cwrdd yn amlach i ymdrin ag argyfyngau.", "Y Llys Cyfiawnder Rhyngwladol: roedd yn barnu anghydfodau rhwng gwledydd.", "Asiantaethau: cyrff yn gweithio ar iechyd, llafur a ffoaduriaid."] },
      { type: "p", text: "Roedd rhaid i benderfyniadau fod yn unfrydol, a oedd yn gwneud gweithredu'n araf. Doedd gan y Gynghrair ddim byddin ei hun. Roedd yn dibynnu ar aelodau i osod sancsiynau economaidd neu i gyflenwi milwyr." },
      { type: "h", text: "Gwendidau" },
      { type: "list", items: ["Ni ymunodd yr UDA erioed, er bod Wilson wedi cynnig y Gynghrair. Pleidleisiodd Senedd yr UDA yn ei herbyn.", "Ni chaniatawyd i'r Almaen ymuno tan 1926, ac ymunodd yr Undeb Sofietaidd yn 1934.", "Prydain a Ffrainc oedd yr aelodau blaenllaw, ond roedd y rhyfel wedi'u gwanhau ac roedden nhw'n aml yn rhoi eu buddiannau eu hunain yn gyntaf."] },
      { type: "h", text: "Llwyddiannau a methiannau" },
      { type: "p", text: "Yn y 1920au setlodd y Gynghrair anghydfod Ynysoedd Aaland rhwng Sweden a'r Ffindir yn 1921, a helpodd i ddod â rhyfel rhwng Gwlad Groeg a Bwlgaria i ben yn 1925. Roedd yn wannach pan oedd pŵer mawr yn rhan o'r mater. Yn 1923 cymerodd yr Eidal dan Mussolini Corfu ar ôl llofruddio cadfridog Eidalaidd yng Ngwlad Groeg, a chafodd penderfyniad y Gynghrair ei wrthdroi o blaid yr Eidal." },
      { type: "p", text: "Yn y 1930au gwnaeth y Dirwasgiad Mawr i wledydd ganolbwyntio ar eu heconomïau eu hunain. Yn 1931 goresgynnodd Japan Manchuria. Beirniadodd y Gynghrair Japan, a gadawodd Japan y Gynghrair. Yn 1935 goresgynnodd yr Eidal Abyssinia. Gosododd y Gynghrair sancsiynau, ond doedd olew ddim yn rhan ohonyn nhw, a cheisiodd Prydain a Ffrainc wneud cytundeb â Mussolini yn gyfrinachol. Ar ôl hyn, collodd y Gynghrair bron ei holl awdurdod." },
      { type: "callout", tone: "exam", text: "Mae ateb da yn gwahanu rhesymau: gwendidau adeileddol (dim byddin, pleidleisiau unfrydol, aelodau ar goll) ac effaith digwyddiadau (y Dirwasgiad, ymosodedd gan Japan a'r Eidal). Yna mae'n barnu pa un oedd bwysicaf." },
      {
        type: "terms",
        items: [
          { id: "collective-security", term: "Diogelwch cyfunol", def: "Y syniad bod gwledydd yn amddiffyn ei gilydd drwy weithredu gyda'i gilydd yn erbyn ymosodwr." },
          { id: "sanctions", term: "Sancsiynau", def: "Cosbau, economaidd fel arfer, a ddefnyddir i bwyso ar wlad i newid ei hymddygiad." },
          { id: "disarmament", term: "Diarfogi", def: "Lleihau nifer yr arfau a maint y lluoedd arfog." },
          { id: "unanimous", term: "Unfrydol", def: "Y cytunwyd arno gan bawb, heb bleidleisiau yn erbyn." },
        ],
      },
    ],
  },
};

export const historyLessons = [versailles, league, ...historyMoreLessons];

const topic = (id: string, en: string, cy: string, specNote: string, lessons: string[]): Topic => ({ id, subjectId: "history", title: { en, cy }, specNote, lessons, planned: [] });
export const historyTopics: Topic[] = [
  topic("hist-conflict", "Conflict and tension, 1918 to 1939", "Gwrthdaro a thensiwn, 1918 i 1939", "AQA 8145 period study", ["hist-versailles", "hist-league", "hist-hitler-foreign", "hist-appeasement", "hist-ww2-outbreak"]),
  ...historyMoreTopics,
];

const historyQuestions1: Question[] = [
  {
    id: "hist-1", topicId: "hist-conflict", kind: "mcq", marks: 1,
    prompt: t("Which leader wanted to punish Germany most severely at Versailles?", "Pa arweinydd oedd eisiau cosbi'r Almaen fwyaf llym yn Versailles?"),
    options: opts(["a", "Clemenceau", "Clemenceau"], ["b", "Wilson", "Wilson"], ["c", "Lloyd George", "Lloyd George"], ["d", "Mussolini", "Mussolini"]),
    answer: "a",
    explanation: t("France had suffered the most damage and wanted Germany too weak to attack again.", "Roedd Ffrainc wedi dioddef y difrod mwyaf ac eisiau'r Almaen yn rhy wan i ymosod eto."),
  },
  {
    id: "hist-2", topicId: "hist-conflict", kind: "numeric", marks: 1,
    prompt: t("What was the maximum size of the German army allowed by the Treaty of Versailles?", "Beth oedd uchafswm maint y fyddin Almaenig a ganiatawyd gan Gytundeb Versailles?"),
    answer: 100000, tolerance: 0,
    explanation: t("The army was limited to 100,000 men.", "Cyfyngwyd y fyddin i 100,000 o ddynion."),
  },
  {
    id: "hist-3", topicId: "hist-conflict", kind: "match", marks: 4,
    prompt: t("Match each term of the Treaty of Versailles to its type.", "Cysylltwch bob term yng Nghytundeb Versailles â'i fath."),
    pairs: [
      { id: "231", left: t("Accepting blame for the war (Article 231)", "Derbyn bai am y rhyfel (Erthygl 231)"), right: t("War guilt", "Euogrwydd rhyfel") },
      { id: "6.6", left: t("£6.6 billion", "£6.6 biliwn"), right: t("Reparations", "Iawndal") },
      { id: "alsace", left: t("Alsace-Lorraine given to France", "Alsace-Lorraine yn cael ei rhoi i Ffrainc"), right: t("Territory", "Tiriogaeth") },
      { id: "army", left: t("Army limited to 100,000", "Byddin wedi'i chyfyngu i 100,000"), right: t("Military", "Milwrol") },
    ],
    explanation: t("One mark for each correct match.", "Un marc am bob pâr cywir."),
  },
  {
    id: "hist-4", topicId: "hist-conflict", kind: "written", marks: 4,
    prompt: t("Explain why many Germans hated the Treaty of Versailles.", "Esboniwch pam roedd llawer o Almaenwyr yn casáu Cytundeb Versailles."),
    markScheme: {
      en: ["A reason, such as the war guilt clause, reparations, loss of territory or limits on the army (1).", "Development of why it caused anger, such as national humiliation or economic hardship (1).", "A second reason (1).", "Development of the second reason (1)."],
      cy: ["Rheswm, fel cymal euogrwydd y rhyfel, iawndal, colli tiriogaeth neu gyfyngiadau ar y fyddin (1).", "Datblygu pam y achosodd ddicter, fel cywilydd cenedlaethol neu galedi economaidd (1).", "Ail reswm (1).", "Datblygu'r ail reswm (1)."],
    },
    modelAnswer: t("Many Germans hated the treaty because of the war guilt clause. It made Germany accept all the blame for the war, which they felt was unfair and humiliating. They also resented the reparations of £6.6 billion, because the payments damaged the economy and the government could not afford them. Germany was also not allowed to take part in the negotiations, so people called the treaty a Diktat.", "Roedd llawer o Almaenwyr yn casáu'r cytundeb oherwydd cymal euogrwydd y rhyfel. Roedd yn gwneud i'r Almaen dderbyn yr holl fai am y rhyfel, a oedd yn annheg ac yn gywilyddus yn eu barn nhw. Roedden nhw hefyd yn ddig am yr iawndal o £6.6 biliwn, oherwydd bod y taliadau'n niweidio'r economi ac na allai'r llywodraeth eu fforddio. Doedd yr Almaen ddim yn cael cymryd rhan yn y trafodaethau chwaith, felly galwodd pobl y cytundeb yn Diktat."),
    explanation: t("Aim for two reasons, each with a development.", "Anelwch at ddau reswm, bob un â datblygiad."),
  },
  {
    id: "hist-5", topicId: "hist-conflict", kind: "mcq", marks: 1,
    prompt: t("Which major power never joined the League of Nations?", "Pa bŵer mawr na ymunodd â Chynghrair y Cenhedloedd erioed?"),
    options: opts(["a", "The USA", "Yr UDA"], ["b", "Britain", "Prydain"], ["c", "France", "Ffrainc"], ["d", "Italy", "Yr Eidal"]),
    answer: "a",
    explanation: t("The US Senate voted against joining, although Wilson had proposed the League.", "Pleidleisiodd Senedd yr UDA yn erbyn ymuno, er bod Wilson wedi cynnig y Gynghrair."),
  },
  {
    id: "hist-6", topicId: "hist-conflict", kind: "mcq", marks: 1,
    prompt: t("Which crisis in 1935 showed that League sanctions were weak?", "Pa argyfwng yn 1935 a ddangosodd fod sancsiynau'r Gynghrair yn wan?"),
    options: opts(["a", "Italy's invasion of Abyssinia", "Goresgyniad Abyssinia gan yr Eidal"], ["b", "Japan's invasion of Manchuria", "Goresgyniad Manchuria gan Japan"], ["c", "The Aaland Islands dispute", "Anghydfod Ynysoedd Aaland"], ["d", "The Ruhr occupation", "Meddiannu'r Ruhr"]),
    answer: "a",
    explanation: t("The sanctions did not include oil, and Britain and France tried to make a secret deal with Mussolini. Manchuria was 1931.", "Doedd y sancsiynau ddim yn cynnwys olew, a cheisiodd Prydain a Ffrainc wneud cytundeb cyfrinachol â Mussolini. 1931 oedd Manchuria."),
  },
  {
    id: "hist-7", topicId: "hist-conflict", kind: "multi", marks: 3,
    prompt: t("Which three were weaknesses of the League of Nations?", "Pa dri oedd gwendidau Cynghrair y Cenhedloedd?"),
    options: opts(
      ["a", "It had no army of its own", "Doedd ganddi ddim byddin ei hun"],
      ["b", "Decisions had to be unanimous", "Roedd rhaid i benderfyniadau fod yn unfrydol"],
      ["c", "The USA was not a member", "Doedd yr UDA ddim yn aelod"],
      ["d", "It had too many troops", "Roedd ganddi ormod o filwyr"],
      ["e", "It met every week", "Roedd yn cwrdd bob wythnos"],
    ),
    answers: ["a", "b", "c"],
    explanation: t("D and E are not true. The League had no troops of its own, and the Assembly met once a year.", "Dydy D ac E ddim yn wir. Doedd gan y Gynghrair ddim milwyr ei hun, ac roedd y Cynulliad yn cwrdd unwaith y flwyddyn."),
  },
  {
    id: "hist-8", topicId: "hist-conflict", kind: "written", marks: 4,
    prompt: t("'The League of Nations failed because of the Great Depression.' How far do you agree?", "'Methodd Cynghrair y Cenhedloedd oherwydd y Dirwasgiad Mawr.' I ba raddau ydych chi'n cytuno?"),
    markScheme: {
      en: ["Points for: the Depression made countries focus on their own economies and encouraged aggressive leaders such as Japan's militarists (1-2).", "Points against: structural weaknesses such as no army, unanimous voting, and the absence of the USA were there from the start (1-2).", "A supported judgement about which mattered more (1, within the 4 marks)."],
      cy: ["Pwyntiau o blaid: gwnaeth y Dirwasgiad i wledydd ganolbwyntio ar eu heconomïau eu hunain ac fe anogodd arweinwyr ymosodol fel militarwyr Japan (1-2).", "Pwyntiau yn erbyn: roedd gwendidau adeileddol fel dim byddin, pleidleisio unfrydol ac absenoldeb yr UDA yno o'r dechrau (1-2).", "Barn â chefnogaeth ynghylch pa un oedd bwysicaf (1, o fewn y 4 marc)."],
    },
    modelAnswer: t("The Depression played a big part. After 1929 countries turned inwards, and in 1931 Japan invaded Manchuria while Britain and France were struggling economically. But the League was already weak. It had no army, decisions had to be unanimous, and the USA had never joined. The Depression exposed these weaknesses instead of creating them, so the structure of the League was the deeper cause.", "Chwaraeodd y Dirwasgiad ran fawr. Ar ôl 1929 trodd gwledydd tuag i mewn, ac yn 1931 goresgynnodd Japan Manchuria tra roedd Prydain a Ffrainc yn cael trafferth yn economaidd. Ond roedd y Gynghrair eisoes yn wan. Doedd ganddi ddim byddin, roedd rhaid i benderfyniadau fod yn unfrydol, ac nid oedd yr UDA erioed wedi ymuno. Datgelodd y Dirwasgiad y gwendidau hyn yn hytrach na'u creu, felly adeiledd y Gynghrair oedd yr achos dyfnach."),
    explanation: t("Show both sides, then reach a judgement.", "Dangoswch y ddwy ochr, yna dewch i farn."),
  },
];

export const historyQuestions: Question[] = [...historyQuestions1, ...historyMoreQuestions];

const ids = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => `hist-${a + i}`);
export const historyAssessments: Assessment[] = [
  {
    id: "hist-unit", kind: "unit", subjectId: "history",
    title: { en: "History unit test", cy: "Prawf uned hanes" },
    description: { en: "Versailles, Weimar Germany, the Nazi rise to power, appeasement, the outbreak of war and the origins of the Cold War. Practice questions, not an official paper.", cy: "Versailles, yr Almaen dan Weimar, cynnydd y Natsïaid, dyhuddo, dechrau'r rhyfel a tharddiad y Rhyfel Oer. Cwestiynau ymarfer, nid papur swyddogol." },
    questionIds: ids(1, 32), minutes: 55,
  },
];
