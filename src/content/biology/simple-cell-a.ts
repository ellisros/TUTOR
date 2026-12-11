import type { Block, Lesson } from "@/lib/content/types";
import type { L, Locale } from "@/lib/i18n/config";
import { animalPlantCells, eukaryotesProkaryotes } from "./lessons-cell-structure";
import { diffusion, osmosis } from "./lessons-transport";

// Plainer versions of the same lessons: shorter sentences, everyday words, same facts.
// Diagrams are reused from the standard lessons. Welsh text is a draft awaiting teacher review.

const diagram = (lesson: Lesson, locale: Locale, n = 0): Block => lesson.body[locale].filter((b) => b.type === "diagram")[n];

export const simpleCellA: Record<string, L<Block[]>> = {
  "bio-eukaryotes-prokaryotes": {
    en: [
      { type: "p", text: "Every living thing is made of cells. There are two kinds of cell. The difference is where each one keeps its DNA. DNA is the set of instructions that tells a cell what to do." },
      { type: "h", text: "Eukaryotic cells" },
      { type: "p", text: "Animal, plant and fungus cells are eukaryotic. They keep their DNA inside a nucleus. The nucleus has its own wall, so the DNA is kept away from the rest of the cell. These cells also have a cell membrane and cytoplasm." },
      { type: "h", text: "Prokaryotic cells" },
      { type: "p", text: "Bacteria are prokaryotic. They have no nucleus. Their DNA is one loop that floats in the cytoplasm. They also have a cell membrane, cytoplasm and a cell wall." },
      { type: "p", text: "Many bacteria also have plasmids. A plasmid is a small extra ring of DNA. It often carries useful genes, such as a gene that helps the bacterium survive an antibiotic." },
      diagram(eukaryotesProkaryotes, "en"),
      { type: "p", text: "Prokaryotic cells are much smaller. A bacterium is about 1 to 10 micrometres long. Most animal and plant cells are 10 to 100 micrometres across." },
      { type: "h", text: "Units and sizes" },
      { type: "p", text: "Cells are tiny, so we measure them in micrometres (µm). There are 1000 µm in 1 millimetre. Even smaller things are measured in nanometres (nm)." },
      { type: "equation", text: "1 mm = 1000 µm        1 µm = 1000 nm" },
      { type: "p", text: "An order of magnitude means a factor of ten. If something is 100 times bigger, it is 2 orders of magnitude bigger, because 100 = 10 × 10 = 10²." },
      {
        type: "example",
        title: "How many orders of magnitude bigger?",
        steps: [
          "A cheek cell is 60 µm across. A bacterium is 0.6 µm long.",
          "Divide big by small: 60 ÷ 0.6 = 100.",
          "100 = 10², so the answer is 2.",
        ],
        answer: "The cheek cell is 2 orders of magnitude bigger.",
      },
      { type: "callout", tone: "exam", text: "If a question asks for a difference, talk about both cell types in the same sentence: \"Prokaryotic cells have no nucleus, but eukaryotic cells do.\"" },
      {
        type: "terms",
        items: [
          { id: "eukaryotic", term: "Eukaryotic cell", def: "A cell with a nucleus. Animal, plant and fungus cells are eukaryotic." },
          { id: "prokaryotic", term: "Prokaryotic cell", def: "A cell with no nucleus. Its DNA is a loop in the cytoplasm. Bacteria are prokaryotic." },
          { id: "plasmid", term: "Plasmid", def: "A small extra ring of DNA in many bacteria." },
          { id: "micrometre", term: "Micrometre (µm)", def: "A very small unit of length. 1000 µm make 1 mm." },
          { id: "order-of-magnitude", term: "Order of magnitude", def: "A factor of ten. 1000 times bigger is 3 orders of magnitude bigger." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae pob peth byw wedi'i wneud o gelloedd. Mae dau fath o gell. Y gwahaniaeth yw ble mae pob un yn cadw ei DNA. DNA yw'r set o gyfarwyddiadau sy'n dweud wrth gell beth i'w wneud." },
      { type: "h", text: "Celloedd ewcaryotig" },
      { type: "p", text: "Mae celloedd anifeiliaid, planhigion a ffyngau yn ewcaryotig. Maen nhw'n cadw eu DNA y tu mewn i gnewyllyn. Mae gan y cnewyllyn ei wal ei hun, felly mae'r DNA yn cael ei gadw draw o weddill y gell. Mae gan y celloedd hyn gellbilen a chytoplasm hefyd." },
      { type: "h", text: "Celloedd procaryotig" },
      { type: "p", text: "Mae bacteria yn brocaryotig. Does ganddyn nhw ddim cnewyllyn. Un ddolen sy'n arnofio yn y cytoplasm yw eu DNA. Mae ganddyn nhw gellbilen, cytoplasm a chellfur hefyd." },
      { type: "p", text: "Mae gan lawer o facteria blasmidau hefyd. Cylch bach ychwanegol o DNA yw plasmid. Yn aml mae'n cario genynnau defnyddiol, fel genyn sy'n helpu'r bacteriwm i oroesi gwrthfiotig." },
      diagram(eukaryotesProkaryotes, "cy"),
      { type: "p", text: "Mae celloedd procaryotig yn llawer llai. Mae bacteriwm tua 1 i 10 micrometr o hyd. Mae'r rhan fwyaf o gelloedd anifeiliaid a phlanhigion 10 i 100 micrometr ar eu traws." },
      { type: "h", text: "Unedau a meintiau" },
      { type: "p", text: "Mae celloedd yn fach iawn, felly rydyn ni'n eu mesur mewn micrometrau (µm). Mae 1000 µm mewn 1 milimetr. Mae pethau llai fyth yn cael eu mesur mewn nanometrau (nm)." },
      { type: "equation", text: "1 mm = 1000 µm        1 µm = 1000 nm" },
      { type: "p", text: "Mae trefn maint yn golygu ffactor o ddeg. Os yw rhywbeth 100 gwaith yn fwy, mae'n fwy o 2 drefn maint, oherwydd 100 = 10 × 10 = 10²." },
      {
        type: "example",
        title: "Faint o drefnau maint yn fwy?",
        steps: [
          "Mae cell foch 60 µm ar ei thraws. Mae bacteriwm 0.6 µm o hyd.",
          "Rhannwch y mawr â'r bach: 60 ÷ 0.6 = 100.",
          "100 = 10², felly'r ateb yw 2.",
        ],
        answer: "Mae'r gell foch yn fwy o 2 drefn maint.",
      },
      { type: "callout", tone: "exam", text: "Os bydd cwestiwn yn gofyn am wahaniaeth, siaradwch am y ddau fath o gell yn yr un frawddeg: \"Does gan gelloedd procaryotig ddim cnewyllyn, ond mae gan gelloedd ewcaryotig gnewyllyn.\"" },
      {
        type: "terms",
        items: [
          { id: "eukaryotic", term: "Cell ewcaryotig", def: "Cell â chnewyllyn. Mae celloedd anifeiliaid, planhigion a ffyngau yn ewcaryotig." },
          { id: "prokaryotic", term: "Cell procaryotig", def: "Cell heb gnewyllyn. Dolen yn y cytoplasm yw ei DNA. Mae bacteria yn brocaryotig." },
          { id: "plasmid", term: "Plasmid", def: "Cylch bach ychwanegol o DNA mewn llawer o facteria." },
          { id: "micrometre", term: "Micrometr (µm)", def: "Uned fach iawn o hyd. Mae 1000 µm yn gwneud 1 mm." },
          { id: "order-of-magnitude", term: "Trefn maint", def: "Ffactor o ddeg. Mae 1000 gwaith yn fwy yn fwy o 3 trefn maint." },
        ],
      },
    ],
  },

  "bio-animal-plant-cells": {
    en: [
      { type: "p", text: "Animal and plant cells are both eukaryotic, so they share many parts. Plant cells have three extra parts. These help the plant stand up and make its own food." },
      { type: "h", text: "Parts in both" },
      {
        type: "list",
        items: [
          "Nucleus: holds the DNA and controls what the cell does.",
          "Cytoplasm: a jelly-like liquid where most of the cell's chemical reactions happen.",
          "Cell membrane: decides what can go into and out of the cell.",
          "Mitochondria: where respiration happens. Respiration releases energy for the cell.",
          "Ribosomes: where the cell makes proteins.",
        ],
      },
      diagram(animalPlantCells, "en", 0),
      { type: "h", text: "Extra parts in plant cells" },
      {
        type: "list",
        items: [
          "Cell wall: a tough layer made of cellulose. It holds the cell in shape.",
          "Chloroplasts: contain chlorophyll, a green substance that catches light for photosynthesis.",
          "Permanent vacuole: a big space full of cell sap. When it is full of water, the cell stays firm.",
        ],
      },
      diagram(animalPlantCells, "en", 1),
      { type: "callout", tone: "warning", text: "Not every plant cell has chloroplasts. Root cells are underground in the dark, so they can't photosynthesise and have none." },
      { type: "p", text: "Algae have a cellulose cell wall and chloroplasts too. Bacteria have a cell wall as well, but it isn't made of cellulose." },
      { type: "callout", tone: "exam", text: "Say respiration releases energy. Don't say mitochondria \"make\" energy, because energy can't be made." },
      {
        type: "terms",
        items: [
          { id: "nucleus", term: "Nucleus", def: "Holds the DNA and controls the cell." },
          { id: "cytoplasm", term: "Cytoplasm", def: "Jelly-like liquid where most reactions happen." },
          { id: "cell-membrane", term: "Cell membrane", def: "Controls what goes into and out of the cell." },
          { id: "mitochondria", term: "Mitochondria", def: "Where respiration releases energy." },
          { id: "ribosome", term: "Ribosome", def: "Where proteins are made." },
          { id: "cell-wall", term: "Cell wall", def: "A tough layer of cellulose in plant cells. It strengthens the cell." },
          { id: "chloroplast", term: "Chloroplast", def: "Contains chlorophyll, which catches light for photosynthesis." },
          { id: "vacuole", term: "Permanent vacuole", def: "A space full of cell sap. It keeps a plant cell firm." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae celloedd anifeiliaid a phlanhigion ill dwy yn ewcaryotig, felly maen nhw'n rhannu llawer o rannau. Mae gan gelloedd planhigion dair rhan ychwanegol. Mae'r rhain yn helpu'r planhigyn i sefyll i fyny ac i wneud ei fwyd ei hun." },
      { type: "h", text: "Rhannau yn y ddwy" },
      {
        type: "list",
        items: [
          "Cnewyllyn: yn dal y DNA ac yn rheoli beth mae'r gell yn ei wneud.",
          "Cytoplasm: hylif tebyg i jeli lle mae'r rhan fwyaf o adweithiau cemegol y gell yn digwydd.",
          "Cellbilen: yn penderfynu beth all fynd i mewn i'r gell ac allan ohoni.",
          "Mitocondria: lle mae resbiradaeth yn digwydd. Mae resbiradaeth yn rhyddhau egni i'r gell.",
          "Ribosomau: lle mae'r gell yn gwneud proteinau.",
        ],
      },
      diagram(animalPlantCells, "cy", 0),
      { type: "h", text: "Rhannau ychwanegol mewn celloedd planhigion" },
      {
        type: "list",
        items: [
          "Cellfur: haen gref wedi'i gwneud o gellwlos. Mae'n dal y gell yn ei siâp.",
          "Cloroplastau: yn cynnwys cloroffyl, sylwedd gwyrdd sy'n dal golau ar gyfer ffotosynthesis.",
          "Gwagolyn parhaol: gofod mawr yn llawn nodd cell. Pan fydd yn llawn dŵr, mae'r gell yn aros yn gadarn.",
        ],
      },
      diagram(animalPlantCells, "cy", 1),
      { type: "callout", tone: "warning", text: "Does gan bob cell planhigyn ddim cloroplastau. Mae celloedd gwreiddiau o dan y ddaear yn y tywyllwch, felly ni allan nhw ffotosyntheseiddio a does ganddyn nhw ddim un." },
      { type: "p", text: "Mae gan algâu gellfur cellwlos a chloroplastau hefyd. Mae gan facteria gellfur hefyd, ond dydy hwnnw ddim wedi'i wneud o gellwlos." },
      { type: "callout", tone: "exam", text: "Dywedwch fod resbiradaeth yn rhyddhau egni. Peidiwch â dweud bod mitocondria yn \"gwneud\" egni, oherwydd ni ellir gwneud egni." },
      {
        type: "terms",
        items: [
          { id: "nucleus", term: "Cnewyllyn", def: "Yn dal y DNA ac yn rheoli'r gell." },
          { id: "cytoplasm", term: "Cytoplasm", def: "Hylif tebyg i jeli lle mae'r rhan fwyaf o adweithiau'n digwydd." },
          { id: "cell-membrane", term: "Cellbilen", def: "Yn rheoli beth sy'n mynd i mewn i'r gell ac allan ohoni." },
          { id: "mitochondria", term: "Mitocondria", def: "Lle mae resbiradaeth yn rhyddhau egni." },
          { id: "ribosome", term: "Ribosom", def: "Lle mae proteinau'n cael eu gwneud." },
          { id: "cell-wall", term: "Cellfur", def: "Haen gref o gellwlos mewn celloedd planhigion. Mae'n cryfhau'r gell." },
          { id: "chloroplast", term: "Cloroplast", def: "Yn cynnwys cloroffyl, sy'n dal golau ar gyfer ffotosynthesis." },
          { id: "vacuole", term: "Gwagolyn parhaol", def: "Gofod yn llawn nodd cell. Mae'n cadw cell planhigyn yn gadarn." },
        ],
      },
    ],
  },

  "bio-diffusion": {
    en: [
      { type: "p", text: "Diffusion is when particles spread out. They move from where there are lots of them to where there are fewer. Particles of a gas, or particles dissolved in a liquid, can diffuse." },
      { type: "p", text: "The particles move about at random. In a crowded place, more of them leave than arrive, so they spread out. The cell uses no energy for this, so diffusion is a passive process." },
      diagram(diffusion, "en"),
      { type: "h", text: "Diffusion in living things" },
      {
        type: "list",
        items: [
          "In the lungs, oxygen diffuses from the air into the blood. Carbon dioxide diffuses the other way.",
          "Urea (a waste) diffuses out of cells into the blood. The blood carries it to the kidneys.",
          "In a leaf, carbon dioxide diffuses in through the stomata and oxygen diffuses out.",
        ],
      },
      { type: "h", text: "What makes diffusion faster" },
      {
        type: "list",
        items: [
          "A bigger difference in concentration. This difference is the concentration gradient. A steeper gradient means faster diffusion.",
          "A higher temperature. Warm particles move faster.",
          "A bigger surface area. More particles can cross at once.",
        ],
      },
      { type: "h", text: "Surface area to volume ratio" },
      { type: "p", text: "A tiny single-celled organism has a lot of surface compared with its size. Diffusion alone can supply everything it needs. A big organism has much less surface for its size, so diffusion is too slow to reach all of its cells." },
      {
        type: "example",
        title: "Comparing two cubes",
        steps: [
          "A 1 cm cube has a surface area of 6 × 1 × 1 = 6 cm² and a volume of 1 cm³. The ratio is 6 : 1.",
          "A 2 cm cube has a surface area of 6 × 2 × 2 = 24 cm² and a volume of 2 × 2 × 2 = 8 cm³. The ratio is 24 : 8, which is 3 : 1.",
        ],
        answer: "Making the cube twice as wide halves the ratio, from 6 : 1 to 3 : 1.",
      },
      { type: "p", text: "Big organisms use exchange surfaces, such as the alveoli in the lungs and the villi in the small intestine. A good exchange surface has a large surface area and a thin wall, so particles only have a short way to go. Animals also need a good blood supply, and for gas exchange, breathing (ventilation)." },
      { type: "callout", tone: "warning", text: "Particles don't stop moving when the concentrations are equal. They keep moving both ways. There is just no overall movement." },
      {
        type: "terms",
        items: [
          { id: "diffusion", term: "Diffusion", def: "Particles spreading out from where there are more of them to where there are fewer." },
          { id: "concentration-gradient", term: "Concentration gradient", def: "The difference in concentration between two places. A steeper gradient means faster diffusion." },
          { id: "passive", term: "Passive process", def: "A process that needs no energy from respiration." },
          { id: "sa-volume", term: "Surface area to volume ratio", def: "Surface area divided by volume. It gets smaller as an organism gets bigger." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Tryledu yw pan fydd gronynnau'n lledaenu. Maen nhw'n symud o le mae llawer ohonyn nhw i le mae llai. Gall gronynnau nwy, neu ronynnau wedi'u toddi mewn hylif, dryledu." },
      { type: "p", text: "Mae'r gronynnau'n symud o gwmpas ar hap. Mewn lle gorlawn, mae mwy ohonyn nhw'n gadael nag sy'n cyrraedd, felly maen nhw'n lledaenu. Does dim egni'n cael ei ddefnyddio gan y gell ar gyfer hyn, felly proses oddefol yw tryledu." },
      diagram(diffusion, "cy"),
      { type: "h", text: "Tryledu mewn pethau byw" },
      {
        type: "list",
        items: [
          "Yn yr ysgyfaint, mae ocsigen yn tryledu o'r aer i'r gwaed. Mae carbon deuocsid yn tryledu'r ffordd arall.",
          "Mae wrea (gwastraff) yn tryledu allan o gelloedd i'r gwaed. Mae'r gwaed yn ei gario i'r arennau.",
          "Mewn deilen, mae carbon deuocsid yn tryledu i mewn drwy'r stomata ac mae ocsigen yn tryledu allan.",
        ],
      },
      { type: "h", text: "Beth sy'n gwneud tryledu'n gyflymach" },
      {
        type: "list",
        items: [
          "Gwahaniaeth mwy mewn crynodiad. Y gwahaniaeth hwn yw'r graddiant crynodiad. Mae graddiant mwy serth yn golygu tryledu cyflymach.",
          "Tymheredd uwch. Mae gronynnau cynnes yn symud yn gyflymach.",
          "Arwynebedd arwyneb mwy. Gall mwy o ronynnau groesi ar unwaith.",
        ],
      },
      { type: "h", text: "Cymhareb arwynebedd arwyneb i gyfaint" },
      { type: "p", text: "Mae gan organeb un-gellog fach lawer o arwyneb o'i chymharu â'i maint. Gall tryledu ar ei ben ei hun gyflenwi popeth sydd ei angen arni. Mae gan organeb fawr lawer llai o arwyneb o'i chymharu â'i maint, felly mae tryledu yn rhy araf i gyrraedd ei holl gelloedd." },
      {
        type: "example",
        title: "Cymharu dau giwb",
        steps: [
          "Mae gan giwb 1 cm arwynebedd arwyneb o 6 × 1 × 1 = 6 cm² a chyfaint o 1 cm³. Y gymhareb yw 6 : 1.",
          "Mae gan giwb 2 cm arwynebedd arwyneb o 6 × 2 × 2 = 24 cm² a chyfaint o 2 × 2 × 2 = 8 cm³. Y gymhareb yw 24 : 8, sef 3 : 1.",
        ],
        answer: "Mae gwneud y ciwb ddwywaith mor llydan yn haneru'r gymhareb, o 6 : 1 i 3 : 1.",
      },
      { type: "p", text: "Mae organebau mawr yn defnyddio arwynebau cyfnewid, fel yr alfeoli yn yr ysgyfaint a'r filysau yn y coluddyn bach. Mae gan arwyneb cyfnewid da arwynebedd arwyneb mawr a wal denau, felly dim ond taith fer sydd gan ronynnau. Mae angen cyflenwad gwaed da ar anifeiliaid hefyd, ac ar gyfer cyfnewid nwyon, anadlu (awyru)." },
      { type: "callout", tone: "warning", text: "Dydy gronynnau ddim yn stopio symud pan fydd y crynodiadau'n gyfartal. Maen nhw'n dal i symud y ddwy ffordd. Does dim symudiad cyffredinol, dyna i gyd." },
      {
        type: "terms",
        items: [
          { id: "diffusion", term: "Tryledu", def: "Gronynnau'n lledaenu o le mae mwy ohonyn nhw i le mae llai." },
          { id: "concentration-gradient", term: "Graddiant crynodiad", def: "Y gwahaniaeth mewn crynodiad rhwng dau le. Mae graddiant mwy serth yn golygu tryledu cyflymach." },
          { id: "passive", term: "Proses oddefol", def: "Proses nad oes angen egni o resbiradaeth arni." },
          { id: "sa-volume", term: "Cymhareb arwynebedd arwyneb i gyfaint", def: "Arwynebedd arwyneb wedi'i rannu â'r cyfaint. Mae'n mynd yn llai wrth i organeb fynd yn fwy." },
        ],
      },
    ],
  },

  "bio-osmosis": {
    en: [
      { type: "p", text: "Osmosis is the movement of water through a special wall called a partially permeable membrane. The water moves from a weak (dilute) solution to a strong (concentrated) one." },
      { type: "p", text: "A partially permeable membrane lets small molecules such as water through, but not bigger ones such as sugar. Cell membranes work like this. The water moves towards the side with more dissolved stuff in it." },
      diagram(osmosis, "en"),
      { type: "h", text: "Cells in different solutions" },
      {
        type: "list",
        items: [
          "In pure water, an animal cell takes in water. It has no cell wall, so it can swell up and burst.",
          "In pure water, a plant cell also takes in water. Its cell wall stops it bursting, and the cell becomes turgid (swollen and firm). Turgid cells hold the plant up.",
          "In a concentrated solution, cells lose water. A plant cell goes flaccid (soft) and the plant wilts. If it loses even more water, the membrane pulls away from the cell wall. This is plasmolysis.",
        ],
      },
      { type: "h", text: "Required practical: osmosis in potato" },
      { type: "p", text: "You put potato pieces in sugar solutions of different strengths. Then you measure how much each piece changes in mass." },
      {
        type: "list",
        ordered: true,
        items: [
          "Cut potato cylinders of the same width and length.",
          "Blot each one dry, weigh it and write down its mass.",
          "Put one cylinder in each sugar solution. Leave them all for the same time.",
          "Take them out, blot them dry the same way and weigh them again.",
          "Work out the percentage change in mass for each cylinder.",
        ],
      },
      { type: "equation", text: "percentage change = (final mass − starting mass) ÷ starting mass × 100" },
      {
        type: "example",
        title: "Percentage change in mass",
        steps: [
          "A potato cylinder starts at 2.50 g and ends at 2.80 g.",
          "Change = 2.80 − 2.50 = 0.30 g.",
          "Percentage change = 0.30 ÷ 2.50 × 100 = 12%.",
        ],
        answer: "+12%. The cylinder gained mass, so the solution was weaker than the inside of the potato cells.",
      },
      { type: "p", text: "Plot percentage change against sugar concentration. Where the line crosses zero, the solution matches the inside of the potato cells. There, no water moves overall." },
      { type: "callout", tone: "exam", text: "Use percentage change, not just the change in grams. The cylinders don't start at exactly the same mass, and percentages make the comparison fair." },
      { type: "callout", tone: "warning", text: "Say water moves from a dilute solution to a more concentrated one. If you say \"high to low concentration\", it sounds like you mean the sugar, which is the wrong way round." },
      {
        type: "terms",
        items: [
          { id: "osmosis", term: "Osmosis", def: "Water moving from a dilute solution to a concentrated one through a partially permeable membrane." },
          { id: "partially-permeable", term: "Partially permeable membrane", def: "A wall that lets small molecules like water through but not bigger ones like sugar." },
          { id: "turgid", term: "Turgid", def: "A plant cell that is full of water, swollen and firm." },
          { id: "flaccid", term: "Flaccid", def: "A plant cell that has lost water and gone soft." },
          { id: "plasmolysis", term: "Plasmolysis", def: "When a plant cell loses so much water that its membrane pulls away from its cell wall." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Osmosis yw symudiad dŵr drwy wal arbennig o'r enw pilen led-athraidd. Mae'r dŵr yn symud o hydoddiant gwan (gwanedig) i un cryf (crynodedig)." },
      { type: "p", text: "Mae pilen led-athraidd yn gadael moleciwlau bach fel dŵr drwodd, ond nid rhai mwy fel siwgr. Mae cellbilenni yn gweithio fel hyn. Mae'r dŵr yn symud tuag at yr ochr sydd â mwy o bethau toddedig ynddi." },
      diagram(osmosis, "cy"),
      { type: "h", text: "Celloedd mewn gwahanol hydoddiannau" },
      {
        type: "list",
        items: [
          "Mewn dŵr pur, mae cell anifail yn cymryd dŵr i mewn. Does ganddi ddim cellfur, felly gall chwyddo a byrstio.",
          "Mewn dŵr pur, mae cell planhigyn hefyd yn cymryd dŵr i mewn. Mae ei chellfur yn ei hatal rhag byrstio, ac mae'r gell yn mynd yn chwydd (wedi chwyddo ac yn gadarn). Mae celloedd chwydd yn dal y planhigyn i fyny.",
          "Mewn hydoddiant crynodedig, mae celloedd yn colli dŵr. Mae cell planhigyn yn mynd yn llipa (meddal) ac mae'r planhigyn yn gwywo. Os bydd yn colli mwy fyth o ddŵr, mae'r bilen yn tynnu oddi wrth y cellfur. Dyma blasmolysis.",
        ],
      },
      { type: "h", text: "Arbrawf gofynnol: osmosis mewn tatws" },
      { type: "p", text: "Rydych chi'n rhoi darnau o datws mewn hydoddiannau siwgr o wahanol gryfderau. Yna rydych chi'n mesur faint mae màs pob darn yn newid." },
      {
        type: "list",
        ordered: true,
        items: [
          "Torrwch silindrau tatws o'r un lled a hyd.",
          "Sychwch bob un â phapur, pwyswch ef ac ysgrifennwch ei fàs.",
          "Rhowch un silindr ym mhob hydoddiant siwgr. Gadewch nhw i gyd am yr un amser.",
          "Tynnwch nhw allan, sychwch nhw yn yr un ffordd a phwyswch nhw eto.",
          "Cyfrifwch y newid canrannol mewn màs ar gyfer pob silindr.",
        ],
      },
      { type: "equation", text: "newid canrannol = (màs terfynol − màs cychwynnol) ÷ màs cychwynnol × 100" },
      {
        type: "example",
        title: "Newid canrannol mewn màs",
        steps: [
          "Mae silindr tatws yn dechrau ar 2.50 g ac yn gorffen ar 2.80 g.",
          "Newid = 2.80 − 2.50 = 0.30 g.",
          "Newid canrannol = 0.30 ÷ 2.50 × 100 = 12%.",
        ],
        answer: "+12%. Enillodd y silindr fàs, felly roedd yr hydoddiant yn wannach na thu mewn celloedd y tatws.",
      },
      { type: "p", text: "Plotiwch y newid canrannol yn erbyn crynodiad y siwgr. Lle mae'r llinell yn croesi sero, mae'r hydoddiant yn cyd-fynd â thu mewn celloedd y tatws. Yno, does dim dŵr yn symud yn gyffredinol." },
      { type: "callout", tone: "exam", text: "Defnyddiwch newid canrannol, nid dim ond y newid mewn gramau. Dydy'r silindrau ddim yn dechrau ar yr un màs yn union, ac mae canrannau yn gwneud y gymhariaeth yn deg." },
      { type: "callout", tone: "warning", text: "Dywedwch fod dŵr yn symud o hydoddiant gwanedig i un mwy crynodedig. Os dywedwch chi \"o grynodiad uchel i isel\", mae'n swnio fel eich bod yn golygu'r siwgr, sef y ffordd anghywir." },
      {
        type: "terms",
        items: [
          { id: "osmosis", term: "Osmosis", def: "Dŵr yn symud o hydoddiant gwanedig i un crynodedig drwy bilen led-athraidd." },
          { id: "partially-permeable", term: "Pilen led-athraidd", def: "Wal sy'n gadael moleciwlau bach fel dŵr drwodd ond nid rhai mwy fel siwgr." },
          { id: "turgid", term: "Chwydd", def: "Cell planhigyn sy'n llawn dŵr, wedi chwyddo ac yn gadarn." },
          { id: "flaccid", term: "Llipa", def: "Cell planhigyn sydd wedi colli dŵr ac wedi mynd yn feddal." },
          { id: "plasmolysis", term: "Plasmolysis", def: "Pan fydd cell planhigyn yn colli cymaint o ddŵr nes bod ei philen yn tynnu oddi wrth ei chellfur." },
        ],
      },
    ],
  },
};
