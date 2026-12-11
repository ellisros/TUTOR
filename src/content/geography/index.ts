import type { Assessment, Lesson, Question, Topic } from "@/lib/content/types";
import { opts, t } from "../helpers";
import { geographyMoreLessons, geographyMoreQuestions, geographyMoreTopics } from "./more";

// AQA GCSE Geography (8035). Practice questions are written for TUTOR, not taken from official
// papers. Case studies are not included: use the ones your class has studied. Welsh text is a
// draft awaiting teacher review.

const AQA = "aqa-gcse-geography";
const base = { subjectId: "geography", cyStatus: "draft" as const };

const tectonics: Lesson = {
  ...base,
  id: "geog-tectonics",
  topicId: "geog-hazards",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "3.1.1" }],
  quiz: ["geog-1", "geog-2", "geog-3"],
  title: { en: "Tectonic hazards", cy: "Peryglon tectonig" },
  summary: {
    en: "Plate boundaries, why earthquakes and volcanoes happen, and how people reduce the risk.",
    cy: "Ffiniau platiau, pam mae daeargrynfeydd a llosgfynyddoedd yn digwydd, a sut mae pobl yn lleihau'r risg.",
  },
  body: {
    en: [
      { type: "p", text: "The Earth's crust is split into tectonic plates. They move slowly because of convection currents in the mantle beneath them. Most earthquakes and volcanoes happen where plates meet, at plate boundaries." },
      { type: "h", text: "Types of plate boundary" },
      { type: "list", items: ["Destructive: an oceanic plate meets a continental plate. The denser oceanic plate sinks beneath the other (subduction). This causes earthquakes and explosive composite volcanoes.", "Constructive: two plates move apart. Magma rises to fill the gap, making new crust. This causes gentle shield volcanoes and smaller earthquakes.", "Conservative: two plates slide past each other. They can get stuck, and pressure builds up. When the plates jerk free, there is a powerful earthquake. There are no volcanoes."] },
      { type: "h", text: "Earthquakes" },
      { type: "p", text: "The focus is the point underground where the earthquake starts. The epicentre is the point on the surface directly above it. Magnitude measures the energy released, and the Richter scale and moment magnitude scale are the usual measures." },
      { type: "h", text: "Reducing the risk" },
      { type: "list", items: ["Monitoring: scientists can watch for signs of an eruption, such as small tremors and gas emissions. Earthquakes are much harder to predict.", "Prediction can't give an exact date, so planning matters.", "Protection: earthquake-proof buildings with reinforced frames and shock absorbers.", "Planning: evacuation routes, emergency drills and land-use zoning."] },
      { type: "callout", tone: "exam", text: "For a case study question, use the earthquake or volcano your class studied. Give its name, location, date and specific figures for the effects and the responses." },
      {
        type: "terms",
        items: [
          { id: "tectonic-plate", term: "Tectonic plate", def: "A large section of the Earth's crust that moves slowly." },
          { id: "subduction", term: "Subduction", def: "When a denser plate sinks beneath another plate at a destructive boundary." },
          { id: "epicentre", term: "Epicentre", def: "The point on the Earth's surface directly above the focus of an earthquake." },
          { id: "magnitude", term: "Magnitude", def: "A measure of the energy released by an earthquake." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae cramen y Ddaear wedi'i hollti'n blatiau tectonig. Maen nhw'n symud yn araf oherwydd ceryntau darfudiad yn y fantell oddi tanyn nhw. Mae'r rhan fwyaf o ddaeargrynfeydd a llosgfynyddoedd yn digwydd lle mae platiau'n cwrdd, ar ffiniau platiau." },
      { type: "h", text: "Mathau o ffin plât" },
      { type: "list", items: ["Dinistriol: mae plât cefnforol yn cwrdd â phlât cyfandirol. Mae'r plât cefnforol dwysach yn suddo o dan y llall (is-ddygiad). Mae hyn yn achosi daeargrynfeydd a llosgfynyddoedd cyfansawdd ffrwydrol.", "Adeiladol: mae dau blât yn symud oddi wrth ei gilydd. Mae magma yn codi i lenwi'r bwlch, gan wneud cramen newydd. Mae hyn yn achosi llosgfynyddoedd tarian ysgafn a daeargrynfeydd llai.", "Cadwraethol: mae dau blât yn llithro heibio i'w gilydd. Gallan nhw fynd yn sownd, ac mae pwysau'n cronni. Pan fydd y platiau'n torri'n rhydd, mae daeargryn pwerus. Does dim llosgfynyddoedd."] },
      { type: "h", text: "Daeargrynfeydd" },
      { type: "p", text: "Y ffocws yw'r pwynt o dan y ddaear lle mae'r daeargryn yn dechrau. Yr uwchganolbwynt yw'r pwynt ar yr wyneb yn union uwch ei ben. Mae maint yn mesur yr egni a ryddhawyd, a graddfa Richter a graddfa maint momentwm yw'r mesurau arferol." },
      { type: "h", text: "Lleihau'r risg" },
      { type: "list", items: ["Monitro: gall gwyddonwyr wylio am arwyddion ffrwydrad, fel crynfeydd bach ac allyriadau nwy. Mae daeargrynfeydd yn llawer anoddach i'w rhagfynegi.", "Ni all rhagfynegi roi dyddiad union, felly mae cynllunio'n bwysig.", "Diogelu: adeiladau gwrth-ddaeargryn â fframiau wedi'u hatgyfnerthu ac amsugnwyr sioc.", "Cynllunio: llwybrau gwacáu, driliau brys a pharthau defnydd tir."] },
      { type: "callout", tone: "exam", text: "Ar gyfer cwestiwn astudiaeth achos, defnyddiwch y daeargryn neu'r llosgfynydd a astudiodd eich dosbarth. Rhowch ei enw, ei leoliad, y dyddiad a ffigurau penodol ar gyfer yr effeithiau a'r ymatebion." },
      {
        type: "terms",
        items: [
          { id: "tectonic-plate", term: "Plât tectonig", def: "Rhan fawr o gramen y Ddaear sy'n symud yn araf." },
          { id: "subduction", term: "Is-ddygiad", def: "Pan fydd plât dwysach yn suddo o dan blât arall ar ffin ddinistriol." },
          { id: "epicentre", term: "Uwchganolbwynt", def: "Y pwynt ar wyneb y Ddaear yn union uwchben ffocws daeargryn." },
          { id: "magnitude", term: "Maint", def: "Mesur o'r egni a ryddhawyd gan ddaeargryn." },
        ],
      },
    ],
  },
};

const rivers: Lesson = {
  ...base,
  id: "geog-rivers",
  topicId: "geog-landscapes",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "3.1.2" }],
  quiz: ["geog-5", "geog-6", "geog-7"],
  title: { en: "River processes and landforms", cy: "Prosesau a thirffurfiau afonydd" },
  summary: {
    en: "How rivers erode, transport and deposit material, and how that forms waterfalls, meanders and floodplains.",
    cy: "Sut mae afonydd yn erydu, cludo a dyddodi defnydd, a sut mae hynny'n ffurfio rhaeadrau, camlesi a gorlifdiroedd.",
  },
  body: {
    en: [
      { type: "h", text: "Erosion and transport" },
      { type: "list", items: ["Hydraulic action: the force of water pushes air into cracks and breaks off rock.", "Abrasion: the river carries rocks that scrape the bed and banks.", "Attrition: rocks knock together and break into smaller, rounder pieces.", "Solution: some rock dissolves in the water."] },
      { type: "p", text: "A river carries material in four ways: traction (rolling large boulders along the bed), saltation (bouncing smaller stones), suspension (fine material carried in the water) and solution (dissolved material). When the river loses energy, for example in shallow water or on the inside of a bend, it deposits its load." },
      { type: "h", text: "Landforms of the upper course" },
      { type: "p", text: "Near the source the river is steep and cuts downwards, which forms V-shaped valleys with interlocking spurs." },
      { type: "p", text: "A waterfall forms where a river flows over a band of hard rock on top of softer rock. The soft rock erodes faster and makes an overhang. The overhang eventually collapses, and the waterfall retreats upstream, leaving a gorge." },
      { type: "h", text: "Landforms of the middle and lower course" },
      { type: "p", text: "Meanders are bends in the river. On the outside of the bend, the water flows fastest and erodes the bank, forming a river cliff. On the inside, the water is slower and deposits material, forming a slip-off slope. Over time, the meander can become so tight that the river cuts through the neck, leaving an oxbow lake." },
      { type: "p", text: "A floodplain is the flat land on either side of the river in the lower course. It floods, and each flood deposits a fresh layer of silt." },
      { type: "callout", tone: "tip", text: "In a formation question, write the steps in order, and use the terms (erosion, deposition, hard rock, soft rock, overhang) in each step." },
      {
        type: "terms",
        items: [
          { id: "hydraulic-action", term: "Hydraulic action", def: "Erosion caused by the force of water pushing air into cracks in rock." },
          { id: "abrasion", term: "Abrasion", def: "Erosion caused by rocks carried by the river scraping the bed and banks." },
          { id: "deposition", term: "Deposition", def: "When a river drops the material it was carrying." },
          { id: "meander", term: "Meander", def: "A bend in a river." },
        ],
      },
    ],
    cy: [
      { type: "h", text: "Erydiad a chludo" },
      { type: "list", items: ["Gweithred hydrolig: mae grym dŵr yn gwthio aer i holltau ac yn torri craig i ffwrdd.", "Sgrafelliad: mae'r afon yn cario creigiau sy'n crafu'r gwely a'r glannau.", "Athreuliad: mae creigiau'n taro yn erbyn ei gilydd ac yn torri'n ddarnau llai a mwy crwn.", "Hydoddiant: mae peth craig yn hydoddi yn y dŵr."] },
      { type: "p", text: "Mae afon yn cario defnydd mewn pedair ffordd: tyniant (rholio clogfeini mawr ar hyd y gwely), neidio (bownsio cerrig llai), daliant (defnydd mân sy'n cael ei gario yn y dŵr) a hydoddiant (defnydd wedi'i hydoddi). Pan fydd yr afon yn colli egni, er enghraifft mewn dŵr bas neu ar du mewn tro, mae'n dyddodi ei llwyth." },
      { type: "h", text: "Tirffurfiau'r cwrs uchaf" },
      { type: "p", text: "Ger y tarddiad mae'r afon yn serth ac yn torri i lawr, sy'n ffurfio dyffrynnoedd siâp V â phennau tir cyd-gloi." },
      { type: "p", text: "Mae rhaeadr yn ffurfio lle mae afon yn llifo dros haen o graig galed ar ben craig feddalach. Mae'r graig feddal yn erydu'n gyflymach ac yn gwneud ymwthiad. Yn y pen draw mae'r ymwthiad yn cwympo, ac mae'r rhaeadr yn cilio i fyny'r afon, gan adael ceunant." },
      { type: "h", text: "Tirffurfiau'r cwrs canol ac isaf" },
      { type: "p", text: "Troadau yn yr afon yw camlesi. Ar du allan y tro, mae'r dŵr yn llifo gyflymaf ac yn erydu'r lan, gan ffurfio clogwyn afon. Ar y tu mewn, mae'r dŵr yn arafach ac yn dyddodi defnydd, gan ffurfio llethr llithro. Dros amser, gall y gamlas fynd mor dynn nes bod yr afon yn torri drwy'r gwddf, gan adael llyn pedol." },
      { type: "p", text: "Gorlifdir yw'r tir gwastad bob ochr i'r afon yn y cwrs isaf. Mae'n gorlifo, ac mae pob llifogydd yn dyddodi haen ffres o waddod." },
      { type: "callout", tone: "tip", text: "Mewn cwestiwn ffurfiant, ysgrifennwch y camau yn eu trefn, a defnyddiwch y termau (erydiad, dyddodiad, craig galed, craig feddal, ymwthiad) ym mhob cam." },
      {
        type: "terms",
        items: [
          { id: "hydraulic-action", term: "Gweithred hydrolig", def: "Erydiad a achosir gan rym dŵr yn gwthio aer i holltau mewn craig." },
          { id: "abrasion", term: "Sgrafelliad", def: "Erydiad a achosir gan greigiau a gludir gan yr afon yn crafu'r gwely a'r glannau." },
          { id: "deposition", term: "Dyddodiad", def: "Pan fydd afon yn gollwng y defnydd roedd yn ei gario." },
          { id: "meander", term: "Camlas", def: "Tro mewn afon." },
        ],
      },
    ],
  },
};

