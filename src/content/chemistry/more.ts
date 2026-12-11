import type { Lesson, Question, Topic } from "@/lib/content/types";
import { opts, t } from "../helpers";

// More AQA GCSE Chemistry (8462). Practice questions are written for TUTOR, not taken from
// official papers. Welsh text is a draft awaiting teacher review.

const AQA = "aqa-gcse-chemistry";
const base = { subjectId: "chemistry", cyStatus: "draft" as const };

const states: Lesson = {
  ...base,
  id: "chem-states",
  topicId: "chem-matter",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: "4.1" }],
  quiz: ["chem-13", "chem-14", "chem-15"],
  title: { en: "States of matter and separating mixtures", cy: "Cyflyrau mater a gwahanu cymysgeddau" },
  summary: {
    en: "Particles in solids, liquids and gases, and the main ways to separate mixtures.",
    cy: "Gronynnau mewn solidau, hylifau a nwyon, a'r prif ffyrdd o wahanu cymysgeddau.",
  },
  body: {
    en: [
      { type: "h", text: "Solids, liquids and gases" },
      { type: "list", items: ["Solid: particles are held in a fixed, regular pattern and only vibrate. A solid has a fixed shape and volume.", "Liquid: particles are close together but can move past each other. A liquid has a fixed volume but takes the shape of its container.", "Gas: particles are far apart and move quickly in all directions. A gas fills its container."] },
      { type: "p", text: "Heating gives particles more energy. Melting changes a solid to a liquid, boiling (or evaporating) changes a liquid to a gas, and condensing and freezing are the reverse changes. These are physical changes, because no new substance is made and the change can be reversed." },
      { type: "h", text: "Pure substances and mixtures" },
      { type: "p", text: "In chemistry, a pure substance contains only one element or compound. It has a fixed melting point and boiling point. A mixture has two or more substances that are not chemically joined, so they can be separated by physical methods." },
      { type: "h", text: "Separation techniques" },
      { type: "list", items: ["Filtration separates an insoluble solid from a liquid, such as sand from water.", "Crystallisation gets a soluble solid from its solution: heat to evaporate some water, then leave the solution to cool so crystals form.", "Simple distillation separates a solvent from a solution, for example pure water from salt water. The liquid boils, then the vapour is cooled and condensed.", "Fractional distillation separates liquids with different boiling points, such as the parts of crude oil.", "Chromatography separates substances that dissolve in a solvent, such as the dyes in ink."] },
      { type: "h", text: "Rf values" },
      { type: "equation", text: "Rf = distance moved by the substance ÷ distance moved by the solvent" },
      { type: "example", title: "A spot moves 3.0 cm while the solvent moves 5.0 cm", steps: ["Rf = 3.0 ÷ 5.0 = 0.6."], answer: "0.6" },
      { type: "callout", tone: "exam", text: "In a chromatography method, draw the start line in pencil, not pen. Ink would dissolve and travel with the solvent." },
      {
        type: "terms",
        items: [
          { id: "mixture", term: "Mixture", def: "Two or more substances that are not chemically joined." },
          { id: "filtration", term: "Filtration", def: "Separating an insoluble solid from a liquid using filter paper." },
          { id: "distillation", term: "Distillation", def: "Separating liquids by boiling then condensing the vapour." },
          { id: "chromatography", term: "Chromatography", def: "Separating substances by how far they move through a medium with a solvent." },
        ],
      },
    ],
    cy: [
      { type: "h", text: "Solidau, hylifau a nwyon" },
      { type: "list", items: ["Solid: mae gronynnau wedi'u dal mewn patrwm sefydlog, rheolaidd ac yn dirgrynu yn unig. Mae gan solid siâp a chyfaint sefydlog.", "Hylif: mae gronynnau'n agos at ei gilydd ond yn gallu symud heibio i'w gilydd. Mae gan hylif gyfaint sefydlog ond mae'n cymryd siâp ei gynhwysydd.", "Nwy: mae gronynnau ymhell oddi wrth ei gilydd ac yn symud yn gyflym i bob cyfeiriad. Mae nwy yn llenwi ei gynhwysydd."] },
      { type: "p", text: "Mae gwresogi yn rhoi mwy o egni i ronynnau. Mae toddi yn newid solid yn hylif, mae berwi (neu anweddu) yn newid hylif yn nwy, ac mae cyddwyso a rhewi yn newidiadau gwrthdro. Newidiadau ffisegol yw'r rhain, oherwydd na wneir sylwedd newydd a bod modd gwrthdroi'r newid." },
      { type: "h", text: "Sylweddau pur a chymysgeddau" },
      { type: "p", text: "Mewn cemeg, mae sylwedd pur yn cynnwys un elfen neu un cyfansoddyn yn unig. Mae ganddo bwynt toddi a phwynt berwi sefydlog. Mae gan gymysgedd ddau sylwedd neu fwy nad ydyn nhw wedi'u huno'n gemegol, felly gellir eu gwahanu drwy ddulliau ffisegol." },
      { type: "h", text: "Technegau gwahanu" },
      { type: "list", items: ["Mae hidlo yn gwahanu solid anhydawdd oddi wrth hylif, fel tywod oddi wrth ddŵr.", "Mae crisialu yn cael solid hydawdd o'i hydoddiant: gwresogwch i anweddu peth dŵr, yna gadewch yr hydoddiant i oeri fel bod crisialau'n ffurfio.", "Mae distyllu syml yn gwahanu hydoddydd oddi wrth hydoddiant, er enghraifft dŵr pur o ddŵr hallt. Mae'r hylif yn berwi, yna caiff yr anwedd ei oeri a'i gyddwyso.", "Mae distyllu ffracsiynol yn gwahanu hylifau â phwyntiau berwi gwahanol, fel rhannau olew crai.", "Mae cromatograffaeth yn gwahanu sylweddau sy'n hydoddi mewn hydoddydd, fel y llifynnau mewn inc."] },
      { type: "h", text: "Gwerthoedd Rf" },
      { type: "equation", text: "Rf = y pellter a symudwyd gan y sylwedd ÷ y pellter a symudwyd gan yr hydoddydd" },
      { type: "example", title: "Mae smotyn yn symud 3.0 cm tra bod yr hydoddydd yn symud 5.0 cm", steps: ["Rf = 3.0 ÷ 5.0 = 0.6."], answer: "0.6" },
      { type: "callout", tone: "exam", text: "Mewn dull cromatograffaeth, tynnwch y llinell gychwyn â phensil, nid pen. Byddai inc yn hydoddi ac yn teithio gyda'r hydoddydd." },
      {
        type: "terms",
        items: [
          { id: "mixture", term: "Cymysgedd", def: "Dau sylwedd neu fwy nad ydyn nhw wedi'u huno'n gemegol." },
          { id: "filtration", term: "Hidlo", def: "Gwahanu solid anhydawdd oddi wrth hylif gan ddefnyddio papur hidlo." },
          { id: "distillation", term: "Distyllu", def: "Gwahanu hylifau drwy ferwi yna cyddwyso'r anwedd." },
          { id: "chromatography", term: "Cromatograffaeth", def: "Gwahanu sylweddau yn ôl pa mor bell maen nhw'n symud drwy gyfrwng gyda hydoddydd." },
        ],
      },
    ],
  },
};

