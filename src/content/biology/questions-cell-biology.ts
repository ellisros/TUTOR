import type { L } from "@/lib/i18n/config";
import type { Option, Question } from "@/lib/content/types";

// TUTOR practice questions for AQA GCSE Biology 4.1 (cell biology). Written for this
// platform in the style of GCSE questions; none are taken from official papers.

const t = (en: string, cy: string): L => ({ en, cy });
const opts = (...list: [string, string, string][]): Option[] => list.map(([id, en, cy]) => ({ id, text: { en, cy } }));
const topicId = "bio-cell-biology";

export const cellBiologyQuestions: Question[] = [
  {
    id: "bio-c1", topicId, kind: "mcq", marks: 1,
    prompt: t("Which of these is a prokaryotic cell?", "Pa un o'r rhain sy'n gell procaryotig?"),
    options: opts(
      ["a", "A bacterium", "Bacteriwm"],
      ["b", "A muscle cell", "Cell cyhyr"],
      ["c", "A yeast cell", "Cell burum"],
      ["d", "A palisade cell", "Cell balis"],
    ),
    answer: "a",
    explanation: t(
      "Bacteria are the prokaryotes here. Yeast is a fungus, so like muscle and palisade cells it is eukaryotic and has a nucleus.",
      "Bacteria yw'r procaryotau yma. Ffwng yw burum, felly fel celloedd cyhyr a phalis mae'n ewcaryotig ac mae ganddo gnewyllyn.",
    ),
  },
  {
    id: "bio-c2", topicId, kind: "mcq", marks: 1,
    prompt: t("Where is the main genetic material in a prokaryotic cell?", "Ble mae'r prif ddefnydd genetig mewn cell procaryotig?"),
    options: opts(
      ["a", "Inside a nucleus", "Y tu mewn i gnewyllyn"],
      ["b", "In a single loop of DNA in the cytoplasm", "Mewn un ddolen o DNA yn y cytoplasm"],
      ["c", "Inside the mitochondria", "Y tu mewn i'r mitocondria"],
      ["d", "In the cell wall", "Yn y cellfur"],
    ),
    answer: "b",
    explanation: t(
      "Prokaryotic cells have no nucleus. Their main DNA is one loop that sits in the cytoplasm. They have no mitochondria either.",
      "Does gan gelloedd procaryotig ddim cnewyllyn. Un ddolen yn y cytoplasm yw eu prif DNA. Does ganddyn nhw ddim mitocondria chwaith.",
    ),
  },
  {
    id: "bio-c3", topicId, kind: "numeric", marks: 1,
    prompt: t(
      "A plant cell is 80 µm across. A bacterium is 0.8 µm long. How many orders of magnitude bigger is the plant cell?",
      "Mae cell planhigyn yn 80 µm ar ei thraws. Mae bacteriwm yn 0.8 µm o hyd. Faint o drefnau maint yn fwy yw'r gell planhigyn?",
    ),
    answer: 2, tolerance: 0,
    explanation: t("80 ÷ 0.8 = 100, and 100 = 10², so it is two orders of magnitude bigger.", "80 ÷ 0.8 = 100, a 100 = 10², felly mae'n fwy o ddwy drefn maint."),
  },
  {
    id: "bio-c4", topicId, kind: "mcq", marks: 1,
    prompt: t("Which structure is where aerobic respiration takes place?", "Ym mha adeiledd mae resbiradaeth aerobig yn digwydd?"),
    options: opts(
      ["a", "Ribosome", "Ribosom"],
      ["b", "Mitochondrion", "Mitocondrion"],
      ["c", "Nucleus", "Cnewyllyn"],
      ["d", "Chloroplast", "Cloroplast"],
    ),
    answer: "b",
    explanation: t(
      "Aerobic respiration happens in the mitochondria and releases energy. Ribosomes make proteins and chloroplasts carry out photosynthesis.",
      "Mae resbiradaeth aerobig yn digwydd yn y mitocondria ac yn rhyddhau egni. Mae ribosomau'n gwneud proteinau ac mae cloroplastau'n cynnal ffotosynthesis.",
    ),
  },
  {
    id: "bio-c5", topicId, kind: "multi", marks: 3,
    prompt: t("Which of these are found in plant cells but not in animal cells?", "Pa rai o'r rhain sydd i'w cael mewn celloedd planhigion ond nid mewn celloedd anifeiliaid?"),
    options: opts(
      ["a", "Cell wall", "Cellfur"],
      ["b", "Ribosomes", "Ribosomau"],
      ["c", "Chloroplasts", "Cloroplastau"],
      ["d", "Cell membrane", "Cellbilen"],
      ["e", "Permanent vacuole", "Gwagolyn parhaol"],
    ),
    answers: ["a", "c", "e"],
    explanation: t(
      "Plant cells have a cellulose cell wall, chloroplasts and a permanent vacuole. Both cell types have ribosomes and a cell membrane.",
      "Mae gan gelloedd planhigion gellfur cellwlos, cloroplastau a gwagolyn parhaol. Mae gan y ddau fath o gell ribosomau a chellbilen.",
    ),
  },
  {
    id: "bio-c6", topicId, kind: "mcq", marks: 1,
    prompt: t("Why do root hair cells have no chloroplasts?", "Pam does gan gelloedd gwreiddflew ddim cloroplastau?"),
    options: opts(
      ["a", "They are underground, get no light and cannot photosynthesise", "Maen nhw o dan y ddaear, dydyn nhw ddim yn cael golau ac ni allan nhw ffotosyntheseiddio"],
      ["b", "They are too small to hold chloroplasts", "Maen nhw'n rhy fach i ddal cloroplastau"],
      ["c", "They have no nucleus", "Does ganddyn nhw ddim cnewyllyn"],
      ["d", "Chloroplasts would block water uptake", "Byddai cloroplastau'n atal dŵr rhag cael ei amsugno"],
    ),
    answer: "a",
    explanation: t(
      "Chloroplasts are only useful where there is light. Root cells grow in the dark soil, so they don't have them.",
      "Dim ond lle mae golau mae cloroplastau'n ddefnyddiol. Mae celloedd gwreiddiau'n tyfu yn y pridd tywyll, felly does ganddyn nhw ddim rhai.",
    ),
  },
  {
    id: "bio-c7", topicId, kind: "numeric", marks: 2,
    prompt: t(
      "An image of a cell is 12 mm wide. The real cell is 30 µm wide. Calculate the magnification.",
      "Mae delwedd o gell yn 12 mm o led. Mae'r gell go iawn yn 30 µm o led. Cyfrifwch y chwyddhad.",
    ),
    answer: 400, tolerance: 0,
    explanation: t(
      "Convert first: 12 mm = 12 000 µm. Then 12 000 ÷ 30 = 400, so the magnification is ×400.",
      "Trowch yr uned yn gyntaf: 12 mm = 12 000 µm. Yna 12 000 ÷ 30 = 400, felly'r chwyddhad yw ×400.",
    ),
  },
  {
    id: "bio-c8", topicId, kind: "mcq", marks: 1,
    prompt: t("What is meant by the resolution of a microscope?", "Beth yw ystyr cydraniad microsgop?"),
    options: opts(
      ["a", "How many times bigger the image is than the object", "Sawl gwaith yn fwy yw'r ddelwedd na'r gwrthrych"],
      ["b", "The ability to tell apart two points that are close together", "Y gallu i wahaniaethu rhwng dau bwynt sy'n agos at ei gilydd"],
      ["c", "How bright the image is", "Pa mor llachar yw'r ddelwedd"],
      ["d", "The size of the largest object it can view", "Maint y gwrthrych mwyaf y gall ei ddangos"],
    ),
    answer: "b",
    explanation: t(
      "Resolution is about detail: telling two close points apart. Option A describes magnification.",
      "Mae cydraniad yn ymwneud â manylder: gwahaniaethu rhwng dau bwynt agos. Mae opsiwn A yn disgrifio chwyddhad.",
    ),
  },
  {
    id: "bio-c9", topicId, kind: "mcq", marks: 1,
    prompt: t(
      "Which structure can be seen with an electron microscope but not with a light microscope?",
      "Pa adeiledd sy'n bosibl ei weld â microsgop electron ond nid â microsgop golau?",
    ),
    options: opts(
      ["a", "Nucleus", "Cnewyllyn"],
      ["b", "Cell wall", "Cellfur"],
      ["c", "Ribosome", "Ribosom"],
      ["d", "Permanent vacuole", "Gwagolyn parhaol"],
    ),
    answer: "c",
    explanation: t(
      "Ribosomes are around 20 to 30 nm across, far below the roughly 200 nm a light microscope can resolve. The others are visible with a light microscope.",
      "Mae ribosomau tua 20 i 30 nm ar eu traws, ymhell o dan y tua 200 nm y gall microsgop golau ei gydrannu. Mae'r lleill i'w gweld â microsgop golau.",
    ),
  },
  {
    id: "bio-c10", topicId, kind: "mcq", marks: 1,
    prompt: t("Which statement describes diffusion?", "Pa osodiad sy'n disgrifio trylediad?"),
    options: opts(
      ["a", "Net movement of particles from a higher to a lower concentration", "Symudiad net gronynnau o grynodiad uwch i grynodiad is"],
      ["b", "Movement of water only, through a membrane", "Symudiad dŵr yn unig, drwy bilen"],
      ["c", "Movement of particles that needs energy from respiration", "Symudiad gronynnau sydd angen egni o resbiradaeth"],
      ["d", "Net movement of particles from a lower to a higher concentration", "Symudiad net gronynnau o grynodiad is i grynodiad uwch"],
    ),
    answer: "a",
    explanation: t(
      "Diffusion is passive and goes down the concentration gradient. B describes osmosis, and C and D describe active transport.",
      "Mae trylediad yn oddefol ac yn mynd i lawr y graddiant crynodiad. Mae B yn disgrifio osmosis, ac mae C a D yn disgrifio cludiant actif.",
    ),
  },
  {
    id: "bio-c11", topicId, kind: "multi", marks: 3,
    prompt: t("Which changes would increase the rate of diffusion across a membrane?", "Pa newidiadau fyddai'n cynyddu cyfradd trylediad ar draws pilen?"),
    options: opts(
      ["a", "Raising the temperature", "Codi'r tymheredd"],
      ["b", "Making the membrane thicker", "Gwneud y bilen yn fwy trwchus"],
      ["c", "Making the concentration gradient steeper", "Gwneud y graddiant crynodiad yn fwy serth"],
      ["d", "Increasing the surface area of the membrane", "Cynyddu arwynebedd arwyneb y bilen"],
    ),
    answers: ["a", "c", "d"],
    explanation: t(
      "Warmer particles move faster, a steeper gradient drives more net movement, and a larger area lets more particles cross. A thicker membrane makes the diffusion path longer, which slows it down.",
      "Mae gronynnau cynhesach yn symud yn gyflymach, mae graddiant mwy serth yn achosi mwy o symudiad net, ac mae arwynebedd mwy yn gadael i fwy o ronynnau groesi. Mae pilen fwy trwchus yn gwneud y llwybr trylediad yn hirach, sy'n ei arafu.",
    ),
  },
  {
    id: "bio-c12", topicId, kind: "numeric", marks: 2,
    prompt: t(
      "A cube has sides of 3 cm. Calculate its surface area to volume ratio in the form n : 1. Type the value of n.",
      "Mae gan giwb ochrau o 3 cm. Cyfrifwch ei gymhareb arwynebedd arwyneb i gyfaint ar y ffurf n : 1. Teipiwch werth n.",
    ),
    answer: 2, tolerance: 0,
    explanation: t(
      "Surface area = 6 × 3 × 3 = 54 cm². Volume = 3 × 3 × 3 = 27 cm³. 54 : 27 simplifies to 2 : 1.",
      "Arwynebedd arwyneb = 6 × 3 × 3 = 54 cm². Cyfaint = 3 × 3 × 3 = 27 cm³. Mae 54 : 27 yn symleiddio i 2 : 1.",
    ),
  },
  {
    id: "bio-c13", topicId, kind: "numeric", marks: 2,
    prompt: t(
      "A potato cylinder has a mass of 4.00 g. After 30 minutes in a sugar solution its mass is 3.60 g. Calculate the percentage change in mass.",
      "Màs silindr taten yw 4.00 g. Ar ôl 30 munud mewn hydoddiant siwgr, ei fàs yw 3.60 g. Cyfrifwch y newid canrannol mewn màs.",
    ),
    answer: -10, tolerance: 0.05, unit: t("%", "%"),
    explanation: t(
      "Change = 3.60 − 4.00 = −0.40 g. Then −0.40 ÷ 4.00 × 100 = −10%. The minus sign shows the cylinder lost mass.",
      "Newid = 3.60 − 4.00 = −0.40 g. Yna −0.40 ÷ 4.00 × 100 = −10%. Mae'r arwydd minws yn dangos bod y silindr wedi colli màs.",
    ),
  },
  {
    id: "bio-c14", topicId, kind: "mcq", marks: 1,
    prompt: t("A plant cell is placed in pure water. What happens to it?", "Mae cell planhigyn yn cael ei rhoi mewn dŵr pur. Beth sy'n digwydd iddi?"),
    options: opts(
      ["a", "It becomes turgid", "Mae'n mynd yn chwydd-dynn"],
      ["b", "It becomes flaccid", "Mae'n mynd yn llipa"],
      ["c", "It becomes plasmolysed", "Mae plasmolysis yn digwydd"],
      ["d", "It bursts", "Mae'n byrstio"],
    ),
    answer: "a",
    explanation: t(
      "Water enters by osmosis and the cell swells, but the cell wall stops it bursting, so it becomes turgid.",
      "Mae dŵr yn mynd i mewn drwy osmosis ac mae'r gell yn chwyddo, ond mae'r cellfur yn ei hatal rhag byrstio, felly mae'n mynd yn chwydd-dynn.",
    ),
  },
  {
    id: "bio-c15", topicId, kind: "written", marks: 3,
    prompt: t(
      "Explain why an animal cell placed in pure water may burst, but a plant cell does not.",
      "Esboniwch pam y gall cell anifail mewn dŵr pur fyrstio, ond nid cell planhigyn.",
    ),
    markScheme: {
      en: [
        "Water enters both cells by osmosis.",
        "Because the water outside is more dilute than the cytoplasm.",
        "The animal cell has no cell wall, so it swells and bursts.",
        "The plant cell wall is strong and resists the pressure, so the cell does not burst.",
      ],
      cy: [
        "Mae dŵr yn mynd i mewn i'r ddwy gell drwy osmosis.",
        "Oherwydd bod y dŵr y tu allan yn fwy gwanedig na'r cytoplasm.",
        "Does gan y gell anifail ddim cellfur, felly mae'n chwyddo ac yn byrstio.",
        "Mae cellfur y planhigyn yn gryf ac yn gwrthsefyll y gwasgedd, felly dydy'r gell ddim yn byrstio.",
      ],
    },
    modelAnswer: t(
      "Water moves into both cells by osmosis, because the water outside is more dilute than the cytoplasm. The animal cell has no cell wall, so it keeps swelling until it bursts. The plant cell has a strong cellulose cell wall that resists the pressure, so it becomes turgid instead of bursting.",
      "Mae dŵr yn symud i mewn i'r ddwy gell drwy osmosis, oherwydd bod y dŵr y tu allan yn fwy gwanedig na'r cytoplasm. Does gan y gell anifail ddim cellfur, felly mae'n dal i chwyddo nes iddi fyrstio. Mae gan y gell planhigyn gellfur cellwlos cryf sy'n gwrthsefyll y gwasgedd, felly mae'n mynd yn chwydd-dynn yn lle byrstio.",
    ),
    explanation: t(
      "Up to 3 marks from the 4 points. The cell wall is the key difference between the two cells.",
      "Hyd at 3 marc o'r 4 pwynt. Y cellfur yw'r gwahaniaeth allweddol rhwng y ddwy gell.",
    ),
  },
  {
    id: "bio-c16", topicId, kind: "mcq", marks: 1,
    prompt: t("Which process moves substances against a concentration gradient?", "Pa broses sy'n symud sylweddau yn erbyn graddiant crynodiad?"),
    options: opts(
      ["a", "Diffusion", "Trylediad"],
      ["b", "Osmosis", "Osmosis"],
      ["c", "Active transport", "Cludiant actif"],
      ["d", "Evaporation", "Anweddiad"],
    ),
    answer: "c",
    explanation: t(
      "Only active transport moves substances from a dilute to a concentrated solution, and it uses energy to do it.",
      "Dim ond cludiant actif sy'n symud sylweddau o hydoddiant gwanedig i un crynodedig, ac mae'n defnyddio egni i wneud hynny.",
    ),
  },
  {
    id: "bio-c17", topicId, kind: "mcq", marks: 1,
    prompt: t("Where does the energy for active transport come from?", "O ble mae'r egni ar gyfer cludiant actif yn dod?"),
    options: opts(
      ["a", "Photosynthesis", "Ffotosynthesis"],
      ["b", "Respiration", "Resbiradaeth"],
      ["c", "Diffusion", "Trylediad"],
      ["d", "The soil", "Y pridd"],
    ),
    answer: "b",
    explanation: t(
      "Respiration releases the energy cells use for active transport. Even plant root cells get it from respiration, not photosynthesis.",
      "Mae resbiradaeth yn rhyddhau'r egni mae celloedd yn ei ddefnyddio ar gyfer cludiant actif. Mae hyd yn oed celloedd gwreiddiau planhigion yn ei gael o resbiradaeth, nid ffotosynthesis.",
    ),
  },
  {
    id: "bio-c18", topicId, kind: "written", marks: 3,
    prompt: t("Root hair cells contain many mitochondria. Explain why.", "Mae celloedd gwreiddflew yn cynnwys llawer o fitocondria. Esboniwch pam."),
    markScheme: {
      en: [
        "Root hair cells absorb mineral ions by active transport.",
        "Active transport needs energy.",
        "Mitochondria are where respiration releases this energy.",
      ],
      cy: [
        "Mae celloedd gwreiddflew yn amsugno ïonau mwynol drwy gludiant actif.",
        "Mae cludiant actif angen egni.",
        "Mitocondria yw lle mae resbiradaeth yn rhyddhau'r egni hwn.",
      ],
    },
    modelAnswer: t(
      "Root hair cells take in mineral ions from the soil by active transport, because the ions are more concentrated inside the cell. Active transport needs energy, which is released by respiration in the mitochondria.",
      "Mae celloedd gwreiddflew yn cymryd ïonau mwynol o'r pridd drwy gludiant actif, oherwydd bod yr ïonau'n fwy crynodedig y tu mewn i'r gell. Mae cludiant actif angen egni, sy'n cael ei ryddhau gan resbiradaeth yn y mitocondria.",
    ),
    explanation: t("One mark for each point.", "Un marc am bob pwynt."),
  },
  {
    id: "bio-c19", topicId, kind: "match", marks: 4,
    prompt: t("Match each cell part to its function.", "Cysylltwch bob rhan o'r gell â'i swyddogaeth."),
    pairs: [
      { id: "nucleus", left: t("Nucleus", "Cnewyllyn"), right: t("Contains genetic material that controls the cell", "Yn cynnwys defnydd genetig sy'n rheoli'r gell") },
      { id: "ribosome", left: t("Ribosome", "Ribosom"), right: t("Makes proteins", "Yn gwneud proteinau") },
      { id: "chloroplast", left: t("Chloroplast", "Cloroplast"), right: t("Absorbs light for photosynthesis", "Yn amsugno golau ar gyfer ffotosynthesis") },
      { id: "membrane", left: t("Cell membrane", "Cellbilen"), right: t("Controls what enters and leaves the cell", "Yn rheoli beth sy'n mynd i mewn i'r gell ac allan ohoni") },
    ],
    explanation: t("One mark for each correct match.", "Un marc am bob pâr cywir."),
  },
  {
    id: "bio-c20", topicId, kind: "order", marks: 2,
    prompt: t("Put these in order of size, smallest first.", "Rhowch y rhain yn nhrefn eu maint, y lleiaf yn gyntaf."),
    items: opts(
      ["ribosome", "A ribosome", "Ribosom"],
      ["bacterium", "A typical bacterium", "Bacteriwm nodweddiadol"],
      ["cheek", "A human cheek cell", "Cell foch ddynol"],
      ["fullstop", "A full stop printed on this page", "Atalnod llawn wedi'i argraffu ar y dudalen hon"],
    ),
    explanation: t(
      "Ribosome about 25 nm, bacterium a few µm, cheek cell about 60 µm, printed full stop about 0.5 mm.",
      "Ribosom tua 25 nm, bacteriwm ychydig o µm, cell foch tua 60 µm, atalnod llawn wedi'i argraffu tua 0.5 mm.",
    ),
  },
  {
    id: "bio-c21", topicId, kind: "order", marks: 2,
    prompt: t("Put the steps of the osmosis practical in the right order.", "Rhowch gamau'r arbrawf osmosis yn y drefn gywir."),
    items: opts(
      ["cut", "Cut potato cylinders of equal size", "Torri silindrau taten o'r un maint"],
      ["weigh1", "Blot dry and record the starting mass", "Sychu a chofnodi'r màs cychwynnol"],
      ["soak", "Leave each cylinder in a different sugar solution", "Gadael pob silindr mewn hydoddiant siwgr gwahanol"],
      ["weigh2", "Blot dry and record the final mass", "Sychu a chofnodi'r màs terfynol"],
      ["calc", "Calculate the percentage change in mass", "Cyfrifo'r newid canrannol mewn màs"],
    ),
    explanation: t(
      "You need a starting mass before soaking and a final mass after, then the percentage change lets you compare cylinders fairly.",
      "Mae angen màs cychwynnol cyn socian a màs terfynol wedyn, yna mae'r newid canrannol yn gadael i chi gymharu silindrau'n deg.",
    ),
  },
  {
    id: "bio-c22", topicId, kind: "written", marks: 4,
    prompt: t("Compare the structure of a bacterial cell with an animal cell.", "Cymharwch adeiledd cell bacteriwm â chell anifail."),
    markScheme: {
      en: [
        "Both have a cell membrane, cytoplasm and ribosomes.",
        "The animal cell's DNA is in a nucleus; the bacterial cell has no nucleus.",
        "Bacterial DNA is a single loop in the cytoplasm, and there may be plasmids.",
        "The bacterial cell has a cell wall; the animal cell does not.",
        "The animal cell has mitochondria; the bacterial cell does not.",
        "The bacterial cell is much smaller.",
      ],
      cy: [
        "Mae gan y ddwy gellbilen, cytoplasm a ribosomau.",
        "Mae DNA y gell anifail mewn cnewyllyn; does gan y gell bacteriwm ddim cnewyllyn.",
        "Un ddolen yn y cytoplasm yw DNA bacteria, a gall fod plasmidau.",
        "Mae gan y gell bacteriwm gellfur; does gan y gell anifail ddim.",
        "Mae gan y gell anifail fitocondria; does gan y gell bacteriwm ddim.",
        "Mae'r gell bacteriwm yn llawer llai.",
      ],
    },
    modelAnswer: t(
      "Both cells have a cell membrane, cytoplasm and ribosomes. The animal cell keeps its DNA in a nucleus, but the bacterial cell has no nucleus: its DNA is a single loop in the cytoplasm, and it may have plasmids too. The bacterial cell has a cell wall, which the animal cell lacks, while the animal cell has mitochondria and the bacterium does not. The bacterial cell is also much smaller.",
      "Mae gan y ddwy gell gellbilen, cytoplasm a ribosomau. Mae'r gell anifail yn cadw ei DNA mewn cnewyllyn, ond does gan y gell bacteriwm ddim cnewyllyn: un ddolen yn y cytoplasm yw ei DNA, a gall fod ganddi blasmidau hefyd. Mae gan y gell bacteriwm gellfur, sydd ddim gan y gell anifail, tra bod gan y gell anifail fitocondria a does gan y bacteriwm ddim. Mae'r gell bacteriwm hefyd yn llawer llai.",
    ),
    explanation: t(
      "Up to 4 marks. A comparison needs both cells in each point, so \"bacteria have no nucleus\" on its own is weaker than \"bacteria have no nucleus but animal cells do\".",
      "Hyd at 4 marc. Mae cymhariaeth angen y ddwy gell ym mhob pwynt, felly mae \"does gan facteria ddim cnewyllyn\" ar ei ben ei hun yn wannach na \"does gan facteria ddim cnewyllyn ond mae gan gelloedd anifeiliaid gnewyllyn\".",
    ),
  },
  {
    id: "bio-c23", topicId, kind: "numeric", marks: 2,
    prompt: t(
      "A cell appears 36 mm long in a photo taken at ×1200. Calculate its real length in micrometres.",
      "Mae cell yn edrych yn 36 mm o hyd mewn llun ar ×1200. Cyfrifwch ei hyd go iawn mewn micrometrau.",
    ),
    answer: 30, tolerance: 0, unit: t("µm", "µm"),
    explanation: t("36 mm = 36 000 µm. Real size = 36 000 ÷ 1200 = 30 µm.", "36 mm = 36 000 µm. Maint go iawn = 36 000 ÷ 1200 = 30 µm."),
  },
  {
    id: "bio-c24", topicId, kind: "mcq", marks: 1,
    prompt: t(
      "In the osmosis practical, why do you calculate the percentage change in mass rather than just the change in mass?",
      "Yn yr arbrawf osmosis, pam ydych chi'n cyfrifo'r newid canrannol mewn màs yn hytrach na'r newid mewn màs yn unig?",
    ),
    options: opts(
      ["a", "The cylinders had different starting masses, so percentages give a fair comparison", "Roedd gan y silindrau fasau cychwynnol gwahanol, felly mae canrannau'n rhoi cymhariaeth deg"],
      ["b", "Percentages are always more accurate than masses", "Mae canrannau bob amser yn fwy manwl gywir na masau"],
      ["c", "The balance only measures percentages", "Dim ond canrannau mae'r glorian yn eu mesur"],
      ["d", "It removes the need to blot the cylinders dry", "Mae'n golygu nad oes angen sychu'r silindrau"],
    ),
    answer: "a",
    explanation: t(
      "Percentage change scales each result by its starting mass, so cylinders that started at different masses can be compared.",
      "Mae newid canrannol yn graddio pob canlyniad yn ôl ei fàs cychwynnol, felly mae modd cymharu silindrau a ddechreuodd ar fasau gwahanol.",
    ),
  },
];