export const geographyLessons = [tectonics, rivers, ...geographyMoreLessons];

const topic = (id: string, en: string, cy: string, specNote: string, lessons: string[]): Topic => ({ id, subjectId: "geography", title: { en, cy }, specNote, lessons, planned: [] });
export const geographyTopics: Topic[] = [
  topic("geog-hazards", "Natural hazards", "Peryglon naturiol", "AQA 3.1.1", ["geog-tectonics", "geog-tropical-storms"]),
  topic("geog-landscapes", "Physical landscapes", "Tirweddau ffisegol", "AQA 3.1.2", ["geog-rivers", "geog-coasts"]),
  ...geographyMoreTopics,
];

const geographyQuestions1: Question[] = [
  {
    id: "geog-1", topicId: "geog-hazards", kind: "mcq", marks: 1,
    prompt: t("Which type of plate boundary has two plates moving apart?", "Pa fath o ffin plât sydd â dau blât yn symud oddi wrth ei gilydd?"),
    options: opts(["a", "Constructive", "Adeiladol"], ["b", "Destructive", "Dinistriol"], ["c", "Conservative", "Cadwraethol"], ["d", "Collision", "Gwrthdrawiad"]),
    answer: "a",
    explanation: t("At a constructive boundary, magma rises into the gap and makes new crust.", "Ar ffin adeiladol, mae magma yn codi i'r bwlch ac yn gwneud cramen newydd."),
  },
  {
    id: "geog-2", topicId: "geog-hazards", kind: "mcq", marks: 1,
    prompt: t("What is the epicentre of an earthquake?", "Beth yw uwchganolbwynt daeargryn?"),
    options: opts(
      ["a", "The point on the surface directly above the focus", "Y pwynt ar yr wyneb yn union uwchben y ffocws"],
      ["b", "The point underground where the earthquake starts", "Y pwynt o dan y ddaear lle mae'r daeargryn yn dechrau"],
      ["c", "The strongest shaking in the area", "Yr ysgwyd cryfaf yn yr ardal"],
      ["d", "The edge of the plate boundary", "Ymyl y ffin plât"],
    ),
    answer: "a",
    explanation: t("Option B is the focus.", "Opsiwn B yw'r ffocws."),
  },
  {
    id: "geog-3", topicId: "geog-hazards", kind: "match", marks: 3,
    prompt: t("Match each plate boundary to what happens there.", "Cysylltwch bob ffin plât â'r hyn sy'n digwydd yno."),
    pairs: [
      { id: "dest", left: t("Destructive", "Dinistriol"), right: t("A denser plate is subducted", "Mae plât dwysach yn cael ei is-ddwyn") },
      { id: "cons", left: t("Constructive", "Adeiladol"), right: t("Plates move apart and new crust forms", "Mae platiau'n symud oddi wrth ei gilydd ac mae cramen newydd yn ffurfio") },
      { id: "csv", left: t("Conservative", "Cadwraethol"), right: t("Plates slide past each other", "Mae platiau'n llithro heibio i'w gilydd") },
    ],
    explanation: t("One mark for each correct match.", "Un marc am bob pâr cywir."),
  },
  {
    id: "geog-4", topicId: "geog-hazards", kind: "written", marks: 3,
    prompt: t("Explain two ways of reducing the risk from an earthquake.", "Esboniwch ddwy ffordd o leihau'r risg o ddaeargryn."),
    markScheme: {
      en: ["A way of reducing the risk, such as earthquake-proof buildings, evacuation drills or land-use planning (1).", "A development of how it helps, such as shock absorbers letting a building sway instead of collapsing (1).", "A second way, with a developed reason (1)."],
      cy: ["Ffordd o leihau'r risg, fel adeiladau gwrth-ddaeargryn, driliau gwacáu neu gynllunio defnydd tir (1).", "Datblygiad o sut mae'n helpu, fel amsugnwyr sioc yn gadael i adeilad siglo yn lle cwympo (1).", "Ail ffordd, gyda rheswm wedi'i ddatblygu (1)."],
    },
    modelAnswer: t("Buildings can be made earthquake-proof with reinforced frames and shock absorbers, so they sway instead of collapsing and fewer people are trapped. Authorities can also run evacuation drills, so people know where to go and can reach safety quickly when shaking starts.", "Gellir gwneud adeiladau'n wrth-ddaeargryn â fframiau wedi'u hatgyfnerthu ac amsugnwyr sioc, felly maen nhw'n siglo yn lle cwympo ac mae llai o bobl yn cael eu dal. Gall awdurdodau hefyd gynnal driliau gwacáu, fel bod pobl yn gwybod ble i fynd ac yn gallu cyrraedd diogelwch yn gyflym pan fydd ysgwyd yn dechrau."),
    explanation: t("One mark for a way, one for a development, and a further mark for a second developed way.", "Un marc am ffordd, un am ddatblygiad, a marc pellach am ail ffordd wedi'i datblygu."),
  },
  {
    id: "geog-5", topicId: "geog-landscapes", kind: "mcq", marks: 1,
    prompt: t("Which river process involves rocks carried by the river scraping the bed and banks?", "Pa broses afon sy'n cynnwys creigiau a gludir gan yr afon yn crafu'r gwely a'r glannau?"),
    options: opts(["a", "Abrasion", "Sgrafelliad"], ["b", "Attrition", "Athreuliad"], ["c", "Solution", "Hydoddiant"], ["d", "Hydraulic action", "Gweithred hydrolig"]),
    answer: "a",
    explanation: t("Attrition is rocks hitting each other. Abrasion is rocks scraping the bed and banks.", "Athreuliad yw creigiau'n taro ei gilydd. Sgrafelliad yw creigiau'n crafu'r gwely a'r glannau."),
  },
  {
    id: "geog-6", topicId: "geog-landscapes", kind: "order", marks: 4,
    prompt: t("Put the stages of waterfall formation in order.", "Rhowch gamau ffurfio rhaeadr yn eu trefn."),
    items: opts(
      ["a", "River flows over hard rock on top of softer rock", "Afon yn llifo dros graig galed ar ben craig feddalach"],
      ["b", "Soft rock erodes faster, creating an overhang", "Craig feddal yn erydu'n gyflymach, gan greu ymwthiad"],
      ["c", "The overhang collapses", "Yr ymwthiad yn cwympo"],
      ["d", "The waterfall retreats upstream, leaving a gorge", "Y rhaeadr yn cilio i fyny'r afon, gan adael ceunant"],
    ),
    explanation: t("Hard rock over soft rock, undercutting, collapse, then retreat.", "Craig galed dros graig feddal, tandoriad, cwymp, yna cilio."),
  },
  {
    id: "geog-7", topicId: "geog-landscapes", kind: "mcq", marks: 1,
    prompt: t("Where does deposition happen on a meander?", "Ble mae dyddodiad yn digwydd ar gamlas?"),
    options: opts(
      ["a", "The inside of the bend, where the water is slower", "Tu mewn y tro, lle mae'r dŵr yn arafach"],
      ["b", "The outside of the bend, where the water is faster", "Tu allan y tro, lle mae'r dŵr yn gyflymach"],
      ["c", "At the source", "Wrth y tarddiad"],
      ["d", "Nowhere", "Unman"],
    ),
    answer: "a",
    explanation: t("Slow water has less energy, so it drops material and forms a slip-off slope.", "Mae gan ddŵr araf lai o egni, felly mae'n gollwng defnydd ac yn ffurfio llethr llithro."),
  },
  {
    id: "geog-8", topicId: "geog-landscapes", kind: "written", marks: 3,
    prompt: t("Explain how an oxbow lake forms.", "Esboniwch sut mae llyn pedol yn ffurfio."),
    markScheme: {
      en: ["Erosion on the outside of a meander makes the bend bigger (1).", "The neck of the meander gets narrower until the river breaks through it during a flood (1).", "Deposition seals off the old bend, leaving a lake (1)."],
      cy: ["Mae erydiad ar du allan camlas yn gwneud y tro'n fwy (1).", "Mae gwddf y gamlas yn mynd yn gulach nes bod yr afon yn torri drwyddo yn ystod llifogydd (1).", "Mae dyddodiad yn cau'r hen dro, gan adael llyn (1)."],
    },
    modelAnswer: t("Erosion on the outside of a meander makes the bend wider. The neck gets narrower until, in a flood, the river cuts through it. Deposition then seals off the old bend, which becomes an oxbow lake.", "Mae erydiad ar du allan camlas yn gwneud y tro'n lletach. Mae'r gwddf yn mynd yn gulach nes, mewn llifogydd, bod yr afon yn torri drwyddo. Yna mae dyddodiad yn cau'r hen dro, sy'n dod yn llyn pedol."),
    explanation: t("One mark for each stage.", "Un marc am bob cam."),
  },
];

export const geographyQuestions: Question[] = [...geographyQuestions1, ...geographyMoreQuestions];

const ids = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => `geog-${a + i}`);
export const geographyAssessments: Assessment[] = [
  {
    id: "geog-unit", kind: "unit", subjectId: "geography",
    title: { en: "Geography unit test", cy: "Prawf uned daearyddiaeth" },
    description: { en: "Hazards, landscapes, climate, ecosystems, urban issues, development, resources and map skills. Practice questions, not an official paper. Case study answers need your own class examples.", cy: "Peryglon, tirweddau, hinsawdd, ecosystemau, materion trefol, datblygiad, adnoddau a sgiliau mapiau. Cwestiynau ymarfer, nid papur swyddogol. Mae atebion astudiaeth achos angen enghreifftiau eich dosbarth eich hun." },
    questionIds: ids(1, 32), minutes: 55,
  },
];