const mass: Lesson = {
  ...base,
  id: "chem-mass",
  topicId: "chem-quant",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: "4.3" }],
  quiz: ["chem-16", "chem-17", "chem-18"],
  title: { en: "Relative formula mass and conservation of mass", cy: "Màs fformiwla cymharol a chadwraeth màs" },
  summary: {
    en: "Calculating relative formula mass and percentage by mass, and using conservation of mass in reactions.",
    cy: "Cyfrifo màs fformiwla cymharol a chanran yn ôl màs, a defnyddio cadwraeth màs mewn adweithiau.",
  },
  body: {
    en: [
      { type: "p", text: "The relative atomic mass (Ar) of an element is on the periodic table. It compares the mass of one atom with others. The relative formula mass (Mr) of a compound is the sum of the Ar values of all the atoms in its formula." },
      { type: "list", items: ["Ar values used here: H = 1, C = 12, O = 16, Na = 23, Mg = 24, Cl = 35.5, Ca = 40."] },
      { type: "example", title: "Mr of calcium carbonate, CaCO₃", steps: ["Ca = 40.", "C = 12.", "O₃ = 3 × 16 = 48.", "Total = 40 + 12 + 48 = 100."], answer: "100" },
      { type: "h", text: "Percentage by mass" },
      { type: "equation", text: "percentage of an element = (Ar × number of atoms ÷ Mr) × 100" },
      { type: "example", title: "Percentage of magnesium in MgO", steps: ["Mr of MgO = 24 + 16 = 40.", "(24 ÷ 40) × 100 = 60."], answer: "60%" },
      { type: "h", text: "Conservation of mass" },
      { type: "p", text: "No atoms are made or destroyed in a chemical reaction. So the total mass of the reactants equals the total mass of the products." },
      { type: "example", title: "10 g of calcium carbonate is heated and gives off 4.4 g of carbon dioxide", steps: ["Mass of reactant = 10 g.", "Calcium oxide left = 10 − 4.4 = 5.6 g."], answer: "5.6 g" },
      { type: "p", text: "Sometimes a reaction seems to gain or lose mass. If a metal burns in air, it gains mass because it combines with oxygen from the air. If a gas escapes from an open container, the mass seems to fall. In a sealed container, the mass stays the same." },
      { type: "callout", tone: "warning", text: "Do not add the numbers of atoms to the Ar. For H₂O, the hydrogen part is 2 × 1, not 1 + 2." },
      {
        type: "terms",
        items: [
          { id: "ar", term: "Relative atomic mass (Ar)", def: "The mass of an atom of an element compared with other atoms." },
          { id: "mr", term: "Relative formula mass (Mr)", def: "The sum of the relative atomic masses of all the atoms in a formula." },
          { id: "conservation-mass", term: "Conservation of mass", def: "The total mass of reactants equals the total mass of products." },
          { id: "reactant", term: "Reactant", def: "A substance that takes part in a chemical reaction." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae màs atomig cymharol (Ar) elfen ar y tabl cyfnodol. Mae'n cymharu màs un atom ag atomau eraill. Màs fformiwla cymharol (Mr) cyfansoddyn yw swm gwerthoedd Ar holl atomau ei fformiwla." },
      { type: "list", items: ["Gwerthoedd Ar a ddefnyddir yma: H = 1, C = 12, O = 16, Na = 23, Mg = 24, Cl = 35.5, Ca = 40."] },
      { type: "example", title: "Mr calsiwm carbonad, CaCO₃", steps: ["Ca = 40.", "C = 12.", "O₃ = 3 × 16 = 48.", "Cyfanswm = 40 + 12 + 48 = 100."], answer: "100" },
      { type: "h", text: "Canran yn ôl màs" },
      { type: "equation", text: "canran elfen = (Ar × nifer yr atomau ÷ Mr) × 100" },
      { type: "example", title: "Canran magnesiwm mewn MgO", steps: ["Mr MgO = 24 + 16 = 40.", "(24 ÷ 40) × 100 = 60."], answer: "60%" },
      { type: "h", text: "Cadwraeth màs" },
      { type: "p", text: "Ni wneir nac ni ddinistrir atomau mewn adwaith cemegol. Felly mae cyfanswm màs yr adweithyddion yn hafal i gyfanswm màs y cynhyrchion." },
      { type: "example", title: "Caiff 10 g o galsiwm carbonad ei wresogi ac mae'n rhyddhau 4.4 g o garbon deuocsid", steps: ["Màs yr adweithydd = 10 g.", "Calsiwm ocsid ar ôl = 10 − 4.4 = 5.6 g."], answer: "5.6 g" },
      { type: "p", text: "Weithiau mae adwaith yn ymddangos fel pe bai'n ennill neu'n colli màs. Os bydd metel yn llosgi mewn aer, mae'n ennill màs oherwydd ei fod yn cyfuno ag ocsigen o'r aer. Os bydd nwy yn dianc o gynhwysydd agored, mae'r màs yn ymddangos fel pe bai'n gostwng. Mewn cynhwysydd wedi'i selio, mae'r màs yn aros yr un fath." },
      { type: "callout", tone: "warning", text: "Peidiwch ag adio nifer yr atomau at yr Ar. Ar gyfer H₂O, y rhan hydrogen yw 2 × 1, nid 1 + 2." },
      {
        type: "terms",
        items: [
          { id: "ar", term: "Màs atomig cymharol (Ar)", def: "Màs atom elfen o'i gymharu ag atomau eraill." },
          { id: "mr", term: "Màs fformiwla cymharol (Mr)", def: "Swm masau atomig cymharol holl atomau fformiwla." },
          { id: "conservation-mass", term: "Cadwraeth màs", def: "Mae cyfanswm màs yr adweithyddion yn hafal i gyfanswm màs y cynhyrchion." },
          { id: "reactant", term: "Adweithydd", def: "Sylwedd sy'n cymryd rhan mewn adwaith cemegol." },
        ],
      },
    ],
  },
};

const reactivity: Lesson = {
  ...base,
  id: "chem-reactivity",
  topicId: "chem-reactions",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: "4.4" }],
  quiz: ["chem-19", "chem-20", "chem-21"],
  title: { en: "The reactivity series and extracting metals", cy: "Y gyfres adweithedd a thynnu metelau" },
  summary: {
    en: "Ordering metals by reactivity, displacement reactions, oxidation and reduction, and how metals are extracted.",
    cy: "Trefnu metelau yn ôl adweithedd, adweithiau dadleoli, ocsidiad a rhydwythiad, a sut mae metelau'n cael eu tynnu.",
  },
  body: {
    en: [
      { type: "p", text: "The reactivity series lists metals from most reactive to least reactive. A more reactive metal loses electrons more easily to form positive ions." },
      { type: "equation", text: "potassium > sodium > calcium > magnesium > aluminium > (carbon) > zinc > iron > (hydrogen) > copper" },
      { type: "h", text: "Displacement reactions" },
      { type: "p", text: "A more reactive metal displaces a less reactive metal from a solution of its compound." },
      { type: "example", title: "Zinc added to copper sulfate solution", steps: ["Zinc is more reactive than copper.", "Zinc takes the place of copper in the compound.", "zinc + copper sulfate → zinc sulfate + copper."], answer: "Copper metal forms and the blue colour of the solution fades" },
      { type: "h", text: "Oxidation and reduction" },
      { type: "p", text: "Oxidation is the gain of oxygen. Reduction is the loss of oxygen. In an ionic equation, oxidation is also loss of electrons and reduction is gain of electrons." },
      { type: "h", text: "Extracting metals" },
      { type: "p", text: "Most metals are found in ores as compounds, usually oxides. The method depends on where the metal sits in the reactivity series." },
      { type: "list", items: ["Metals less reactive than carbon, such as iron, are extracted by heating the oxide with carbon. The carbon takes the oxygen, so the metal oxide is reduced.", "Metals more reactive than carbon, such as aluminium, cannot be reduced by carbon. They are extracted by electrolysis, which uses a lot of energy and so costs more.", "Very unreactive metals such as gold are found as the metal itself."] },
      { type: "example", title: "Extracting iron", steps: ["iron oxide + carbon → iron + carbon dioxide.", "Carbon gains oxygen, so it is oxidised. Iron oxide loses oxygen, so it is reduced."], answer: "Iron oxide is reduced and carbon is oxidised" },
      { type: "callout", tone: "exam", text: "Carbon sits between aluminium and zinc in the series. That is why it can extract zinc and iron but not aluminium." },
      {
        type: "terms",
        items: [
          { id: "reactivity-series", term: "Reactivity series", def: "A list of metals in order of how readily they react." },
          { id: "displacement", term: "Displacement", def: "A reaction where a more reactive element takes the place of a less reactive one in a compound." },
          { id: "oxidation", term: "Oxidation", def: "The gain of oxygen, or the loss of electrons." },
          { id: "reduction", term: "Reduction", def: "The loss of oxygen, or the gain of electrons." },
          { id: "ore", term: "Ore", def: "A rock that contains enough of a metal compound to be worth extracting." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae'r gyfres adweithedd yn rhestru metelau o'r mwyaf adweithiol i'r lleiaf adweithiol. Mae metel mwy adweithiol yn colli electronau'n haws i ffurfio ïonau positif." },
      { type: "equation", text: "potasiwm > sodiwm > calsiwm > magnesiwm > alwminiwm > (carbon) > sinc > haearn > (hydrogen) > copr" },
      { type: "h", text: "Adweithiau dadleoli" },
      { type: "p", text: "Mae metel mwy adweithiol yn dadleoli metel llai adweithiol o hydoddiant ei gyfansoddyn." },
      { type: "example", title: "Ychwanegu sinc at hydoddiant copr sylffad", steps: ["Mae sinc yn fwy adweithiol na chopr.", "Mae sinc yn cymryd lle copr yn y cyfansoddyn.", "sinc + copr sylffad → sinc sylffad + copr."], answer: "Mae metel copr yn ffurfio ac mae lliw glas yr hydoddiant yn pylu" },
      { type: "h", text: "Ocsidiad a rhydwythiad" },
      { type: "p", text: "Ocsidiad yw ennill ocsigen. Rhydwythiad yw colli ocsigen. Mewn hafaliad ïonig, ocsidiad hefyd yw colli electronau a rhydwythiad yw ennill electronau." },
      { type: "h", text: "Tynnu metelau" },
      { type: "p", text: "Mae'r rhan fwyaf o fetelau i'w cael mewn mwynau fel cyfansoddion, ocsidau fel arfer. Mae'r dull yn dibynnu ar le mae'r metel yn eistedd yn y gyfres adweithedd." },
      { type: "list", items: ["Caiff metelau llai adweithiol na charbon, fel haearn, eu tynnu drwy wresogi'r ocsid gyda charbon. Mae'r carbon yn cymryd yr ocsigen, felly mae'r ocsid metel yn cael ei rydwytho.", "Does dim modd i garbon rydwytho metelau mwy adweithiol na charbon, fel alwminiwm. Caiff y rhain eu tynnu drwy electrolysis, sy'n defnyddio llawer o egni ac felly'n costio mwy.", "Mae metelau anadweithiol iawn fel aur i'w cael fel y metel ei hun."] },
      { type: "example", title: "Tynnu haearn", steps: ["haearn ocsid + carbon → haearn + carbon deuocsid.", "Mae carbon yn ennill ocsigen, felly mae'n cael ei ocsidio. Mae haearn ocsid yn colli ocsigen, felly mae'n cael ei rydwytho."], answer: "Caiff haearn ocsid ei rydwytho a chaiff carbon ei ocsidio" },
      { type: "callout", tone: "exam", text: "Mae carbon yn eistedd rhwng alwminiwm a sinc yn y gyfres. Dyna pam y gall dynnu sinc a haearn ond nid alwminiwm." },
      {
        type: "terms",
        items: [
          { id: "reactivity-series", term: "Cyfres adweithedd", def: "Rhestr o fetelau yn nhrefn pa mor rhwydd maen nhw'n adweithio." },
          { id: "displacement", term: "Dadleoli", def: "Adwaith lle mae elfen fwy adweithiol yn cymryd lle un llai adweithiol mewn cyfansoddyn." },
          { id: "oxidation", term: "Ocsidiad", def: "Ennill ocsigen, neu golli electronau." },
          { id: "reduction", term: "Rhydwythiad", def: "Colli ocsigen, neu ennill electronau." },
          { id: "ore", term: "Mwyn", def: "Craig sy'n cynnwys digon o gyfansoddyn metel i fod yn werth ei dynnu." },
        ],
      },
    ],
  },
};

const electrolysis: Lesson = {
  ...base,
  id: "chem-electrolysis",
  topicId: "chem-reactions",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: "4.4" }],
  quiz: ["chem-22", "chem-23", "chem-24"],
  title: { en: "Electrolysis", cy: "Electrolysis" },
  summary: {
    en: "Splitting ionic compounds with electricity, what forms at each electrode, and extracting aluminium.",
    cy: "Hollti cyfansoddion ïonig â thrydan, beth sy'n ffurfio ar bob electrod, a thynnu alwminiwm.",
  },
  body: {
    en: [
      { type: "p", text: "Electrolysis uses an electric current to break down an ionic compound. The compound must be molten or dissolved, so the ions are free to move. It is then called the electrolyte." },
      { type: "list", items: ["The cathode is the negative electrode. Positive ions (cations) move to it and gain electrons. This is reduction.", "The anode is the positive electrode. Negative ions (anions) move to it and lose electrons. This is oxidation."] },
      { type: "h", text: "Molten compounds" },
      { type: "p", text: "In molten lead bromide, lead ions go to the cathode and form lead metal. Bromide ions go to the anode and form bromine gas." },
      { type: "h", text: "Aqueous solutions" },
      { type: "p", text: "Water also makes ions, H⁺ and OH⁻, so there is a choice at each electrode." },
      { type: "list", items: ["At the cathode, hydrogen forms if the metal is more reactive than hydrogen. If the metal is less reactive, the metal forms.", "At the anode, oxygen forms from the hydroxide ions, unless the solution contains a halide ion such as chloride, in which case the halogen forms."] },
      { type: "example", title: "Electrolysis of sodium chloride solution", steps: ["Sodium is more reactive than hydrogen, so hydrogen forms at the cathode.", "Chloride ions are a halide, so chlorine forms at the anode.", "Sodium hydroxide is left in the solution."], answer: "Hydrogen at the cathode, chlorine at the anode" },
      { type: "h", text: "Extracting aluminium" },
      { type: "p", text: "Aluminium is more reactive than carbon, so it is extracted from aluminium oxide by electrolysis. The oxide has a very high melting point, so it is dissolved in molten cryolite, which lowers the temperature needed and saves energy. Aluminium forms at the cathode. Oxygen forms at the carbon anodes, and the anodes slowly burn away, so they need to be replaced." },
      { type: "callout", tone: "tip", text: "To remember the electrodes, use PANIC: Positive Anode, Negative Is Cathode." },
      {
        type: "terms",
        items: [
          { id: "electrolyte", term: "Electrolyte", def: "A molten or dissolved ionic compound that conducts electricity and is broken down by it." },
          { id: "cathode", term: "Cathode", def: "The negative electrode, where positive ions gain electrons." },
          { id: "anode", term: "Anode", def: "The positive electrode, where negative ions lose electrons." },
          { id: "cryolite", term: "Cryolite", def: "A compound used to lower the melting point of aluminium oxide." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae electrolysis yn defnyddio cerrynt trydan i dorri cyfansoddyn ïonig i lawr. Rhaid i'r cyfansoddyn fod wedi toddi neu wedi'i hydoddi, fel bod yr ïonau'n rhydd i symud. Yna fe'i gelwir yn electrolyt." },
      { type: "list", items: ["Y catod yw'r electrod negatif. Mae ïonau positif (catïonau) yn symud ato ac yn ennill electronau. Rhydwythiad yw hyn.", "Yr anod yw'r electrod positif. Mae ïonau negatif (anïonau) yn symud ato ac yn colli electronau. Ocsidiad yw hyn."] },
      { type: "h", text: "Cyfansoddion tawdd" },
      { type: "p", text: "Mewn plwm bromid tawdd, mae ïonau plwm yn mynd i'r catod ac yn ffurfio metel plwm. Mae ïonau bromid yn mynd i'r anod ac yn ffurfio nwy bromin." },
      { type: "h", text: "Hydoddiannau dyfrllyd" },
      { type: "p", text: "Mae dŵr hefyd yn gwneud ïonau, H⁺ ac OH⁻, felly mae dewis ar bob electrod." },
      { type: "list", items: ["Wrth y catod, mae hydrogen yn ffurfio os yw'r metel yn fwy adweithiol na hydrogen. Os yw'r metel yn llai adweithiol, mae'r metel yn ffurfio.", "Wrth yr anod, mae ocsigen yn ffurfio o'r ïonau hydrocsid, oni bai bod yr hydoddiant yn cynnwys ïon halid fel clorid, ac yn yr achos hwnnw mae'r halogen yn ffurfio."] },
      { type: "example", title: "Electrolysis hydoddiant sodiwm clorid", steps: ["Mae sodiwm yn fwy adweithiol na hydrogen, felly mae hydrogen yn ffurfio wrth y catod.", "Mae ïonau clorid yn halid, felly mae clorin yn ffurfio wrth yr anod.", "Mae sodiwm hydrocsid yn weddill yn yr hydoddiant."], answer: "Hydrogen wrth y catod, clorin wrth yr anod" },
      { type: "h", text: "Tynnu alwminiwm" },
      { type: "p", text: "Mae alwminiwm yn fwy adweithiol na charbon, felly caiff ei dynnu o alwminiwm ocsid drwy electrolysis. Mae gan yr ocsid bwynt toddi uchel iawn, felly caiff ei hydoddi mewn cryolit tawdd, sy'n gostwng y tymheredd sydd ei angen ac yn arbed egni. Mae alwminiwm yn ffurfio wrth y catod. Mae ocsigen yn ffurfio wrth yr anodau carbon, ac mae'r anodau'n llosgi'n araf, felly mae angen eu newid." },
      { type: "callout", tone: "tip", text: "I gofio'r electrodau, defnyddiwch PANIC yn Saesneg: Positive Anode, Negative Is Cathode (anod positif, catod negatif)." },
      {
        type: "terms",
        items: [
          { id: "electrolyte", term: "Electrolyt", def: "Cyfansoddyn ïonig tawdd neu hydoddedig sy'n dargludo trydan ac yn cael ei dorri i lawr ganddo." },
          { id: "cathode", term: "Catod", def: "Yr electrod negatif, lle mae ïonau positif yn ennill electronau." },
          { id: "anode", term: "Anod", def: "Yr electrod positif, lle mae ïonau negatif yn colli electronau." },
          { id: "cryolite", term: "Cryolit", def: "Cyfansoddyn a ddefnyddir i ostwng pwynt toddi alwminiwm ocsid." },
        ],
      },
    ],
  },
};

const energyChanges: Lesson = {
  ...base,
  id: "chem-energy-changes",
  topicId: "chem-energy",
  minutes: 8,
  specRefs: [{ qualificationId: AQA, ref: "4.5" }],
  quiz: ["chem-25", "chem-26", "chem-27"],
  title: { en: "Exothermic and endothermic reactions", cy: "Adweithiau alldermig ac endothermig" },
  summary: {
    en: "Energy transfer to and from the surroundings, and what reaction profiles show.",
    cy: "Trosglwyddo egni i'r amgylchedd ac oddi wrtho, a beth mae proffiliau adwaith yn ei ddangos.",
  },
  body: {
    en: [
      { type: "p", text: "Energy is conserved in a chemical reaction. It is transferred between the reacting chemicals and the surroundings." },
      { type: "list", items: ["An exothermic reaction gives out energy to the surroundings, so the temperature of the surroundings rises. Examples: combustion, neutralisation, many oxidation reactions, hand warmers.", "An endothermic reaction takes in energy from the surroundings, so the temperature of the surroundings falls. Examples: thermal decomposition, the reaction of citric acid with sodium hydrogencarbonate, some sports injury packs."] },
      { type: "h", text: "Reaction profiles" },
      { type: "p", text: "A reaction profile is a graph of energy against the progress of a reaction." },
      { type: "list", items: ["In an exothermic reaction, the products are at a lower energy than the reactants.", "In an endothermic reaction, the products are at a higher energy than the reactants.", "The activation energy is the minimum energy the particles need to collide and react. It is shown as the hump on the graph."] },
      { type: "h", text: "Bond energy" },
      { type: "p", text: "Breaking bonds takes in energy (endothermic). Making bonds releases energy (exothermic). If more energy is released making the new bonds than is needed to break the old ones, the reaction is exothermic overall." },
      { type: "callout", tone: "warning", text: "Do not say 'heat is produced' without saying where it goes. Say that energy is transferred to the surroundings, and that the temperature of the surroundings rises." },
      {
        type: "terms",
        items: [
          { id: "exothermic", term: "Exothermic", def: "A reaction that transfers energy to the surroundings." },
          { id: "endothermic", term: "Endothermic", def: "A reaction that takes in energy from the surroundings." },
          { id: "activation-energy", term: "Activation energy", def: "The minimum energy particles need to react when they collide." },
          { id: "surroundings", term: "Surroundings", def: "Everything outside the reacting chemicals, such as the air and the container." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Caiff egni ei gadw mewn adwaith cemegol. Mae'n cael ei drosglwyddo rhwng y cemegau sy'n adweithio a'r amgylchedd." },
      { type: "list", items: ["Mae adwaith alldermig yn rhoi egni allan i'r amgylchedd, felly mae tymheredd yr amgylchedd yn codi. Enghreifftiau: hylosgi, niwtraleiddio, llawer o adweithiau ocsidio, cynheswyr dwylo.", "Mae adwaith endothermig yn cymryd egni i mewn o'r amgylchedd, felly mae tymheredd yr amgylchedd yn gostwng. Enghreifftiau: dadelfeniad thermol, adwaith asid sitrig â sodiwm hydrogencarbonad, rhai pecynnau anafiadau chwaraeon."] },
      { type: "h", text: "Proffiliau adwaith" },
      { type: "p", text: "Graff o egni yn erbyn cynnydd adwaith yw proffil adwaith." },
      { type: "list", items: ["Mewn adwaith alldermig, mae'r cynhyrchion ar egni is na'r adweithyddion.", "Mewn adwaith endothermig, mae'r cynhyrchion ar egni uwch na'r adweithyddion.", "Yr egni actifadu yw'r egni lleiaf sydd ei angen ar y gronynnau i wrthdaro ac adweithio. Fe'i dangosir fel y gostyngiad ar y graff."] },
      { type: "h", text: "Egni bondiau" },
      { type: "p", text: "Mae torri bondiau yn cymryd egni i mewn (endothermig). Mae gwneud bondiau yn rhyddhau egni (alldermig). Os caiff mwy o egni ei ryddhau wrth wneud y bondiau newydd nag sydd ei angen i dorri'r hen rai, mae'r adwaith yn alldermig yn gyffredinol." },
      { type: "callout", tone: "warning", text: "Peidiwch â dweud 'cynhyrchir gwres' heb ddweud i ble mae'n mynd. Dywedwch fod egni'n cael ei drosglwyddo i'r amgylchedd, a bod tymheredd yr amgylchedd yn codi." },
      {
        type: "terms",
        items: [
          { id: "exothermic", term: "Alldermig", def: "Adwaith sy'n trosglwyddo egni i'r amgylchedd." },
          { id: "endothermic", term: "Endothermig", def: "Adwaith sy'n cymryd egni i mewn o'r amgylchedd." },
          { id: "activation-energy", term: "Egni actifadu", def: "Yr egni lleiaf sydd ei angen ar ronynnau i adweithio pan fyddan nhw'n gwrthdaro." },
          { id: "surroundings", term: "Amgylchedd", def: "Popeth y tu allan i'r cemegau sy'n adweithio, fel yr aer a'r cynhwysydd." },
        ],
      },
    ],
  },
};

const rates: Lesson = {
  ...base,
  id: "chem-rates",
  topicId: "chem-rate",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: "4.6" }],
  quiz: ["chem-28", "chem-29", "chem-30"],
  title: { en: "Rates of reaction", cy: "Cyfraddau adwaith" },
  summary: {
    en: "What changes how fast a reaction goes, collision theory, catalysts and calculating a mean rate.",
    cy: "Beth sy'n newid pa mor gyflym mae adwaith yn mynd, damcaniaeth gwrthdrawiad, catalyddion a chyfrifo cyfradd gymedrig.",
  },
  body: {
    en: [
      { type: "p", text: "The rate of a reaction is how fast reactants are used up or products are made. A reaction can only happen when particles collide with enough energy. This is collision theory." },
      { type: "h", text: "Factors that change the rate" },
      { type: "list", items: ["Temperature: a higher temperature makes particles move faster. They collide more often, and more of the collisions have enough energy to react.", "Concentration (or pressure in gases): more particles in the same volume means more frequent collisions.", "Surface area: breaking a solid into smaller pieces exposes more particles, so there are more collisions each second. Powders react faster than lumps.", "A catalyst: it speeds up a reaction without being used up. It gives the reaction a different pathway with a lower activation energy."] },
      { type: "h", text: "Measuring the rate" },
      { type: "list", items: ["Measure the volume of gas given off over time, with a gas syringe.", "Measure the loss of mass as gas escapes, on a balance.", "Time how long it takes for a cloudy precipitate to hide a cross under the flask."] },
      { type: "equation", text: "mean rate = amount of product made (or reactant used) ÷ time taken" },
      { type: "example", title: "60 cm³ of gas is collected in 30 s", steps: ["Mean rate = 60 ÷ 30 = 2."], answer: "2 cm³/s" },
      { type: "h", text: "Reading a rate graph" },
      { type: "p", text: "On a graph of product against time, the gradient shows the rate. A steep line means a fast reaction. The line levels off when one reactant has run out." },
      { type: "callout", tone: "exam", text: "In an explanation, link the factor to collisions: 'more frequent collisions' or 'a greater proportion of collisions with enough energy'. Saying the particles 'move faster' alone does not get the mark." },
      {
        type: "terms",
        items: [
          { id: "rate", term: "Rate of reaction", def: "How fast reactants are used up or products are made." },
          { id: "collision-theory", term: "Collision theory", def: "Reactions happen when particles collide with enough energy." },
          { id: "catalyst", term: "Catalyst", def: "A substance that speeds up a reaction without being used up." },
          { id: "surface-area", term: "Surface area", def: "The total area of a solid that is exposed and able to react." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Cyfradd adwaith yw pa mor gyflym mae adweithyddion yn cael eu defnyddio neu gynhyrchion yn cael eu gwneud. Dim ond pan fydd gronynnau'n gwrthdaro â digon o egni y gall adwaith ddigwydd. Dyma ddamcaniaeth gwrthdrawiad." },
      { type: "h", text: "Ffactorau sy'n newid y gyfradd" },
      { type: "list", items: ["Tymheredd: mae tymheredd uwch yn gwneud i ronynnau symud yn gyflymach. Maen nhw'n gwrthdaro'n amlach, ac mae gan fwy o'r gwrthdrawiadau ddigon o egni i adweithio.", "Crynodiad (neu bwysedd mewn nwyon): mae mwy o ronynnau yn yr un cyfaint yn golygu gwrthdrawiadau amlach.", "Arwynebedd arwyneb: mae torri solid yn ddarnau llai yn dinoethi mwy o ronynnau, felly mae mwy o wrthdrawiadau bob eiliad. Mae powdrau'n adweithio'n gyflymach na lympiau.", "Catalydd: mae'n cyflymu adwaith heb gael ei ddefnyddio. Mae'n rhoi llwybr gwahanol i'r adwaith ag egni actifadu is."] },
      { type: "h", text: "Mesur y gyfradd" },
      { type: "list", items: ["Mesurwch gyfaint y nwy a ryddheir dros amser, â chwistrell nwy.", "Mesurwch y golled màs wrth i nwy ddianc, ar glorian.", "Amserwch pa mor hir mae gwaddod cymylog yn ei gymryd i guddio croes o dan y fflasg."] },
      { type: "equation", text: "cyfradd gymedrig = faint o gynnyrch a wnaed (neu adweithydd a ddefnyddiwyd) ÷ amser a gymerwyd" },
      { type: "example", title: "Caiff 60 cm³ o nwy ei gasglu mewn 30 s", steps: ["Cyfradd gymedrig = 60 ÷ 30 = 2."], answer: "2 cm³/s" },
      { type: "h", text: "Darllen graff cyfradd" },
      { type: "p", text: "Ar graff o gynnyrch yn erbyn amser, mae'r graddiant yn dangos y gyfradd. Mae llinell serth yn golygu adwaith cyflym. Mae'r llinell yn gwastatáu pan fydd un adweithydd wedi rhedeg allan." },
      { type: "callout", tone: "exam", text: "Mewn esboniad, cysylltwch y ffactor â gwrthdrawiadau: 'gwrthdrawiadau amlach' neu 'cyfran fwy o wrthdrawiadau â digon o egni'. Dydy dweud bod y gronynnau'n 'symud yn gyflymach' yn unig ddim yn ennill y marc." },
      {
        type: "terms",
        items: [
          { id: "rate", term: "Cyfradd adwaith", def: "Pa mor gyflym mae adweithyddion yn cael eu defnyddio neu gynhyrchion yn cael eu gwneud." },
          { id: "collision-theory", term: "Damcaniaeth gwrthdrawiad", def: "Mae adweithiau'n digwydd pan fydd gronynnau'n gwrthdaro â digon o egni." },
          { id: "catalyst", term: "Catalydd", def: "Sylwedd sy'n cyflymu adwaith heb gael ei ddefnyddio." },
          { id: "surface-area", term: "Arwynebedd arwyneb", def: "Cyfanswm arwynebedd solid sydd wedi'i ddinoethi ac yn gallu adweithio." },
        ],
      },
    ],
  },
};

const hydrocarbons: Lesson = {
  ...base,
  id: "chem-hydrocarbons",
  topicId: "chem-organic",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: "4.7" }],
  quiz: ["chem-31", "chem-32", "chem-33"],
  title: { en: "Crude oil, alkanes and alkenes", cy: "Olew crai, alcanau ac alcenau" },
  summary: {
    en: "Fractional distillation of crude oil, the alkane family, cracking, and how to test for alkenes.",
    cy: "Distyllu ffracsiynol olew crai, y teulu alcanau, cracio, a sut i brofi am alcenau.",
  },
  body: {
    en: [
      { type: "p", text: "Crude oil is a mixture of many hydrocarbons, which are compounds made of only hydrogen and carbon. It formed over millions of years from the remains of ancient marine organisms, so it is a finite resource." },
      { type: "h", text: "Fractional distillation" },
      { type: "p", text: "Crude oil is heated and the vapour enters a fractionating column, which is hot at the bottom and cooler at the top. Each fraction is a group of hydrocarbons with similar boiling points, and each condenses at a different height." },
      { type: "list", items: ["Short molecules have low boiling points, are very flammable and not very viscous. They collect near the top.", "Long molecules have high boiling points, are less flammable and are thick and sticky. They collect near the bottom."] },
      { type: "h", text: "Alkanes" },
      { type: "p", text: "Alkanes are saturated hydrocarbons, which means they only have single carbon-carbon bonds. Their general formula is CₙH₂ₙ₊₂. The first four are methane (CH₄), ethane (C₂H₆), propane (C₃H₈) and butane (C₄H₁₀)." },
      { type: "p", text: "When a hydrocarbon burns completely in plenty of oxygen, it makes carbon dioxide and water. Incomplete combustion makes carbon monoxide, a toxic gas, and soot." },
      { type: "h", text: "Cracking and alkenes" },
      { type: "p", text: "There is more demand for short hydrocarbons than crude oil supplies. Cracking breaks long alkanes into shorter, more useful molecules, using heat and a catalyst or steam. Cracking makes alkanes and alkenes." },
      { type: "p", text: "Alkenes are unsaturated hydrocarbons, because they have a carbon-carbon double bond. Their general formula is CₙH₂ₙ. Ethene is C₂H₄. Alkenes are more reactive than alkanes and are used to make polymers." },
      { type: "example", title: "Testing for an alkene", steps: ["Add orange bromine water to the sample and shake.", "An alkene reacts with the bromine and turns the bromine water colourless.", "An alkane does not react, so the water stays orange."], answer: "Bromine water goes from orange to colourless with an alkene" },
      { type: "callout", tone: "tip", text: "To get the alkane formula, double the carbons and add 2. Propane has 3 carbons, so 6 + 2 = 8 hydrogens, giving C₃H₈." },
      {
        type: "terms",
        items: [
          { id: "hydrocarbon", term: "Hydrocarbon", def: "A compound containing only hydrogen and carbon atoms." },
          { id: "saturated", term: "Saturated", def: "Having only single bonds between carbon atoms." },
          { id: "cracking", term: "Cracking", def: "Breaking long hydrocarbon molecules into shorter ones." },
          { id: "alkene", term: "Alkene", def: "A hydrocarbon with a carbon-carbon double bond." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae olew crai yn gymysgedd o lawer o hydrocarbonau, sef cyfansoddion sydd wedi'u gwneud o hydrogen a charbon yn unig. Fe ffurfiodd dros filiynau o flynyddoedd o weddillion organebau morol hynafol, felly mae'n adnodd cyfyngedig." },
      { type: "h", text: "Distyllu ffracsiynol" },
      { type: "p", text: "Caiff olew crai ei wresogi ac mae'r anwedd yn mynd i golofn ffracsiynu, sy'n boeth ar y gwaelod ac yn oerach ar y top. Mae pob ffracsiwn yn grŵp o hydrocarbonau â phwyntiau berwi tebyg, ac mae pob un yn cyddwyso ar uchder gwahanol." },
      { type: "list", items: ["Mae gan foleciwlau byr bwyntiau berwi isel, maen nhw'n fflamadwy iawn ac nid yn gludiog iawn. Maen nhw'n casglu ger y top.", "Mae gan foleciwlau hir bwyntiau berwi uchel, maen nhw'n llai fflamadwy ac yn drwchus ac yn ludiog. Maen nhw'n casglu ger y gwaelod."] },
      { type: "h", text: "Alcanau" },
      { type: "p", text: "Hydrocarbonau dirlawn yw alcanau, sy'n golygu mai dim ond bondiau sengl carbon-carbon sydd ganddyn nhw. Eu fformiwla gyffredinol yw CₙH₂ₙ₊₂. Y pedwar cyntaf yw methan (CH₄), ethan (C₂H₆), propan (C₃H₈) a bwtan (C₄H₁₀)." },
      { type: "p", text: "Pan fydd hydrocarbon yn llosgi'n llwyr mewn digon o ocsigen, mae'n gwneud carbon deuocsid a dŵr. Mae hylosgiad anghyflawn yn gwneud carbon monocsid, nwy gwenwynig, a huddygl." },
      { type: "h", text: "Cracio ac alcenau" },
      { type: "p", text: "Mae mwy o alw am hydrocarbonau byr nag y mae olew crai yn ei gyflenwi. Mae cracio yn torri alcanau hir yn foleciwlau byrrach, mwy defnyddiol, gan ddefnyddio gwres a chatalydd neu stêm. Mae cracio yn gwneud alcanau ac alcenau." },
      { type: "p", text: "Hydrocarbonau annirlawn yw alcenau, oherwydd bod ganddyn nhw fond dwbl carbon-carbon. Eu fformiwla gyffredinol yw CₙH₂ₙ. Ethen yw C₂H₄. Mae alcenau'n fwy adweithiol nag alcanau ac yn cael eu defnyddio i wneud polymerau." },
      { type: "example", title: "Profi am alcen", steps: ["Ychwanegwch ddŵr bromin oren at y sampl a'i ysgwyd.", "Mae alcen yn adweithio â'r bromin ac yn troi'r dŵr bromin yn ddi-liw.", "Dydy alcan ddim yn adweithio, felly mae'r dŵr yn aros yn oren."], answer: "Mae dŵr bromin yn mynd o oren i ddi-liw gydag alcen" },
      { type: "callout", tone: "tip", text: "I gael fformiwla alcan, dyblwch y carbonau ac adiwch 2. Mae gan bropan 3 charbon, felly 6 + 2 = 8 hydrogen, gan roi C₃H₈." },
      {
        type: "terms",
        items: [
          { id: "hydrocarbon", term: "Hydrocarbon", def: "Cyfansoddyn sy'n cynnwys atomau hydrogen a charbon yn unig." },
          { id: "saturated", term: "Dirlawn", def: "Â bondiau sengl yn unig rhwng atomau carbon." },
          { id: "cracking", term: "Cracio", def: "Torri moleciwlau hydrocarbon hir yn rhai byrrach." },
          { id: "alkene", term: "Alcen", def: "Hydrocarbon â bond dwbl carbon-carbon." },
        ],
      },
    ],
  },
};

export const chemistryMoreLessons = [states, mass, reactivity, electrolysis, energyChanges, rates, hydrocarbons];

const topic = (id: string, en: string, cy: string, specNote: string, lessons: string[]): Topic => ({ id, subjectId: "chemistry", title: { en, cy }, specNote, lessons, planned: [] });
export const chemistryMoreTopics: Topic[] = [
  topic("chem-matter", "States of matter and mixtures", "Cyflyrau mater a chymysgeddau", "AQA 4.1", ["chem-states"]),
  topic("chem-quant", "Quantitative chemistry", "Cemeg feintiol", "AQA 4.3", ["chem-mass"]),
  topic("chem-energy", "Energy changes", "Newidiadau egni", "AQA 4.5", ["chem-energy-changes"]),
  topic("chem-rate", "Rate of reaction", "Cyfradd adwaith", "AQA 4.6", ["chem-rates"]),
  topic("chem-organic", "Organic chemistry", "Cemeg organig", "AQA 4.7", ["chem-hydrocarbons"]),
];

export const chemistryMoreQuestions: Question[] = [
  {
    id: "chem-13", topicId: "chem-matter", kind: "mcq", marks: 1,
    prompt: t("Which method gets solid salt crystals from a salt solution?", "Pa ddull sy'n cael crisialau halen solet o hydoddiant halen?"),
    options: opts(["a", "Crystallisation", "Crisialu"], ["b", "Filtration", "Hidlo"], ["c", "Chromatography", "Cromatograffaeth"], ["d", "Fractional distillation", "Distyllu ffracsiynol"]),
    answer: "a",
    explanation: t("Evaporate some of the water, then cool the solution so crystals form. Filtration only removes insoluble solids.", "Anweddwch beth o'r dŵr, yna oerwch yr hydoddiant fel bod crisialau'n ffurfio. Dim ond solidau anhydawdd mae hidlo yn eu tynnu."),
  },
  {
    id: "chem-14", topicId: "chem-matter", kind: "numeric", marks: 2,
    prompt: t("In chromatography, a spot moves 3.0 cm and the solvent moves 5.0 cm. Calculate the Rf value.", "Mewn cromatograffaeth, mae smotyn yn symud 3.0 cm ac mae'r hydoddydd yn symud 5.0 cm. Cyfrifwch y gwerth Rf."),
    answer: 0.6, tolerance: 0.001,
    explanation: t("Rf = 3.0 ÷ 5.0 = 0.6. An Rf value has no units.", "Rf = 3.0 ÷ 5.0 = 0.6. Does gan werth Rf ddim unedau."),
  },
  {
    id: "chem-15", topicId: "chem-matter", kind: "mcq", marks: 1,
    prompt: t("Which method separates liquids that have different boiling points?", "Pa ddull sy'n gwahanu hylifau â phwyntiau berwi gwahanol?"),
    options: opts(["a", "Fractional distillation", "Distyllu ffracsiynol"], ["b", "Filtration", "Hidlo"], ["c", "Crystallisation", "Crisialu"], ["d", "Decanting", "Arllwys i ffwrdd"]),
    answer: "a",
    explanation: t("Each liquid boils off at its own temperature, so they can be collected separately.", "Mae pob hylif yn berwi i ffwrdd ar ei dymheredd ei hun, felly gellir eu casglu ar wahân."),
  },
  {
    id: "chem-16", topicId: "chem-quant", kind: "numeric", marks: 2,
    prompt: t("Calculate the relative formula mass (Mr) of CaCO₃. (Ar: Ca = 40, C = 12, O = 16)", "Cyfrifwch fàs fformiwla cymharol (Mr) CaCO₃. (Ar: Ca = 40, C = 12, O = 16)"),
    answer: 100, tolerance: 0,
    explanation: t("40 + 12 + (3 × 16) = 100.", "40 + 12 + (3 × 16) = 100."),
  },
  {
    id: "chem-17", topicId: "chem-quant", kind: "numeric", marks: 2,
    prompt: t("What is the percentage by mass of magnesium in MgO? (Ar: Mg = 24, O = 16)", "Beth yw canran magnesiwm yn ôl màs yn MgO? (Ar: Mg = 24, O = 16)"),
    answer: 60, tolerance: 0.1, unit: t("%", "%"),
    explanation: t("Mr of MgO = 40. (24 ÷ 40) × 100 = 60.", "Mr MgO = 40. (24 ÷ 40) × 100 = 60."),
  },
  {
    id: "chem-18", topicId: "chem-quant", kind: "numeric", marks: 2,
    prompt: t("10 g of calcium carbonate is heated and gives off 4.4 g of carbon dioxide. What mass of solid is left, in grams?", "Caiff 10 g o galsiwm carbonad ei wresogi ac mae'n rhyddhau 4.4 g o garbon deuocsid. Faint o fàs o solid sydd ar ôl, mewn gramau?"),
    answer: 5.6, tolerance: 0.01, unit: t("g", "g"),
    explanation: t("Mass is conserved, so the solid left is 10 − 4.4 = 5.6 g.", "Mae màs yn cael ei gadw, felly'r solid sydd ar ôl yw 10 − 4.4 = 5.6 g."),
  },
  {
    id: "chem-19", topicId: "chem-reactions", kind: "mcq", marks: 1,
    prompt: t("Which metal can be extracted from its oxide by heating with carbon?", "Pa fetel y gellir ei dynnu o'i ocsid drwy wresogi gyda charbon?"),
    options: opts(["a", "Iron", "Haearn"], ["b", "Aluminium", "Alwminiwm"], ["c", "Sodium", "Sodiwm"], ["d", "Potassium", "Potasiwm"]),
    answer: "a",
    explanation: t("Iron is less reactive than carbon. The other metals are more reactive than carbon, so they need electrolysis.", "Mae haearn yn llai adweithiol na charbon. Mae'r metelau eraill yn fwy adweithiol na charbon, felly mae angen electrolysis arnyn nhw."),
  },
  {
    id: "chem-20", topicId: "chem-reactions", kind: "mcq", marks: 2,
    prompt: t("Zinc is added to copper sulfate solution. What is formed?", "Caiff sinc ei ychwanegu at hydoddiant copr sylffad. Beth sy'n cael ei ffurfio?"),
    options: opts(
      ["a", "Zinc sulfate and copper", "Sinc sylffad a chopr"],
      ["b", "Copper sulfate and zinc", "Copr sylffad a sinc"],
      ["c", "Zinc oxide and sulfur", "Sinc ocsid a sylffwr"],
      ["d", "Nothing, as there is no reaction", "Dim byd, gan nad oes adwaith"],
    ),
    answer: "a",
    explanation: t("Zinc is more reactive than copper, so it displaces it from the solution.", "Mae sinc yn fwy adweithiol na chopr, felly mae'n ei ddadleoli o'r hydoddiant."),
  },
  {
    id: "chem-21", topicId: "chem-reactions", kind: "order", marks: 3,
    prompt: t("Put these metals in order of reactivity, most reactive first.", "Rhowch y metelau hyn yn nhrefn adweithedd, y mwyaf adweithiol yn gyntaf."),
    items: opts(
      ["mg", "Magnesium", "Magnesiwm"],
      ["zn", "Zinc", "Sinc"],
      ["fe", "Iron", "Haearn"],
      ["cu", "Copper", "Copr"],
    ),
    explanation: t("Magnesium, then zinc, then iron, then copper.", "Magnesiwm, yna sinc, yna haearn, yna copr."),
  },
  {
    id: "chem-22", topicId: "chem-reactions", kind: "mcq", marks: 1,
    prompt: t("At which electrode do positive ions gain electrons in electrolysis?", "Ar ba electrod mae ïonau positif yn ennill electronau mewn electrolysis?"),
    options: opts(["a", "The cathode", "Y catod"], ["b", "The anode", "Yr anod"], ["c", "Both electrodes", "Y ddau electrod"], ["d", "Neither electrode", "Yr un o'r electrodau"]),
    answer: "a",
    explanation: t("The cathode is negative and attracts positive ions. They gain electrons (reduction).", "Mae'r catod yn negatif ac yn denu ïonau positif. Maen nhw'n ennill electronau (rhydwythiad)."),
  },
  {
    id: "chem-23", topicId: "chem-reactions", kind: "mcq", marks: 1,
    prompt: t("Sodium chloride solution is electrolysed. What forms at the cathode?", "Caiff hydoddiant sodiwm clorid ei electrolysu. Beth sy'n ffurfio wrth y catod?"),
    options: opts(["a", "Hydrogen", "Hydrogen"], ["b", "Sodium", "Sodiwm"], ["c", "Chlorine", "Clorin"], ["d", "Oxygen", "Ocsigen"]),
    answer: "a",
    explanation: t("Sodium is more reactive than hydrogen, so hydrogen forms at the cathode. Chlorine forms at the anode.", "Mae sodiwm yn fwy adweithiol na hydrogen, felly mae hydrogen yn ffurfio wrth y catod. Mae clorin yn ffurfio wrth yr anod."),
  },
  {
    id: "chem-24", topicId: "chem-reactions", kind: "written", marks: 3,
    prompt: t("Explain why aluminium is extracted using electrolysis and why the aluminium oxide is dissolved in cryolite.", "Esboniwch pam mae alwminiwm yn cael ei dynnu gan ddefnyddio electrolysis a pham mae'r alwminiwm ocsid yn cael ei hydoddi mewn cryolit."),
    markScheme: {
      en: ["Aluminium is more reactive than carbon, so carbon cannot reduce its oxide (1).", "Aluminium oxide has a very high melting point (1).", "Cryolite lowers the melting point, which saves energy (1)."],
      cy: ["Mae alwminiwm yn fwy adweithiol na charbon, felly ni all garbon rydwytho ei ocsid (1).", "Mae gan alwminiwm ocsid bwynt toddi uchel iawn (1).", "Mae cryolit yn gostwng y pwynt toddi, sy'n arbed egni (1)."],
    },
    modelAnswer: t("Aluminium is more reactive than carbon, so carbon cannot take the oxygen from aluminium oxide, and electrolysis is needed. Aluminium oxide has a very high melting point, so it is dissolved in molten cryolite, which lowers the temperature needed and saves energy.", "Mae alwminiwm yn fwy adweithiol na charbon, felly ni all garbon gymryd yr ocsigen o alwminiwm ocsid, ac mae angen electrolysis. Mae gan alwminiwm ocsid bwynt toddi uchel iawn, felly caiff ei hydoddi mewn cryolit tawdd, sy'n gostwng y tymheredd sydd ei angen ac yn arbed egni."),
    explanation: t("One mark for each point.", "Un marc am bob pwynt."),
  },
  {
    id: "chem-25", topicId: "chem-energy", kind: "mcq", marks: 1,
    prompt: t("Which of these is an exothermic reaction?", "Pa un o'r rhain sy'n adwaith alldermig?"),
    options: opts(["a", "Burning methane", "Llosgi methan"], ["b", "Thermal decomposition of calcium carbonate", "Dadelfeniad thermol calsiwm carbonad"], ["c", "Melting ice", "Toddi iâ"], ["d", "Photosynthesis", "Ffotosynthesis"]),
    answer: "a",
    explanation: t("Combustion releases energy to the surroundings. Thermal decomposition and photosynthesis take energy in. Melting is a physical change.", "Mae hylosgiad yn rhyddhau egni i'r amgylchedd. Mae dadelfeniad thermol a ffotosynthesis yn cymryd egni i mewn. Newid ffisegol yw toddi."),
  },
  {
    id: "chem-26", topicId: "chem-energy", kind: "mcq", marks: 1,
    prompt: t("What happens to the temperature of the surroundings in an endothermic reaction?", "Beth sy'n digwydd i dymheredd yr amgylchedd mewn adwaith endothermig?"),
    options: opts(["a", "It falls", "Mae'n gostwng"], ["b", "It rises", "Mae'n codi"], ["c", "It stays the same", "Mae'n aros yr un fath"], ["d", "It doubles", "Mae'n dyblu"]),
    answer: "a",
    explanation: t("The reaction takes in energy from the surroundings.", "Mae'r adwaith yn cymryd egni i mewn o'r amgylchedd."),
  },
  {
    id: "chem-27", topicId: "chem-energy", kind: "match", marks: 3,
    prompt: t("Match each reaction to its type.", "Cysylltwch bob adwaith â'i fath."),
    pairs: [
      { id: "comb", left: t("Combustion", "Hylosgiad"), right: t("Exothermic", "Alldermig") },
      { id: "decomp", left: t("Thermal decomposition", "Dadelfeniad thermol"), right: t("Endothermic", "Endothermig") },
      { id: "neut", left: t("Neutralisation", "Niwtraleiddio"), right: t("Exothermic", "Alldermig") },
    ],
    explanation: t("One mark for each correct match.", "Un marc am bob pâr cywir."),
  },
  {
    id: "chem-28", topicId: "chem-rate", kind: "mcq", marks: 1,
    prompt: t("Why does powdered marble react faster with acid than marble chips?", "Pam mae marmor mewn powdr yn adweithio'n gyflymach ag asid na sglodion marmor?"),
    options: opts(
      ["a", "It has a larger surface area, so there are more collisions", "Mae ganddo arwynebedd arwyneb mwy, felly mae mwy o wrthdrawiadau"],
      ["b", "It has more atoms", "Mae ganddo fwy o atomau"],
      ["c", "It has a higher activation energy", "Mae ganddo egni actifadu uwch"],
      ["d", "It is a catalyst", "Mae'n gatalydd"],
    ),
    answer: "a",
    explanation: t("More particles are exposed, so collisions happen more often.", "Mae mwy o ronynnau wedi'u dinoethi, felly mae gwrthdrawiadau'n digwydd yn amlach."),
  },
  {
    id: "chem-29", topicId: "chem-rate", kind: "numeric", marks: 2,
    prompt: t("60 cm³ of gas is collected in 30 s. What is the mean rate of reaction in cm³/s?", "Caiff 60 cm³ o nwy ei gasglu mewn 30 s. Beth yw cyfradd gymedrig yr adwaith mewn cm³/s?"),
    answer: 2, tolerance: 0, unit: t("cm³/s", "cm³/s"),
    explanation: t("60 ÷ 30 = 2.", "60 ÷ 30 = 2."),
  },
  {
    id: "chem-30", topicId: "chem-rate", kind: "written", marks: 2,
    prompt: t("Explain why increasing the temperature increases the rate of reaction.", "Esboniwch pam mae cynyddu'r tymheredd yn cynyddu cyfradd yr adwaith."),
    markScheme: {
      en: ["The particles move faster, so they collide more often (1).", "A greater proportion of the collisions have at least the activation energy (1)."],
      cy: ["Mae'r gronynnau'n symud yn gyflymach, felly maen nhw'n gwrthdaro'n amlach (1).", "Mae gan gyfran fwy o'r gwrthdrawiadau o leiaf yr egni actifadu (1)."],
    },
    modelAnswer: t("The particles have more energy and move faster, so they collide more often. A greater proportion of the collisions have enough energy to react, so the rate increases.", "Mae gan y gronynnau fwy o egni ac maen nhw'n symud yn gyflymach, felly maen nhw'n gwrthdaro'n amlach. Mae gan gyfran fwy o'r gwrthdrawiadau ddigon o egni i adweithio, felly mae'r gyfradd yn cynyddu."),
    explanation: t("One mark for each point.", "Un marc am bob pwynt."),
  },
  {
    id: "chem-31", topicId: "chem-organic", kind: "mcq", marks: 1,
    prompt: t("What is the formula of the alkane with 3 carbon atoms?", "Beth yw fformiwla'r alcan â 3 atom carbon?"),
    options: opts(["a", "C₃H₈", "C₃H₈"], ["b", "C₃H₆", "C₃H₆"], ["c", "C₃H₄", "C₃H₄"], ["d", "C₆H₃", "C₆H₃"]),
    answer: "a",
    explanation: t("Alkanes follow CₙH₂ₙ₊₂. With n = 3, that is C₃H₈ (propane). C₃H₆ is an alkene.", "Mae alcanau'n dilyn CₙH₂ₙ₊₂. Gyda n = 3, dyna C₃H₈ (propan). Alcen yw C₃H₆."),
  },
  {
    id: "chem-32", topicId: "chem-organic", kind: "mcq", marks: 1,
    prompt: t("What happens when an alkene is shaken with bromine water?", "Beth sy'n digwydd pan gaiff alcen ei ysgwyd gyda dŵr bromin?"),
    options: opts(["a", "The orange colour disappears", "Mae'r lliw oren yn diflannu"], ["b", "The water turns blue", "Mae'r dŵr yn troi'n las"], ["c", "A gas is given off", "Rhyddheir nwy"], ["d", "Nothing changes", "Does dim yn newid"]),
    answer: "a",
    explanation: t("The alkene reacts with the bromine, so the water becomes colourless. An alkane would not change it.", "Mae'r alcen yn adweithio â'r bromin, felly mae'r dŵr yn mynd yn ddi-liw. Ni fyddai alcan yn ei newid."),
  },
  {
    id: "chem-33", topicId: "chem-organic", kind: "mcq", marks: 1,
    prompt: t("What happens to the boiling point of hydrocarbons as the chain length increases?", "Beth sy'n digwydd i bwynt berwi hydrocarbonau wrth i hyd y gadwyn gynyddu?"),
    options: opts(["a", "It increases", "Mae'n cynyddu"], ["b", "It decreases", "Mae'n gostwng"], ["c", "It stays the same", "Mae'n aros yr un fath"], ["d", "It becomes zero", "Mae'n dod yn sero"]),
    answer: "a",
    explanation: t("Longer molecules have stronger forces between them, so they need more energy to boil. This is why they collect lower in the fractionating column.", "Mae gan foleciwlau hirach rymoedd cryfach rhyngddyn nhw, felly maen nhw angen mwy o egni i ferwi. Dyna pam maen nhw'n casglu'n is yn y golofn ffracsiynu."),
  },
];
