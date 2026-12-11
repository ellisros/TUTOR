import type { Lesson } from "@/lib/content/types";

// AQA GCSE Biology (8461) section 4.1.1. Welsh text is a draft awaiting teacher review.

const AQA = "aqa-gcse-biology";

export const eukaryotesProkaryotes: Lesson = {
  id: "bio-eukaryotes-prokaryotes",
  subjectId: "biology",
  topicId: "bio-cell-biology",
  minutes: 8,
  specRefs: [{ qualificationId: AQA, ref: "4.1.1.1" }],
  quiz: ["bio-c1", "bio-c2", "bio-c3"],
  cyStatus: "draft",
  title: {
    en: "Eukaryotic and prokaryotic cells",
    cy: "Celloedd ewcaryotig a phrocaryotig",
  },
  summary: {
    en: "The two kinds of cell, where each keeps its DNA, and how to compare their sizes.",
    cy: "Y ddau fath o gell, ble mae pob un yn cadw ei DNA, a sut i gymharu eu meintiau.",
  },
  body: {
    en: [
      { type: "p", text: "Every living thing is made of cells. Biologists sort cells into two groups, and the difference comes down to where the cell keeps its genetic material." },
      { type: "h", text: "Eukaryotic cells" },
      { type: "p", text: "Animal, plant and fungal cells are eukaryotic. All eukaryotic cells have a cell membrane, cytoplasm, and genetic material enclosed in a nucleus. The nucleus has its own membrane, so the DNA is kept apart from the rest of the cell." },
      { type: "h", text: "Prokaryotic cells" },
      { type: "p", text: "Bacteria are prokaryotes. A bacterial cell has a cell membrane, cytoplasm and a cell wall, but no nucleus. Its main DNA is a single loop that sits loose in the cytoplasm." },
      { type: "p", text: "Many bacteria also carry plasmids. These are small rings of DNA separate from the main loop. They often hold extra genes, such as genes that make the bacterium resistant to an antibiotic." },
      {
        type: "diagram",
        id: "bacterial-cell",
        caption: "A bacterial cell. There is no nucleus: the DNA loop and plasmids sit in the cytoplasm.",
        labels: { wall: "Cell wall", membrane: "Cell membrane", cytoplasm: "Cytoplasm", dna: "Loop of DNA", plasmid: "Plasmid" },
      },
      { type: "p", text: "Prokaryotic cells are much smaller than eukaryotic cells. A typical bacterium is between 1 and 10 micrometres long. Most animal and plant cells are between 10 and 100 micrometres across." },
      { type: "h", text: "Units and orders of magnitude" },
      { type: "p", text: "Cells are measured in micrometres (µm). There are 1000 µm in a millimetre, and even smaller structures such as ribosomes are measured in nanometres (nm)." },
      { type: "equation", text: "1 mm = 1000 µm        1 µm = 1000 nm" },
      { type: "p", text: "An order of magnitude is a factor of ten. If one thing is 100 times bigger than another, it is two orders of magnitude bigger, because 100 = 10²." },
      {
        type: "example",
        title: "How many orders of magnitude bigger?",
        steps: [
          "A cheek cell is 60 µm across. A bacterium is 0.6 µm long.",
          "Divide the larger size by the smaller one: 60 ÷ 0.6 = 100.",
          "100 = 10², so the power of ten tells you the answer.",
        ],
        answer: "The cheek cell is two orders of magnitude bigger.",
      },
      { type: "callout", tone: "exam", text: "When a question asks for a difference between the two cell types, write about both in the same sentence: \"Prokaryotic cells have no nucleus, but eukaryotic cells do.\" Describing only one cell type often loses the mark." },
      {
        type: "terms",
        items: [
          { id: "eukaryotic", term: "Eukaryotic cell", def: "A cell whose genetic material is enclosed in a nucleus. Animal, plant and fungal cells are eukaryotic." },
          { id: "prokaryotic", term: "Prokaryotic cell", def: "A cell with no nucleus. Its DNA is a single loop in the cytoplasm. Bacteria are prokaryotic." },
          { id: "plasmid", term: "Plasmid", def: "A small ring of DNA in many bacteria, separate from the main loop of DNA." },
          { id: "micrometre", term: "Micrometre (µm)", def: "One millionth of a metre. There are 1000 µm in 1 mm." },
          { id: "order-of-magnitude", term: "Order of magnitude", def: "A factor of ten. Something 1000 times larger is three orders of magnitude larger." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae pob peth byw wedi'i wneud o gelloedd. Mae biolegwyr yn rhannu celloedd yn ddau grŵp, ac mae'r gwahaniaeth yn dibynnu ar ble mae'r gell yn cadw ei defnydd genetig." },
      { type: "h", text: "Celloedd ewcaryotig" },
      { type: "p", text: "Mae celloedd anifeiliaid, planhigion a ffyngau yn ewcaryotig. Mae gan bob cell ewcaryotig gellbilen, cytoplasm, a defnydd genetig wedi'i amgáu mewn cnewyllyn. Mae gan y cnewyllyn ei bilen ei hun, felly mae'r DNA yn cael ei gadw ar wahân i weddill y gell." },
      { type: "h", text: "Celloedd procaryotig" },
      { type: "p", text: "Procaryotau yw bacteria. Mae gan gell bacteriwm gellbilen, cytoplasm a chellfur, ond dim cnewyllyn. Un ddolen yw ei phrif DNA, ac mae'n gorwedd yn rhydd yn y cytoplasm." },
      { type: "p", text: "Mae gan lawer o facteria blasmidau hefyd. Cylchoedd bach o DNA yw'r rhain, ar wahân i'r brif ddolen. Maen nhw'n aml yn cario genynnau ychwanegol, fel genynnau sy'n gwneud y bacteriwm yn gallu gwrthsefyll gwrthfiotig." },
      {
        type: "diagram",
        id: "bacterial-cell",
        caption: "Cell bacteriwm. Does dim cnewyllyn: mae'r ddolen DNA a'r plasmidau yn y cytoplasm.",
        labels: { wall: "Cellfur", membrane: "Cellbilen", cytoplasm: "Cytoplasm", dna: "Dolen o DNA", plasmid: "Plasmid" },
      },
      { type: "p", text: "Mae celloedd procaryotig yn llawer llai na chelloedd ewcaryotig. Mae bacteriwm nodweddiadol rhwng 1 a 10 micrometr o hyd. Mae'r rhan fwyaf o gelloedd anifeiliaid a phlanhigion rhwng 10 a 100 micrometr ar eu traws." },
      { type: "h", text: "Unedau a threfn maint" },
      { type: "p", text: "Rydyn ni'n mesur celloedd mewn micrometrau (µm). Mae 1000 µm mewn milimetr, ac mae adeileddau llai fyth, fel ribosomau, yn cael eu mesur mewn nanometrau (nm)." },
      { type: "equation", text: "1 mm = 1000 µm        1 µm = 1000 nm" },
      { type: "p", text: "Ffactor o ddeg yw trefn maint. Os yw un peth 100 gwaith yn fwy na rhywbeth arall, mae'n fwy o ddwy drefn maint, oherwydd 100 = 10²." },
      {
        type: "example",
        title: "Faint o drefnau maint yn fwy?",
        steps: [
          "Mae cell foch 60 µm ar ei thraws. Mae bacteriwm 0.6 µm o hyd.",
          "Rhannwch y maint mwyaf â'r lleiaf: 60 ÷ 0.6 = 100.",
          "100 = 10², felly mae'r pŵer o ddeg yn rhoi'r ateb.",
        ],
        answer: "Mae'r gell foch yn fwy o ddwy drefn maint.",
      },
      { type: "callout", tone: "exam", text: "Pan fydd cwestiwn yn gofyn am wahaniaeth rhwng y ddau fath o gell, ysgrifennwch am y ddau yn yr un frawddeg: \"Does gan gelloedd procaryotig ddim cnewyllyn, ond mae gan gelloedd ewcaryotig gnewyllyn.\" Os disgrifiwch chi un math o gell yn unig, gallwch golli'r marc." },
      {
        type: "terms",
        items: [
          { id: "eukaryotic", term: "Cell ewcaryotig", def: "Cell sydd â'i defnydd genetig wedi'i amgáu mewn cnewyllyn. Mae celloedd anifeiliaid, planhigion a ffyngau yn ewcaryotig." },
          { id: "prokaryotic", term: "Cell procaryotig", def: "Cell heb gnewyllyn. Un ddolen yn y cytoplasm yw ei DNA. Mae bacteria yn brocaryotig." },
          { id: "plasmid", term: "Plasmid", def: "Cylch bach o DNA mewn llawer o facteria, ar wahân i'r brif ddolen DNA." },
          { id: "micrometre", term: "Micrometr (µm)", def: "Miliynfed ran o fetr. Mae 1000 µm mewn 1 mm." },
          { id: "order-of-magnitude", term: "Trefn maint", def: "Ffactor o ddeg. Mae rhywbeth 1000 gwaith yn fwy yn fwy o dair trefn maint." },
        ],
      },
    ],
  },
};

export const animalPlantCells: Lesson = {
  id: "bio-animal-plant-cells",
  subjectId: "biology",
  topicId: "bio-cell-biology",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "4.1.1.2" }],
  quiz: ["bio-c4", "bio-c5", "bio-c6"],
  cyStatus: "draft",
  title: { en: "Animal and plant cells", cy: "Celloedd anifeiliaid a phlanhigion" },
  summary: {
    en: "The parts every animal and plant cell shares, the three extra parts plant cells have, and what each part does.",
    cy: "Y rhannau sydd gan bob cell anifail a phlanhigyn, y tair rhan ychwanegol sydd gan gelloedd planhigion, a beth mae pob rhan yn ei wneud.",
  },
  body: {
    en: [
      { type: "p", text: "Animal and plant cells are both eukaryotic, so they have a lot in common. Plant cells have a few extra structures that hold the plant up and let it make its own food." },
      { type: "h", text: "Parts found in both" },
      {
        type: "list",
        items: [
          "Nucleus: contains the genetic material, which controls what the cell does.",
          "Cytoplasm: a jelly-like liquid where most of the cell's chemical reactions happen. Enzymes in the cytoplasm control these reactions.",
          "Cell membrane: controls which substances pass into and out of the cell.",
          "Mitochondria: where aerobic respiration takes place, releasing energy the cell can use.",
          "Ribosomes: where proteins are made.",
        ],
      },
      {
        type: "diagram",
        id: "animal-cell",
        caption: "An animal cell, such as a cheek cell. Ribosomes are far too small to see at this scale and are drawn as dots.",
        labels: { nucleus: "Nucleus", cytoplasm: "Cytoplasm", membrane: "Cell membrane", mitochondrion: "Mitochondrion", ribosome: "Ribosomes" },
      },
      { type: "h", text: "Extra parts in plant cells" },
      {
        type: "list",
        items: [
          "Cell wall: made of cellulose. It strengthens the cell and keeps its shape.",
          "Chloroplasts: contain chlorophyll, a green pigment that absorbs light for photosynthesis.",
          "Permanent vacuole: a large space filled with cell sap. When it is full of water it keeps the cell firm.",
        ],
      },
      {
        type: "diagram",
        id: "plant-cell",
        caption: "A palisade cell from a leaf. It has all the parts of an animal cell plus a cell wall, chloroplasts and a permanent vacuole.",
        labels: { wall: "Cell wall", membrane: "Cell membrane", vacuole: "Permanent vacuole", chloroplast: "Chloroplast", nucleus: "Nucleus", cytoplasm: "Cytoplasm", mitochondrion: "Mitochondrion" },
      },
      { type: "callout", tone: "warning", text: "Not every plant cell has chloroplasts. Root cells are underground, get no light and cannot photosynthesise, so they have none. Questions about root hair cells often test this." },
      { type: "p", text: "Algae also have cellulose cell walls and chloroplasts. Bacteria have a cell wall too, but theirs is not made of cellulose." },
      { type: "callout", tone: "exam", text: "Write that respiration releases energy. Saying mitochondria \"make\" or \"produce\" energy is marked wrong, because energy cannot be created." },
      {
        type: "terms",
        items: [
          { id: "nucleus", term: "Nucleus", def: "Contains the genetic material that controls the activities of the cell." },
          { id: "cytoplasm", term: "Cytoplasm", def: "Jelly-like liquid where most chemical reactions happen, controlled by enzymes." },
          { id: "cell-membrane", term: "Cell membrane", def: "Controls the movement of substances into and out of the cell." },
          { id: "mitochondria", term: "Mitochondria", def: "Where aerobic respiration takes place, releasing energy." },
          { id: "ribosome", term: "Ribosome", def: "Where protein synthesis happens." },
          { id: "cell-wall", term: "Cell wall", def: "Made of cellulose in plants. Strengthens the cell." },
          { id: "chloroplast", term: "Chloroplast", def: "Contains chlorophyll, which absorbs light for photosynthesis." },
          { id: "vacuole", term: "Permanent vacuole", def: "Filled with cell sap. Keeps the plant cell firm." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae celloedd anifeiliaid a phlanhigion ill dwy yn ewcaryotig, felly mae llawer yn gyffredin rhyngddyn nhw. Mae gan gelloedd planhigion ambell adeiledd ychwanegol sy'n dal y planhigyn i fyny ac yn gadael iddo wneud ei fwyd ei hun." },
      { type: "h", text: "Rhannau sydd yn y ddwy" },
      {
        type: "list",
        items: [
          "Cnewyllyn: yn cynnwys y defnydd genetig, sy'n rheoli beth mae'r gell yn ei wneud.",
          "Cytoplasm: hylif tebyg i jeli lle mae'r rhan fwyaf o adweithiau cemegol y gell yn digwydd. Mae ensymau yn y cytoplasm yn rheoli'r adweithiau hyn.",
          "Cellbilen: yn rheoli pa sylweddau sy'n mynd i mewn i'r gell ac allan ohoni.",
          "Mitocondria: lle mae resbiradaeth aerobig yn digwydd, gan ryddhau egni y gall y gell ei ddefnyddio.",
          "Ribosomau: lle mae proteinau'n cael eu gwneud.",
        ],
      },
      {
        type: "diagram",
        id: "animal-cell",
        caption: "Cell anifail, fel cell foch. Mae ribosomau'n llawer rhy fach i'w gweld ar y raddfa hon, felly maen nhw wedi'u lluniadu fel dotiau.",
        labels: { nucleus: "Cnewyllyn", cytoplasm: "Cytoplasm", membrane: "Cellbilen", mitochondrion: "Mitocondrion", ribosome: "Ribosomau" },
      },
      { type: "h", text: "Rhannau ychwanegol mewn celloedd planhigion" },
      {
        type: "list",
        items: [
          "Cellfur: wedi'i wneud o gellwlos. Mae'n cryfhau'r gell ac yn cadw ei siâp.",
          "Cloroplastau: yn cynnwys cloroffyl, pigment gwyrdd sy'n amsugno golau ar gyfer ffotosynthesis.",
          "Gwagolyn parhaol: gofod mawr yn llawn nodd cell. Pan fydd yn llawn dŵr, mae'n cadw'r gell yn gadarn.",
        ],
      },
      {
        type: "diagram",
        id: "plant-cell",
        caption: "Cell balis o ddeilen. Mae ganddi holl rannau cell anifail, a hefyd cellfur, cloroplastau a gwagolyn parhaol.",
        labels: { wall: "Cellfur", membrane: "Cellbilen", vacuole: "Gwagolyn parhaol", chloroplast: "Cloroplast", nucleus: "Cnewyllyn", cytoplasm: "Cytoplasm", mitochondrion: "Mitocondrion" },
      },
      { type: "callout", tone: "warning", text: "Does gan bob cell planhigyn ddim cloroplastau. Mae celloedd gwreiddiau o dan y ddaear, dydyn nhw ddim yn cael golau ac ni allan nhw ffotosyntheseiddio, felly does ganddyn nhw ddim cloroplastau. Mae cwestiynau am gelloedd gwreiddflew yn aml yn profi hyn." },
      { type: "p", text: "Mae gan algâu gellfuriau cellwlos a chloroplastau hefyd. Mae gan facteria gellfur, ond dydy e ddim wedi'i wneud o gellwlos." },
      { type: "callout", tone: "exam", text: "Ysgrifennwch fod resbiradaeth yn rhyddhau egni. Mae dweud bod mitocondria yn \"gwneud\" neu'n \"cynhyrchu\" egni yn cael ei farcio'n anghywir, oherwydd does dim modd creu egni." },
      {
        type: "terms",
        items: [
          { id: "nucleus", term: "Cnewyllyn", def: "Yn cynnwys y defnydd genetig sy'n rheoli gweithgareddau'r gell." },
          { id: "cytoplasm", term: "Cytoplasm", def: "Hylif tebyg i jeli lle mae'r rhan fwyaf o adweithiau cemegol yn digwydd, wedi'u rheoli gan ensymau." },
          { id: "cell-membrane", term: "Cellbilen", def: "Yn rheoli symudiad sylweddau i mewn i'r gell ac allan ohoni." },
          { id: "mitochondria", term: "Mitocondria", def: "Lle mae resbiradaeth aerobig yn digwydd, gan ryddhau egni." },
          { id: "ribosome", term: "Ribosom", def: "Lle mae synthesis proteinau'n digwydd." },
          { id: "cell-wall", term: "Cellfur", def: "Wedi'i wneud o gellwlos mewn planhigion. Mae'n cryfhau'r gell." },
          { id: "chloroplast", term: "Cloroplast", def: "Yn cynnwys cloroffyl, sy'n amsugno golau ar gyfer ffotosynthesis." },
          { id: "vacuole", term: "Gwagolyn parhaol", def: "Yn llawn nodd cell. Mae'n cadw cell y planhigyn yn gadarn." },
        ],
      },
    ],
  },
};

export const microscopy: Lesson = {
  id: "bio-microscopy",
  subjectId: "biology",
  topicId: "bio-cell-biology",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: "4.1.1.5" }],
  quiz: ["bio-c7", "bio-c8", "bio-c9"],
  cyStatus: "draft",
  title: { en: "Microscopy and magnification", cy: "Microsgopeg a chwyddhad" },
  summary: {
    en: "Light and electron microscopes compared, and how to calculate magnification, image size and real size.",
    cy: "Cymharu microsgopau golau ac electron, a sut i gyfrifo chwyddhad, maint delwedd a maint go iawn.",
  },
  body: {
    en: [
      { type: "p", text: "Most cells are far too small to see with the naked eye. Light microscopes, first used in the 1600s, showed scientists that living things are made of cells. Electron microscopes arrived in the 1930s and showed much more detail inside them." },
      { type: "h", text: "Magnification and resolution" },
      { type: "p", text: "Magnification is how many times bigger the image is than the real object. Resolution is the ability to tell apart two points that are close together. A microscope with poor resolution can make an image bigger, but the detail just turns into a blur." },
      { type: "p", text: "Electron microscopes have much higher magnification and resolution than light microscopes. Biologists used them to see ribosomes and the folded inner membrane of mitochondria for the first time, which changed how they understood what goes on inside cells." },
      {
        type: "list",
        items: [
          "Light microscope: magnifies up to about ×2000 and can resolve details about 200 nm apart. It can be used to look at living cells, and it is cheap and portable.",
          "Electron microscope: magnifies up to about ×2 000 000 and can resolve details about 0.2 nm apart. Specimens must be dead and held in a vacuum, and the microscope is large and expensive.",
        ],
      },
      { type: "h", text: "Calculating magnification" },
      { type: "equation", text: "magnification = size of image ÷ size of real object" },
      { type: "p", text: "Make sure both sizes are in the same unit before you divide. Magnification has no unit, but you write it with a × sign, for example ×400." },
      {
        type: "example",
        title: "Finding the magnification",
        steps: [
          "A drawing of a cell is 20 mm wide. The real cell is 50 µm wide.",
          "Convert the image size to micrometres: 20 mm × 1000 = 20 000 µm.",
          "Divide the image size by the real size: 20 000 ÷ 50 = 400.",
        ],
        answer: "×400",
      },
      { type: "p", text: "You can rearrange the equation to find the real size: real size = image size ÷ magnification." },
      {
        type: "example",
        title: "Finding the real size",
        steps: [
          "A mitochondrion is 15 mm long in an electron micrograph taken at ×10 000.",
          "Real size = 15 mm ÷ 10 000 = 0.0015 mm.",
          "Convert to micrometres: 0.0015 × 1000 = 1.5 µm.",
        ],
        answer: "1.5 µm, which is 1.5 × 10⁻³ mm in standard form.",
      },
      { type: "callout", tone: "tip", text: "Draw a triangle with I (image) at the top and A (actual size) and M (magnification) along the bottom. Cover the one you want and the triangle shows the sum: I ÷ M, I ÷ A, or A × M." },
      { type: "callout", tone: "warning", text: "Most wrong answers come from mixing units. Convert millimetres to micrometres (× 1000) before you divide, then check that the answer is a sensible size for what you're looking at." },
      {
        type: "terms",
        items: [
          { id: "magnification", term: "Magnification", def: "How many times bigger the image is than the real object. Image size ÷ real size." },
          { id: "resolution", term: "Resolution", def: "The ability to distinguish between two points that are close together." },
          { id: "light-microscope", term: "Light microscope", def: "Uses light and lenses. Up to about ×2000. Can view living cells." },
          { id: "electron-microscope", term: "Electron microscope", def: "Uses a beam of electrons. Much higher magnification and resolution. Shows ribosomes and the inside of mitochondria." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae'r rhan fwyaf o gelloedd yn llawer rhy fach i'w gweld â'r llygad noeth. Cafodd microsgopau golau eu defnyddio gyntaf yn yr 1600au, a dangoson nhw i wyddonwyr fod pethau byw wedi'u gwneud o gelloedd. Daeth microsgopau electron yn yr 1930au, a dangoson nhw lawer mwy o fanylion y tu mewn i gelloedd." },
      { type: "h", text: "Chwyddhad a chydraniad" },
      { type: "p", text: "Chwyddhad yw sawl gwaith yn fwy yw'r ddelwedd na'r gwrthrych go iawn. Cydraniad yw'r gallu i wahaniaethu rhwng dau bwynt sy'n agos at ei gilydd. Gall microsgop â chydraniad gwael wneud delwedd yn fwy, ond mae'r manylion yn troi'n niwlog." },
      { type: "p", text: "Mae gan ficrosgopau electron chwyddhad a chydraniad llawer uwch na microsgopau golau. Gyda nhw, gwelodd biolegwyr ribosomau a philen fewnol blygedig mitocondria am y tro cyntaf, a newidiodd hynny eu dealltwriaeth o'r hyn sy'n digwydd y tu mewn i gelloedd." },
      {
        type: "list",
        items: [
          "Microsgop golau: yn chwyddo hyd at tua ×2000 ac yn gallu cydrannu manylion tua 200 nm oddi wrth ei gilydd. Mae modd ei ddefnyddio i edrych ar gelloedd byw, ac mae'n rhad ac yn hawdd ei gludo.",
          "Microsgop electron: yn chwyddo hyd at tua ×2 000 000 ac yn gallu cydrannu manylion tua 0.2 nm oddi wrth ei gilydd. Rhaid i sbesimenau fod yn farw ac mewn gwactod, ac mae'r microsgop yn fawr ac yn ddrud.",
        ],
      },
      { type: "h", text: "Cyfrifo chwyddhad" },
      { type: "equation", text: "chwyddhad = maint y ddelwedd ÷ maint y gwrthrych go iawn" },
      { type: "p", text: "Gwnewch yn siŵr bod y ddau faint yn yr un uned cyn rhannu. Does gan chwyddhad ddim uned, ond rydych chi'n ei ysgrifennu gydag arwydd ×, er enghraifft ×400." },
      {
        type: "example",
        title: "Darganfod y chwyddhad",
        steps: [
          "Mae lluniad o gell yn 20 mm o led. Mae'r gell go iawn yn 50 µm o led.",
          "Trowch faint y ddelwedd yn ficrometrau: 20 mm × 1000 = 20 000 µm.",
          "Rhannwch faint y ddelwedd â'r maint go iawn: 20 000 ÷ 50 = 400.",
        ],
        answer: "×400",
      },
      { type: "p", text: "Gallwch aildrefnu'r hafaliad i ddarganfod y maint go iawn: maint go iawn = maint y ddelwedd ÷ chwyddhad." },
      {
        type: "example",
        title: "Darganfod y maint go iawn",
        steps: [
          "Mae mitocondrion yn 15 mm o hyd mewn electronmicrograff ar ×10 000.",
          "Maint go iawn = 15 mm ÷ 10 000 = 0.0015 mm.",
          "Trowch yn ficrometrau: 0.0015 × 1000 = 1.5 µm.",
        ],
        answer: "1.5 µm, sef 1.5 × 10⁻³ mm ar ffurf safonol.",
      },
      { type: "callout", tone: "tip", text: "Lluniwch driongl gyda D (delwedd) ar y brig, a G (maint go iawn) a C (chwyddhad) ar y gwaelod. Gorchuddiwch yr un rydych chi ei eisiau ac mae'r triongl yn dangos y cyfrifiad: D ÷ C, D ÷ G, neu G × C." },
      { type: "callout", tone: "warning", text: "Mae'r rhan fwyaf o atebion anghywir yn dod o gymysgu unedau. Trowch filimetrau yn ficrometrau (× 1000) cyn rhannu, yna gwiriwch fod yr ateb yn faint synhwyrol i'r hyn rydych chi'n edrych arno." },
      {
        type: "terms",
        items: [
          { id: "magnification", term: "Chwyddhad", def: "Sawl gwaith yn fwy yw'r ddelwedd na'r gwrthrych go iawn. Maint y ddelwedd ÷ maint go iawn." },
          { id: "resolution", term: "Cydraniad", def: "Y gallu i wahaniaethu rhwng dau bwynt sy'n agos at ei gilydd." },
          { id: "light-microscope", term: "Microsgop golau", def: "Yn defnyddio golau a lensys. Hyd at tua ×2000. Mae'n gallu dangos celloedd byw." },
          { id: "electron-microscope", term: "Microsgop electron", def: "Yn defnyddio paladr o electronau. Chwyddhad a chydraniad llawer uwch. Mae'n dangos ribosomau a thu mewn mitocondria." },
        ],
      },
    ],
  },
};
