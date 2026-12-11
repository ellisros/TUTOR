import type { Lesson } from "@/lib/content/types";

// AQA GCSE Biology (8461) section 4.1.3. Welsh text is a draft awaiting teacher review.

const AQA = "aqa-gcse-biology";

export const diffusion: Lesson = {
  id: "bio-diffusion",
  subjectId: "biology",
  topicId: "bio-cell-biology",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: "4.1.3.1" }],
  quiz: ["bio-c10", "bio-c11", "bio-c12"],
  cyStatus: "draft",
  title: { en: "Diffusion", cy: "Trylediad" },
  summary: {
    en: "Why particles spread out, what speeds diffusion up, and why big organisms need exchange surfaces.",
    cy: "Pam mae gronynnau'n lledaenu, beth sy'n cyflymu trylediad, a pham mae angen arwynebau cyfnewid ar organebau mawr.",
  },
  body: {
    en: [
      { type: "p", text: "Diffusion is the spreading out of the particles of a gas, or of any substance in solution. The result is a net movement of particles from an area of higher concentration to an area of lower concentration." },
      { type: "p", text: "The particles are always moving in random directions. Where they are crowded, more of them happen to move out of the area than move in, so overall the substance spreads out. The cell spends no energy on this, which is why diffusion is called a passive process." },
      {
        type: "diagram",
        id: "diffusion",
        caption: "Particles crossing a membrane. Overall, more move from the side with the higher concentration to the side with the lower concentration.",
        labels: { high: "Higher concentration", low: "Lower concentration", membrane: "Membrane", net: "Net movement" },
      },
      { type: "h", text: "Diffusion in living things" },
      {
        type: "list",
        items: [
          "In the lungs, oxygen diffuses from the air in the alveoli into the blood, and carbon dioxide diffuses from the blood into the alveoli.",
          "Urea diffuses out of cells into the blood plasma, which carries it to the kidneys to be removed.",
          "In a leaf, carbon dioxide diffuses in through the stomata and oxygen diffuses out.",
        ],
      },
      { type: "h", text: "What changes the rate" },
      {
        type: "list",
        items: [
          "The difference in concentration, called the concentration gradient. A steeper gradient means faster diffusion.",
          "Temperature. Particles move faster when they are warmer.",
          "The surface area of the membrane. A larger area lets more particles cross at the same time.",
        ],
      },
      { type: "h", text: "Surface area to volume ratio" },
      { type: "p", text: "A single-celled organism has a large surface area compared with its volume. Diffusion across its cell membrane is enough to bring in everything it needs and get rid of its waste. A larger organism has a much smaller surface area to volume ratio, so substances cannot diffuse in fast enough to supply all its cells." },
      {
        type: "example",
        title: "Comparing two cubes",
        steps: [
          "A 1 cm cube has a surface area of 6 × 1 × 1 = 6 cm² and a volume of 1 cm³. The ratio is 6 : 1.",
          "A 2 cm cube has a surface area of 6 × 2 × 2 = 24 cm² and a volume of 2 × 2 × 2 = 8 cm³. The ratio is 24 : 8, which simplifies to 3 : 1.",
        ],
        answer: "Doubling the side length halves the surface area to volume ratio, from 6 : 1 to 3 : 1.",
      },
      { type: "p", text: "Multicellular organisms solve this with exchange surfaces, such as the alveoli in the lungs and the villi in the small intestine, plus a transport system to carry substances around the body. An exchange surface works best when it has a large surface area and a thin membrane, so the diffusion path is short. In animals it also helps to have a good blood supply, and for gas exchange, ventilation." },
      { type: "callout", tone: "warning", text: "Particles don't stop moving once the concentrations are equal. They keep moving both ways, but there is no longer a net movement in either direction." },
      {
        type: "terms",
        items: [
          { id: "diffusion", term: "Diffusion", def: "The net movement of particles from an area of higher concentration to an area of lower concentration." },
          { id: "concentration-gradient", term: "Concentration gradient", def: "The difference in concentration between two areas. The steeper it is, the faster diffusion happens." },
          { id: "passive", term: "Passive process", def: "A process that needs no energy from respiration. Diffusion and osmosis are passive." },
          { id: "sa-volume", term: "Surface area to volume ratio", def: "Surface area divided by volume. It gets smaller as an organism gets bigger." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Trylediad yw'r ffordd mae gronynnau nwy, neu ronynnau unrhyw sylwedd mewn hydoddiant, yn lledaenu. Y canlyniad yw symudiad net o ronynnau o ardal â chrynodiad uwch i ardal â chrynodiad is." },
      { type: "p", text: "Mae'r gronynnau'n symud i gyfeiriadau ar hap drwy'r amser. Lle maen nhw'n orlawn, mae mwy ohonyn nhw'n digwydd symud allan o'r ardal nag i mewn iddi, felly ar y cyfan mae'r sylwedd yn lledaenu. Dydy'r gell ddim yn defnyddio egni ar gyfer hyn, a dyna pam rydyn ni'n galw trylediad yn broses oddefol." },
      {
        type: "diagram",
        id: "diffusion",
        caption: "Gronynnau'n croesi pilen. Ar y cyfan, mae mwy'n symud o'r ochr â'r crynodiad uwch i'r ochr â'r crynodiad is.",
        labels: { high: "Crynodiad uwch", low: "Crynodiad is", membrane: "Pilen", net: "Symudiad net" },
      },
      { type: "h", text: "Trylediad mewn pethau byw" },
      {
        type: "list",
        items: [
          "Yn yr ysgyfaint, mae ocsigen yn tryledu o'r aer yn yr alfeoli i'r gwaed, ac mae carbon deuocsid yn tryledu o'r gwaed i'r alfeoli.",
          "Mae wrea yn tryledu allan o gelloedd i'r plasma gwaed, sy'n ei gludo i'r arennau i gael ei waredu.",
          "Mewn deilen, mae carbon deuocsid yn tryledu i mewn drwy'r stomata ac mae ocsigen yn tryledu allan.",
        ],
      },
      { type: "h", text: "Beth sy'n newid y gyfradd" },
      {
        type: "list",
        items: [
          "Y gwahaniaeth mewn crynodiad, sef y graddiant crynodiad. Mae graddiant mwy serth yn golygu trylediad cyflymach.",
          "Tymheredd. Mae gronynnau'n symud yn gyflymach pan maen nhw'n gynhesach.",
          "Arwynebedd arwyneb y bilen. Mae arwynebedd mwy yn gadael i fwy o ronynnau groesi ar yr un pryd.",
        ],
      },
      { type: "h", text: "Cymhareb arwynebedd arwyneb i gyfaint" },
      { type: "p", text: "Mae gan organeb ungellog arwynebedd arwyneb mawr o'i gymharu â'i chyfaint. Mae trylediad drwy ei chellbilen yn ddigon i ddod â phopeth sydd ei angen i mewn a chael gwared ar ei gwastraff. Mae gan organeb fwy gymhareb arwynebedd arwyneb i gyfaint llawer llai, felly ni all sylweddau dryledu i mewn yn ddigon cyflym i gyflenwi ei holl gelloedd." },
      {
        type: "example",
        title: "Cymharu dau giwb",
        steps: [
          "Mae gan giwb 1 cm arwynebedd arwyneb o 6 × 1 × 1 = 6 cm² a chyfaint o 1 cm³. Y gymhareb yw 6 : 1.",
          "Mae gan giwb 2 cm arwynebedd arwyneb o 6 × 2 × 2 = 24 cm² a chyfaint o 2 × 2 × 2 = 8 cm³. Y gymhareb yw 24 : 8, sy'n symleiddio i 3 : 1.",
        ],
        answer: "Mae dyblu hyd yr ochr yn haneru'r gymhareb arwynebedd arwyneb i gyfaint, o 6 : 1 i 3 : 1.",
      },
      { type: "p", text: "Mae organebau amlgellog yn datrys hyn gydag arwynebau cyfnewid, fel yr alfeoli yn yr ysgyfaint a'r filysau yn y coluddyn bach, a system gludo i symud sylweddau o gwmpas y corff. Mae arwyneb cyfnewid yn gweithio orau pan fydd ganddo arwynebedd arwyneb mawr a philen denau, fel bod y llwybr trylediad yn fyr. Mewn anifeiliaid, mae cyflenwad gwaed da yn help hefyd, ac awyru ar gyfer cyfnewid nwyon." },
      { type: "callout", tone: "warning", text: "Dydy gronynnau ddim yn stopio symud pan fydd y crynodiadau'n hafal. Maen nhw'n dal i symud i'r ddau gyfeiriad, ond does dim symudiad net i'r naill gyfeiriad na'r llall bellach." },
      {
        type: "terms",
        items: [
          { id: "diffusion", term: "Trylediad", def: "Symudiad net gronynnau o ardal â chrynodiad uwch i ardal â chrynodiad is." },
          { id: "concentration-gradient", term: "Graddiant crynodiad", def: "Y gwahaniaeth mewn crynodiad rhwng dwy ardal. Po fwyaf serth yw e, y cyflymaf mae trylediad yn digwydd." },
          { id: "passive", term: "Proses oddefol", def: "Proses sydd ddim angen egni o resbiradaeth. Mae trylediad ac osmosis yn oddefol." },
          { id: "sa-volume", term: "Cymhareb arwynebedd arwyneb i gyfaint", def: "Arwynebedd arwyneb wedi'i rannu â chyfaint. Mae'n mynd yn llai wrth i organeb fynd yn fwy." },
        ],
      },
    ],
  },
};

export const osmosis: Lesson = {
  id: "bio-osmosis",
  subjectId: "biology",
  topicId: "bio-cell-biology",
  minutes: 14,
  specRefs: [{ qualificationId: AQA, ref: "4.1.3.2" }],
  quiz: ["bio-c13", "bio-c14", "bio-c15"],
  cyStatus: "draft",
  title: { en: "Osmosis", cy: "Osmosis" },
  summary: {
    en: "How water crosses membranes, what happens to animal and plant cells in different solutions, and the potato practical.",
    cy: "Sut mae dŵr yn croesi pilenni, beth sy'n digwydd i gelloedd anifeiliaid a phlanhigion mewn gwahanol hydoddiannau, a'r arbrawf tatws.",
  },
  body: {
    en: [
      { type: "p", text: "Osmosis is the diffusion of water from a dilute solution to a concentrated solution through a partially permeable membrane." },
      { type: "p", text: "A partially permeable membrane lets small molecules such as water pass through but stops larger ones such as sucrose. Cell membranes work like this. A dilute solution has a lot of water compared with the amount of dissolved substance, so water moves across the membrane towards the more concentrated side." },
      {
        type: "diagram",
        id: "osmosis",
        caption: "Water molecules can cross the membrane but the larger sugar molecules cannot, so water moves into the concentrated solution.",
        labels: { dilute: "Dilute solution", concentrated: "Concentrated solution", membrane: "Partially permeable membrane", water: "Water", solute: "Sugar", net: "Net movement of water" },
      },
      { type: "h", text: "Cells in different solutions" },
      {
        type: "list",
        items: [
          "In pure water, an animal cell takes in water by osmosis. It has no cell wall to resist the pressure, so it can swell and burst.",
          "In pure water, a plant cell also takes in water, but the cell wall stops it bursting. The cell becomes turgid, and turgid cells keep the plant upright.",
          "In a concentrated solution, both cells lose water. A plant cell becomes flaccid, and the plant wilts. If it loses more water, the cell membrane pulls away from the cell wall. This is called plasmolysis.",
        ],
      },
      { type: "h", text: "Required practical: osmosis in potato" },
      { type: "p", text: "You put pieces of potato into sugar solutions of different concentrations and measure how their mass changes." },
      {
        type: "list",
        ordered: true,
        items: [
          "Use a cork borer to cut potato cylinders of the same diameter, then trim them to the same length.",
          "Blot each cylinder dry, weigh it and record its starting mass.",
          "Put one cylinder in each solution, for example 0.0, 0.2, 0.4, 0.6, 0.8 and 1.0 mol/dm³ sucrose. Leave them all for the same time.",
          "Take the cylinders out, blot them dry the same way, and weigh them again.",
          "Work out the percentage change in mass for each cylinder.",
        ],
      },
      { type: "equation", text: "percentage change = (final mass − starting mass) ÷ starting mass × 100" },
      {
        type: "example",
        title: "Percentage change in mass",
        steps: [
          "A potato cylinder starts at 2.50 g and ends at 2.80 g.",
          "Change in mass = 2.80 − 2.50 = 0.30 g.",
          "Percentage change = 0.30 ÷ 2.50 × 100 = 12%.",
        ],
        answer: "+12%. The cylinder gained mass, so the solution was more dilute than the potato cells.",
      },
      { type: "p", text: "Plot percentage change in mass against sucrose concentration. The line crosses zero at the concentration that matches the inside of the potato cells. At that point there is no net movement of water." },
      { type: "callout", tone: "exam", text: "Use percentage change, not just the change in mass. The cylinders won't start at exactly the same mass, and percentages let you compare them fairly." },
      { type: "callout", tone: "warning", text: "Describe water moving from a dilute solution to a more concentrated one. If you write \"from a high concentration to a low concentration\", examiners will read it as the concentration of the sugar, which is the wrong way round." },
      {
        type: "terms",
        items: [
          { id: "osmosis", term: "Osmosis", def: "The diffusion of water from a dilute solution to a concentrated solution through a partially permeable membrane." },
          { id: "partially-permeable", term: "Partially permeable membrane", def: "A membrane that lets small molecules like water through but not larger ones like sucrose." },
          { id: "turgid", term: "Turgid", def: "A plant cell swollen with water, pressing against its cell wall." },
          { id: "flaccid", term: "Flaccid", def: "A plant cell that has lost water and gone soft." },
          { id: "plasmolysis", term: "Plasmolysis", def: "When a plant cell loses so much water that the membrane pulls away from the cell wall." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Osmosis yw trylediad dŵr o hydoddiant gwanedig i hydoddiant crynodedig drwy bilen athraidd rannol." },
      { type: "p", text: "Mae pilen athraidd rannol yn gadael i foleciwlau bach fel dŵr fynd drwyddi ond yn atal rhai mwy fel swcros. Mae cellbilenni'n gweithio fel hyn. Mae gan hydoddiant gwanedig lawer o ddŵr o'i gymharu â faint o sylwedd sydd wedi hydoddi ynddo, felly mae dŵr yn symud ar draws y bilen tuag at yr ochr fwy crynodedig." },
      {
        type: "diagram",
        id: "osmosis",
        caption: "Mae moleciwlau dŵr yn gallu croesi'r bilen ond dydy'r moleciwlau siwgr mwy ddim, felly mae dŵr yn symud i mewn i'r hydoddiant crynodedig.",
        labels: { dilute: "Hydoddiant gwanedig", concentrated: "Hydoddiant crynodedig", membrane: "Pilen athraidd rannol", water: "Dŵr", solute: "Siwgr", net: "Symudiad net dŵr" },
      },
      { type: "h", text: "Celloedd mewn gwahanol hydoddiannau" },
      {
        type: "list",
        items: [
          "Mewn dŵr pur, mae cell anifail yn cymryd dŵr i mewn drwy osmosis. Does ganddi ddim cellfur i wrthsefyll y gwasgedd, felly gall chwyddo a byrstio.",
          "Mewn dŵr pur, mae cell planhigyn hefyd yn cymryd dŵr i mewn, ond mae'r cellfur yn ei hatal rhag byrstio. Mae'r gell yn mynd yn chwydd-dynn, ac mae celloedd chwydd-dynn yn cadw'r planhigyn yn unionsyth.",
          "Mewn hydoddiant crynodedig, mae'r ddwy gell yn colli dŵr. Mae cell planhigyn yn mynd yn llipa, ac mae'r planhigyn yn gwywo. Os yw'n colli mwy o ddŵr, mae'r gellbilen yn tynnu oddi wrth y cellfur. Plasmolysis yw'r enw ar hyn.",
        ],
      },
      { type: "h", text: "Arbrawf gofynnol: osmosis mewn tatws" },
      { type: "p", text: "Rydych chi'n rhoi darnau o daten mewn hydoddiannau siwgr o grynodiadau gwahanol ac yn mesur sut mae eu màs yn newid." },
      {
        type: "list",
        ordered: true,
        items: [
          "Defnyddiwch dyllwr corc i dorri silindrau taten o'r un diamedr, yna eu trimio i'r un hyd.",
          "Sychwch bob silindr â phapur, ei bwyso a chofnodi ei fàs cychwynnol.",
          "Rhowch un silindr ym mhob hydoddiant, er enghraifft swcros 0.0, 0.2, 0.4, 0.6, 0.8 ac 1.0 mol/dm³. Gadewch nhw i gyd am yr un amser.",
          "Tynnwch y silindrau allan, eu sychu yn yr un ffordd, a'u pwyso eto.",
          "Cyfrifwch y newid canrannol mewn màs ar gyfer pob silindr.",
        ],
      },
      { type: "equation", text: "newid canrannol = (màs terfynol − màs cychwynnol) ÷ màs cychwynnol × 100" },
      {
        type: "example",
        title: "Newid canrannol mewn màs",
        steps: [
          "Mae silindr taten yn dechrau ar 2.50 g ac yn gorffen ar 2.80 g.",
          "Newid mewn màs = 2.80 − 2.50 = 0.30 g.",
          "Newid canrannol = 0.30 ÷ 2.50 × 100 = 12%.",
        ],
        answer: "+12%. Enillodd y silindr fàs, felly roedd yr hydoddiant yn fwy gwanedig na'r celloedd taten.",
      },
      { type: "p", text: "Plotiwch y newid canrannol mewn màs yn erbyn crynodiad y swcros. Mae'r llinell yn croesi sero ar y crynodiad sy'n cyfateb i du mewn y celloedd taten. Ar y pwynt hwnnw, does dim symudiad net o ddŵr." },
      { type: "callout", tone: "exam", text: "Defnyddiwch newid canrannol, nid y newid mewn màs yn unig. Fydd y silindrau ddim yn dechrau ar yr un màs yn union, ac mae canrannau'n gadael i chi eu cymharu'n deg." },
      { type: "callout", tone: "warning", text: "Disgrifiwch ddŵr yn symud o hydoddiant gwanedig i un mwy crynodedig. Os ysgrifennwch chi \"o grynodiad uchel i grynodiad isel\", bydd arholwyr yn ei ddarllen fel crynodiad y siwgr, sef y ffordd anghywir." },
      {
        type: "terms",
        items: [
          { id: "osmosis", term: "Osmosis", def: "Trylediad dŵr o hydoddiant gwanedig i hydoddiant crynodedig drwy bilen athraidd rannol." },
          { id: "partially-permeable", term: "Pilen athraidd rannol", def: "Pilen sy'n gadael i foleciwlau bach fel dŵr fynd drwyddi ond nid rhai mwy fel swcros." },
          { id: "turgid", term: "Chwydd-dynn", def: "Cell planhigyn wedi chwyddo â dŵr, yn gwthio yn erbyn ei chellfur." },
          { id: "flaccid", term: "Llipa", def: "Cell planhigyn sydd wedi colli dŵr ac wedi mynd yn feddal." },
          { id: "plasmolysis", term: "Plasmolysis", def: "Pan fydd cell planhigyn yn colli cymaint o ddŵr nes bod y bilen yn tynnu oddi wrth y cellfur." },
        ],
      },
    ],
  },
};

export const activeTransport: Lesson = {
  id: "bio-active-transport",
  subjectId: "biology",
  topicId: "bio-cell-biology",
  minutes: 8,
  specRefs: [{ qualificationId: AQA, ref: "4.1.3.3" }],
  quiz: ["bio-c16", "bio-c17", "bio-c18"],
  cyStatus: "draft",
  title: { en: "Active transport", cy: "Cludiant actif" },
  summary: {
    en: "Moving substances against a concentration gradient, where the energy comes from, and how it compares with diffusion and osmosis.",
    cy: "Symud sylweddau yn erbyn graddiant crynodiad, o ble mae'r egni'n dod, a sut mae'n cymharu â thrylediad ac osmosis.",
  },
  body: {
    en: [
      { type: "p", text: "Active transport moves substances from a more dilute solution to a more concentrated solution. That is against the concentration gradient, the opposite way to diffusion, so it needs energy from respiration." },
      { type: "p", text: "Carrier proteins in the cell membrane pick up particles on one side and release them on the other. Cells that do a lot of active transport usually contain many mitochondria to supply the energy." },
      { type: "h", text: "Examples" },
      {
        type: "list",
        items: [
          "Root hair cells take up mineral ions from the soil. The ions are usually more concentrated inside the root hair cell than in the soil water, so diffusion would move them out of the root. Plants need these ions for healthy growth.",
          "In the small intestine, sugar molecules are absorbed into the blood by active transport when there is less sugar in the gut than in the blood. Cells then use the sugar for respiration.",
        ],
      },
      { type: "h", text: "Comparing the three processes" },
      {
        type: "list",
        items: [
          "Diffusion: particles move down a concentration gradient. No energy needed.",
          "Osmosis: water moves from a dilute solution to a concentrated one through a partially permeable membrane. No energy needed.",
          "Active transport: substances move against a concentration gradient. Needs energy from respiration.",
        ],
      },
      { type: "callout", tone: "exam", text: "If a question says a substance moves from a low concentration to a high one, the answer is active transport. Check the direction of movement before anything else." },
      {
        type: "terms",
        items: [
          { id: "active-transport", term: "Active transport", def: "Movement of substances from a more dilute solution to a more concentrated one, against the concentration gradient, using energy from respiration." },
          { id: "carrier-protein", term: "Carrier protein", def: "A protein in the cell membrane that carries particles across it during active transport." },
          { id: "root-hair-cell", term: "Root hair cell", def: "A root cell with a long extension that increases surface area for absorbing water and mineral ions." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae cludiant actif yn symud sylweddau o hydoddiant mwy gwanedig i hydoddiant mwy crynodedig. Mae hynny yn erbyn y graddiant crynodiad, i'r cyfeiriad arall i drylediad, felly mae angen egni o resbiradaeth." },
      { type: "p", text: "Mae proteinau cludo yn y gellbilen yn codi gronynnau ar un ochr ac yn eu rhyddhau ar yr ochr arall. Mae celloedd sy'n gwneud llawer o gludiant actif fel arfer yn cynnwys llawer o fitocondria i gyflenwi'r egni." },
      { type: "h", text: "Enghreifftiau" },
      {
        type: "list",
        items: [
          "Mae celloedd gwreiddflew yn amsugno ïonau mwynol o'r pridd. Mae'r ïonau fel arfer yn fwy crynodedig y tu mewn i'r gell wreiddflewyn nag yn y dŵr yn y pridd, felly byddai trylediad yn eu symud allan o'r gwreiddyn. Mae angen yr ïonau hyn ar blanhigion i dyfu'n iach.",
          "Yn y coluddyn bach, mae moleciwlau siwgr yn cael eu hamsugno i'r gwaed drwy gludiant actif pan fydd llai o siwgr yn y coludd nag yn y gwaed. Yna mae celloedd yn defnyddio'r siwgr ar gyfer resbiradaeth.",
        ],
      },
      { type: "h", text: "Cymharu'r tair proses" },
      {
        type: "list",
        items: [
          "Trylediad: gronynnau'n symud i lawr graddiant crynodiad. Dim angen egni.",
          "Osmosis: dŵr yn symud o hydoddiant gwanedig i un crynodedig drwy bilen athraidd rannol. Dim angen egni.",
          "Cludiant actif: sylweddau'n symud yn erbyn graddiant crynodiad. Angen egni o resbiradaeth.",
        ],
      },
      { type: "callout", tone: "exam", text: "Os yw cwestiwn yn dweud bod sylwedd yn symud o grynodiad isel i un uchel, cludiant actif yw'r ateb. Gwiriwch gyfeiriad y symudiad cyn dim byd arall." },
      {
        type: "terms",
        items: [
          { id: "active-transport", term: "Cludiant actif", def: "Symud sylweddau o hydoddiant mwy gwanedig i un mwy crynodedig, yn erbyn y graddiant crynodiad, gan ddefnyddio egni o resbiradaeth." },
          { id: "carrier-protein", term: "Protein cludo", def: "Protein yn y gellbilen sy'n cario gronynnau ar ei thraws yn ystod cludiant actif." },
          { id: "root-hair-cell", term: "Cell wreiddflewyn", def: "Cell gwreiddyn ag estyniad hir sy'n cynyddu'r arwynebedd arwyneb ar gyfer amsugno dŵr ac ïonau mwynol." },
        ],
      },
    ],
  },
};
