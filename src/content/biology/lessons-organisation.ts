import type { Lesson } from "@/lib/content/types";

// AQA GCSE Biology (8461) sections 4.2.1 and 4.2.2.1. Welsh text is a draft awaiting teacher review.

const AQA = "aqa-gcse-biology";

export const levelsOfOrganisation: Lesson = {
  id: "bio-levels-organisation",
  subjectId: "biology",
  topicId: "bio-organisation",
  minutes: 8,
  specRefs: [{ qualificationId: AQA, ref: "4.2.1" }],
  quiz: ["bio-c45", "bio-c46", "bio-c47"],
  cyStatus: "draft",
  title: { en: "Cells, tissues, organs and organ systems", cy: "Celloedd, meinweoedd, organau a systemau organau" },
  summary: {
    en: "How cells are built up into whole organisms, using the stomach and the digestive system as the example.",
    cy: "Sut mae celloedd yn cael eu hadeiladu'n organebau cyfan, gan ddefnyddio'r stumog a'r system dreulio fel enghraifft.",
  },
  body: {
    en: [
      { type: "p", text: "Large organisms are made of many cells, but those cells don't work alone. They are arranged in levels, and each level does a more complex job than the one below it." },
      {
        type: "list",
        ordered: true,
        items: [
          "Cell: the basic building block of all living things.",
          "Tissue: a group of similar cells that work together to carry out a particular function.",
          "Organ: a group of different tissues that work together to perform a certain function.",
          "Organ system: a group of organs that work together to perform a function in the body.",
          "Organism: the whole living thing, made up of organ systems working together.",
        ],
      },
      { type: "h", text: "Example: the stomach" },
      { type: "p", text: "The stomach is an organ because it contains several different tissues that work together to break down food:" },
      {
        type: "list",
        items: [
          "Muscular tissue contracts to churn the food and mix it with digestive juices.",
          "Glandular tissue makes the digestive juices, which contain enzymes and hydrochloric acid.",
          "Epithelial tissue covers the inside and outside surfaces of the stomach.",
        ],
      },
      { type: "h", text: "Example: the digestive system" },
      { type: "p", text: "The stomach is one of the organs of the digestive system. The system's job is to digest food and absorb the useful molecules into the blood. It also includes the salivary glands, the liver, the pancreas, the small intestine and the large intestine." },
      { type: "callout", tone: "exam", text: "To explain why something is an organ rather than a tissue, name at least two different tissues and say that they work together. A tissue is made of just one type of cell." },
      {
        type: "terms",
        items: [
          { id: "tissue", term: "Tissue", def: "A group of similar cells that work together to carry out a particular function." },
          { id: "organ", term: "Organ", def: "A group of different tissues that work together to perform a certain function." },
          { id: "organ-system", term: "Organ system", def: "A group of organs that work together to perform a function in the body." },
          { id: "epithelial", term: "Epithelial tissue", def: "Tissue that covers the inside and outside surfaces of organs." },
          { id: "glandular", term: "Glandular tissue", def: "Tissue that makes and releases substances such as enzymes and hormones." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae organebau mawr wedi'u gwneud o lawer o gelloedd, ond dydy'r celloedd hynny ddim yn gweithio ar eu pennau eu hunain. Maen nhw wedi'u trefnu mewn lefelau, ac mae pob lefel yn gwneud swydd fwy cymhleth na'r un oddi tani." },
      {
        type: "list",
        ordered: true,
        items: [
          "Cell: bloc adeiladu sylfaenol pob peth byw.",
          "Meinwe: grŵp o gelloedd tebyg sy'n gweithio gyda'i gilydd i gyflawni swyddogaeth benodol.",
          "Organ: grŵp o feinweoedd gwahanol sy'n gweithio gyda'i gilydd i gyflawni swyddogaeth benodol.",
          "System organau: grŵp o organau sy'n gweithio gyda'i gilydd i gyflawni swyddogaeth yn y corff.",
          "Organeb: y peth byw cyfan, wedi'i wneud o systemau organau sy'n gweithio gyda'i gilydd.",
        ],
      },
      { type: "h", text: "Enghraifft: y stumog" },
      { type: "p", text: "Mae'r stumog yn organ oherwydd bod ynddi sawl meinwe wahanol sy'n gweithio gyda'i gilydd i dorri bwyd i lawr:" },
      {
        type: "list",
        items: [
          "Mae meinwe gyhyrol yn cyfangu i gorddi'r bwyd a'i gymysgu â sudd treulio.",
          "Mae meinwe chwarennol yn gwneud y sudd treulio, sy'n cynnwys ensymau ac asid hydroclorig.",
          "Mae meinwe epitheliwm yn gorchuddio arwynebau mewnol ac allanol y stumog.",
        ],
      },
      { type: "h", text: "Enghraifft: y system dreulio" },
      { type: "p", text: "Mae'r stumog yn un o organau'r system dreulio. Swydd y system yw treulio bwyd ac amsugno'r moleciwlau defnyddiol i'r gwaed. Mae hefyd yn cynnwys y chwarennau poer, yr afu, y pancreas, y coluddyn bach a'r coluddyn mawr." },
      { type: "callout", tone: "exam", text: "I esbonio pam mae rhywbeth yn organ yn hytrach na meinwe, enwch o leiaf ddwy feinwe wahanol a dywedwch eu bod yn gweithio gyda'i gilydd. Dim ond un math o gell sydd mewn meinwe." },
      {
        type: "terms",
        items: [
          { id: "tissue", term: "Meinwe", def: "Grŵp o gelloedd tebyg sy'n gweithio gyda'i gilydd i gyflawni swyddogaeth benodol." },
          { id: "organ", term: "Organ", def: "Grŵp o feinweoedd gwahanol sy'n gweithio gyda'i gilydd i gyflawni swyddogaeth benodol." },
          { id: "organ-system", term: "System organau", def: "Grŵp o organau sy'n gweithio gyda'i gilydd i gyflawni swyddogaeth yn y corff." },
          { id: "epithelial", term: "Meinwe epitheliwm", def: "Meinwe sy'n gorchuddio arwynebau mewnol ac allanol organau." },
          { id: "glandular", term: "Meinwe chwarennol", def: "Meinwe sy'n gwneud ac yn rhyddhau sylweddau fel ensymau a hormonau." },
        ],
      },
    ],
  },
};

export const digestion: Lesson = {
  id: "bio-digestion",
  subjectId: "biology",
  topicId: "bio-organisation",
  minutes: 14,
  specRefs: [{ qualificationId: AQA, ref: "4.2.2.1" }],
  quiz: ["bio-c50", "bio-c51", "bio-c53"],
  cyStatus: "draft",
  title: { en: "Digestion, bile and food tests", cy: "Treuliad, bustl a phrofion bwyd" },
  summary: {
    en: "Which enzymes break down which foods, the job of bile, and how to test a sample for sugars, starch, protein and fat.",
    cy: "Pa ensymau sy'n torri pa fwydydd i lawr, swydd bustl, a sut i brofi sampl am siwgrau, startsh, protein a braster.",
  },
  body: {
    en: [
      { type: "p", text: "Food contains large molecules that are too big to pass through the wall of the gut into the blood. Digestion breaks them into small, soluble molecules that can be absorbed. Digestive enzymes do the breaking down." },
      { type: "h", text: "The three main enzymes" },
      {
        type: "list",
        items: [
          "Carbohydrases break down carbohydrates into simple sugars. Amylase is a carbohydrase that breaks starch down into sugars. It is made in the salivary glands, the pancreas and the small intestine.",
          "Proteases break down proteins into amino acids. They are made in the stomach, the pancreas and the small intestine.",
          "Lipases break down lipids (fats and oils) into glycerol and fatty acids. They are made in the pancreas and the small intestine.",
        ],
      },
      { type: "p", text: "The small soluble molecules produced are absorbed into the blood. The body uses them to build new carbohydrates, proteins and lipids. Some glucose is used for respiration." },
      { type: "h", text: "Bile" },
      { type: "p", text: "Bile is made in the liver and stored in the gall bladder. It is released into the small intestine. Bile does two jobs:" },
      {
        type: "list",
        items: [
          "It is alkaline, so it neutralises the hydrochloric acid that comes from the stomach. This gives the enzymes in the small intestine a pH at which they work well.",
          "It emulsifies fat, breaking large droplets into smaller ones. The droplets have a bigger surface area, so lipase can break the fat down faster.",
        ],
      },
      { type: "callout", tone: "warning", text: "Bile is not an enzyme and it doesn't digest fat chemically. It only breaks fat into smaller droplets. Lipase does the chemical breakdown." },
      { type: "h", text: "Food tests" },
      {
        type: "list",
        items: [
          "Sugars (reducing sugars): add Benedict's solution and heat in a water bath. The blue solution goes green, yellow, orange or brick red, depending on how much sugar there is.",
          "Starch: add iodine solution. It changes from browny-orange to blue-black.",
          "Protein: add biuret solution. It changes from blue to purple (lilac).",
          "Lipids: mix the sample with ethanol, then pour the mixture into water. A cloudy white emulsion shows that lipid is present.",
        ],
      },
      { type: "callout", tone: "exam", text: "Quote the colour before and after. 'It changes colour' earns nothing, but 'blue to brick red' does." },
      {
        type: "terms",
        items: [
          { id: "digestion", term: "Digestion", def: "Breaking large food molecules down into small soluble molecules that can be absorbed." },
          { id: "carbohydrase", term: "Carbohydrase", def: "An enzyme that breaks carbohydrates down into simple sugars." },
          { id: "protease", term: "Protease", def: "An enzyme that breaks proteins down into amino acids." },
          { id: "lipase", term: "Lipase", def: "An enzyme that breaks lipids down into glycerol and fatty acids." },
          { id: "bile", term: "Bile", def: "An alkaline liquid made in the liver that neutralises stomach acid and emulsifies fat." },
          { id: "emulsify", term: "Emulsify", def: "Break large fat droplets into smaller ones, giving a larger surface area." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae bwyd yn cynnwys moleciwlau mawr sy'n rhy fawr i fynd drwy wal y perfedd i'r gwaed. Mae treuliad yn eu torri'n foleciwlau bach, hydawdd y gellir eu hamsugno. Ensymau treulio sy'n gwneud y torri i lawr." },
      { type: "h", text: "Y tri phrif ensym" },
      {
        type: "list",
        items: [
          "Mae carbohydrasau yn torri carbohydradau i lawr yn siwgrau syml. Carbohydras sy'n torri startsh i lawr yn siwgrau yw amylas. Caiff ei wneud yn y chwarennau poer, y pancreas a'r coluddyn bach.",
          "Mae proteasau yn torri proteinau i lawr yn asidau amino. Cânt eu gwneud yn y stumog, y pancreas a'r coluddyn bach.",
          "Mae lipasau yn torri lipidau (brasterau ac olewau) i lawr yn glyserol ac asidau brasterog. Cânt eu gwneud yn y pancreas a'r coluddyn bach.",
        ],
      },
      { type: "p", text: "Caiff y moleciwlau bach, hydawdd a gynhyrchir eu hamsugno i'r gwaed. Mae'r corff yn eu defnyddio i adeiladu carbohydradau, proteinau a lipidau newydd. Defnyddir peth glwcos ar gyfer resbiradaeth." },
      { type: "h", text: "Bustl" },
      { type: "p", text: "Caiff bustl ei wneud yn yr afu a'i storio yn y goden fustl. Caiff ei ryddhau i'r coluddyn bach. Mae bustl yn gwneud dwy swydd:" },
      {
        type: "list",
        items: [
          "Mae'n alcalïaidd, felly mae'n niwtraleiddio'r asid hydroclorig sy'n dod o'r stumog. Mae hyn yn rhoi pH i'r ensymau yn y coluddyn bach lle maen nhw'n gweithio'n dda.",
          "Mae'n emwlseiddio braster, gan dorri defnynnau mawr yn rhai llai. Mae gan y defnynnau arwynebedd arwyneb mwy, felly gall lipas dorri'r braster i lawr yn gyflymach.",
        ],
      },
      { type: "callout", tone: "warning", text: "Dydy bustl ddim yn ensym ac nid yw'n treulio braster yn gemegol. Dim ond torri braster yn ddefnynnau llai y mae'n ei wneud. Lipas sy'n gwneud y dadelfeniad cemegol." },
      { type: "h", text: "Profion bwyd" },
      {
        type: "list",
        items: [
          "Siwgrau (siwgrau rhydwythol): ychwanegwch hydoddiant Benedict a gwresogwch mewn baddon dŵr. Mae'r hydoddiant glas yn troi'n wyrdd, melyn, oren neu goch brics, yn dibynnu faint o siwgr sydd yno.",
          "Startsh: ychwanegwch hydoddiant ïodin. Mae'n newid o oren-frown i las-ddu.",
          "Protein: ychwanegwch hydoddiant biwret. Mae'n newid o las i borffor (lelog).",
          "Lipidau: cymysgwch y sampl ag ethanol, yna arllwyswch y cymysgedd i ddŵr. Mae emwlsiwn gwyn cymylog yn dangos bod lipid yn bresennol.",
        ],
      },
      { type: "callout", tone: "exam", text: "Dyfynnwch y lliw cyn ac ar ôl. Dydy 'mae'n newid lliw' ddim yn ennill dim, ond mae 'glas i goch brics' yn ennill marc." },
      {
        type: "terms",
        items: [
          { id: "digestion", term: "Treuliad", def: "Torri moleciwlau bwyd mawr i lawr yn foleciwlau bach, hydawdd y gellir eu hamsugno." },
          { id: "carbohydrase", term: "Carbohydras", def: "Ensym sy'n torri carbohydradau i lawr yn siwgrau syml." },
          { id: "protease", term: "Proteas", def: "Ensym sy'n torri proteinau i lawr yn asidau amino." },
          { id: "lipase", term: "Lipas", def: "Ensym sy'n torri lipidau i lawr yn glyserol ac asidau brasterog." },
          { id: "bile", term: "Bustl", def: "Hylif alcalïaidd a wneir yn yr afu sy'n niwtraleiddio asid y stumog ac yn emwlseiddio braster." },
          { id: "emulsify", term: "Emwlseiddio", def: "Torri defnynnau braster mawr yn rhai llai, gan roi arwynebedd arwyneb mwy." },
        ],
      },
    ],
  },
};

export const enzymes: Lesson = {
  id: "bio-enzymes",
  subjectId: "biology",
  topicId: "bio-organisation",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: "4.2.2.1" }],
  quiz: ["bio-c55", "bio-c56", "bio-c57"],
  cyStatus: "draft",
  title: { en: "How enzymes work", cy: "Sut mae ensymau'n gweithio" },
  summary: {
    en: "The lock and key model, why temperature and pH matter, and the required practical on amylase and pH.",
    cy: "Y model clo ac allwedd, pam mae tymheredd a pH yn bwysig, a'r arbrawf gofynnol ar amylas a pH.",
  },
  body: {
    en: [
      { type: "p", text: "A catalyst speeds up a reaction without being used up. Enzymes are biological catalysts, and they are proteins. Living cells need them because reactions would otherwise be far too slow at body temperature." },
      { type: "h", text: "The lock and key model" },
      { type: "p", text: "Each enzyme has an active site, a region with a specific shape. The substance the enzyme acts on, the substrate, has a shape that fits into the active site, like a key in a lock. The enzyme and substrate join, the reaction happens, and the products are released. Because the shape has to match, each enzyme works on only one kind of substrate." },
      { type: "h", text: "Temperature and pH" },
      { type: "p", text: "Raising the temperature makes particles move faster, so the enzyme and substrate collide more often and the rate goes up. Above the enzyme's optimum temperature the rate drops quickly. The bonds holding the protein in shape break and the active site changes shape. The substrate no longer fits. The enzyme is denatured, and this can't be reversed." },
      { type: "p", text: "pH works in a similar way. Each enzyme has an optimum pH, and a pH that is too high or too low also denatures it. Optimum pH varies. Protease in the stomach works best at about pH 2, while amylase in the mouth works best at about neutral." },
      { type: "equation", text: "rate of reaction = amount of product formed ÷ time" },
      {
        type: "example",
        title: "Working out a rate",
        steps: [
          "An enzyme produces 60 cm³ of gas in 120 seconds.",
          "Rate = 60 ÷ 120.",
          "Rate = 0.5 cm³ per second.",
        ],
        answer: "0.5 cm³/s",
      },
      { type: "h", text: "Required practical: effect of pH on amylase" },
      {
        type: "list",
        ordered: true,
        items: [
          "Put a drop of iodine solution in each well of a spotting tile.",
          "Mix amylase, starch solution and a buffer solution of a chosen pH in a test tube, and keep it at a constant temperature.",
          "Every 30 seconds, take a drop of the mixture and add it to a well of iodine.",
          "Record the time at which the iodine stops turning blue-black. This means all the starch has gone.",
          "Repeat with buffers of different pH. A shorter time means a faster rate.",
        ],
      },
      { type: "callout", tone: "exam", text: "Say 'the active site changes shape so the substrate no longer fits'. Don't say the enzyme has 'died'. Enzymes are not alive." },
      {
        type: "terms",
        items: [
          { id: "catalyst", term: "Catalyst", def: "A substance that speeds up a reaction without being used up." },
          { id: "active-site", term: "Active site", def: "The part of an enzyme with a specific shape where the substrate binds." },
          { id: "substrate", term: "Substrate", def: "The substance an enzyme acts on." },
          { id: "denatured", term: "Denatured", def: "Describes an enzyme whose active site has changed shape so it can no longer work." },
          { id: "optimum", term: "Optimum", def: "The temperature or pH at which an enzyme works fastest." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae catalydd yn cyflymu adwaith heb gael ei ddefnyddio. Catalyddion biolegol yw ensymau, ac maen nhw'n broteinau. Mae celloedd byw eu hangen oherwydd y byddai adweithiau'n llawer rhy araf ar dymheredd y corff hebddyn nhw." },
      { type: "h", text: "Y model clo ac allwedd" },
      { type: "p", text: "Mae gan bob ensym safle actif, rhanbarth â siâp penodol. Mae gan y sylwedd mae'r ensym yn gweithredu arno, y swbstrad, siâp sy'n ffitio i mewn i'r safle actif, fel allwedd mewn clo. Mae'r ensym a'r swbstrad yn uno, mae'r adwaith yn digwydd, ac mae'r cynhyrchion yn cael eu rhyddhau. Gan fod yn rhaid i'r siâp gyd-fynd, dim ond ar un math o swbstrad mae pob ensym yn gweithio." },
      { type: "h", text: "Tymheredd a pH" },
      { type: "p", text: "Mae codi'r tymheredd yn gwneud i ronynnau symud yn gyflymach, felly mae'r ensym a'r swbstrad yn gwrthdaro'n amlach ac mae'r gyfradd yn codi. Uwchlaw tymheredd optimwm yr ensym mae'r gyfradd yn gostwng yn gyflym. Mae'r bondiau sy'n dal y protein yn ei siâp yn torri ac mae'r safle actif yn newid siâp. Dydy'r swbstrad ddim yn ffitio mwyach. Mae'r ensym wedi'i ddadnatureiddio, ac ni ellir gwrthdroi hyn." },
      { type: "p", text: "Mae pH yn gweithio mewn ffordd debyg. Mae gan bob ensym pH optimwm, ac mae pH sy'n rhy uchel neu'n rhy isel yn ei ddadnatureiddio hefyd. Mae pH optimwm yn amrywio. Mae proteas yn y stumog yn gweithio orau ar tua pH 2, tra bo amylas yn y geg yn gweithio orau ar tua niwtral." },
      { type: "equation", text: "cyfradd adwaith = faint o gynnyrch a ffurfir ÷ amser" },
      {
        type: "example",
        title: "Cyfrifo cyfradd",
        steps: [
          "Mae ensym yn cynhyrchu 60 cm³ o nwy mewn 120 eiliad.",
          "Cyfradd = 60 ÷ 120.",
          "Cyfradd = 0.5 cm³ yr eiliad.",
        ],
        answer: "0.5 cm³/s",
      },
      { type: "h", text: "Arbrawf gofynnol: effaith pH ar amylas" },
      {
        type: "list",
        ordered: true,
        items: [
          "Rhowch ddiferyn o hydoddiant ïodin ym mhob ffynnon o deilsen smotio.",
          "Cymysgwch amylas, hydoddiant startsh a hydoddiant byffer â pH dewisol mewn tiwb profi, a'i gadw ar dymheredd cyson.",
          "Bob 30 eiliad, cymerwch ddiferyn o'r cymysgedd a'i ychwanegu at ffynnon o ïodin.",
          "Cofnodwch yr amser pan fydd yr ïodin yn rhoi'r gorau i droi'n las-ddu. Mae hyn yn golygu bod yr holl startsh wedi mynd.",
          "Ailadroddwch gyda byfferau o wahanol pH. Mae amser byrrach yn golygu cyfradd gyflymach.",
        ],
      },
      { type: "callout", tone: "exam", text: "Dywedwch 'mae'r safle actif yn newid siâp felly nid yw'r swbstrad yn ffitio mwyach'. Peidiwch â dweud bod yr ensym wedi 'marw'. Dydy ensymau ddim yn fyw." },
      {
        type: "terms",
        items: [
          { id: "catalyst", term: "Catalydd", def: "Sylwedd sy'n cyflymu adwaith heb gael ei ddefnyddio." },
          { id: "active-site", term: "Safle actif", def: "Y rhan o ensym â siâp penodol lle mae'r swbstrad yn glynu." },
          { id: "substrate", term: "Swbstrad", def: "Y sylwedd mae ensym yn gweithredu arno." },
          { id: "denatured", term: "Wedi'i ddadnatureiddio", def: "Yn disgrifio ensym y mae ei safle actif wedi newid siâp fel na all weithio mwyach." },
          { id: "optimum", term: "Optimwm", def: "Y tymheredd neu'r pH lle mae ensym yn gweithio gyflymaf." },
        ],
      },
    ],
  },
};
