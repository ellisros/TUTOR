import type { Block } from "@/lib/content/types";
import type { L } from "@/lib/i18n/config";

// Plainer versions of the organisation lessons: shorter sentences, everyday words, same facts.
// Welsh text is a draft awaiting teacher review.

export const simpleOrganisation: Record<string, L<Block[]>> = {
  "bio-levels-organisation": {
    en: [
      { type: "p", text: "Big living things are made of lots of cells, but the cells don't work alone. They are arranged in levels. Each level does a bigger job than the one below." },
      {
        type: "list",
        ordered: true,
        items: [
          "Cell: the basic building block of living things.",
          "Tissue: a group of similar cells doing the same job.",
          "Organ: a group of different tissues working together.",
          "Organ system: a group of organs working together.",
          "Organism: the whole living thing.",
        ],
      },
      { type: "h", text: "Example: the stomach" },
      { type: "p", text: "The stomach is an organ because it is made of different tissues that work together to break down food:" },
      {
        type: "list",
        items: [
          "Muscular tissue squeezes and churns the food.",
          "Glandular tissue makes digestive juices with enzymes and acid in them.",
          "Epithelial tissue covers the inside and outside of the stomach.",
        ],
      },
      { type: "h", text: "Example: the digestive system" },
      { type: "p", text: "The stomach is one organ in the digestive system. The system digests food and moves the useful parts into the blood. It also includes the salivary glands, liver, pancreas, small intestine and large intestine." },
      { type: "callout", tone: "exam", text: "To explain why something is an organ and not a tissue, name two different tissues and say they work together. A tissue has only one type of cell." },
      {
        type: "terms",
        items: [
          { id: "tissue", term: "Tissue", def: "A group of similar cells doing the same job." },
          { id: "organ", term: "Organ", def: "A group of different tissues working together." },
          { id: "organ-system", term: "Organ system", def: "A group of organs working together." },
          { id: "epithelial", term: "Epithelial tissue", def: "Tissue that covers the inside and outside surfaces of organs." },
          { id: "glandular", term: "Glandular tissue", def: "Tissue that makes substances such as enzymes and hormones." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae pethau byw mawr wedi'u gwneud o lawer o gelloedd, ond dydy'r celloedd ddim yn gweithio ar eu pennau eu hunain. Maen nhw wedi'u trefnu mewn lefelau. Mae pob lefel yn gwneud swydd fwy na'r un oddi tani." },
      {
        type: "list",
        ordered: true,
        items: [
          "Cell: bloc adeiladu sylfaenol pethau byw.",
          "Meinwe: grŵp o gelloedd tebyg sy'n gwneud yr un swydd.",
          "Organ: grŵp o feinweoedd gwahanol sy'n gweithio gyda'i gilydd.",
          "System organau: grŵp o organau sy'n gweithio gyda'i gilydd.",
          "Organeb: y peth byw cyfan.",
        ],
      },
      { type: "h", text: "Enghraifft: y stumog" },
      { type: "p", text: "Mae'r stumog yn organ oherwydd ei bod wedi'i gwneud o feinweoedd gwahanol sy'n gweithio gyda'i gilydd i dorri bwyd i lawr:" },
      {
        type: "list",
        items: [
          "Mae meinwe gyhyrol yn gwasgu ac yn corddi'r bwyd.",
          "Mae meinwe chwarennol yn gwneud sudd treulio ag ensymau ac asid ynddo.",
          "Mae meinwe epitheliwm yn gorchuddio tu mewn a thu allan y stumog.",
        ],
      },
      { type: "h", text: "Enghraifft: y system dreulio" },
      { type: "p", text: "Mae'r stumog yn un organ yn y system dreulio. Mae'r system yn treulio bwyd ac yn symud y rhannau defnyddiol i'r gwaed. Mae hefyd yn cynnwys y chwarennau poer, yr afu, y pancreas, y coluddyn bach a'r coluddyn mawr." },
      { type: "callout", tone: "exam", text: "I esbonio pam mae rhywbeth yn organ ac nid yn feinwe, enwch ddwy feinwe wahanol a dywedwch eu bod yn gweithio gyda'i gilydd. Dim ond un math o gell sydd mewn meinwe." },
      {
        type: "terms",
        items: [
          { id: "tissue", term: "Meinwe", def: "Grŵp o gelloedd tebyg sy'n gwneud yr un swydd." },
          { id: "organ", term: "Organ", def: "Grŵp o feinweoedd gwahanol sy'n gweithio gyda'i gilydd." },
          { id: "organ-system", term: "System organau", def: "Grŵp o organau sy'n gweithio gyda'i gilydd." },
          { id: "epithelial", term: "Meinwe epitheliwm", def: "Meinwe sy'n gorchuddio arwynebau mewnol ac allanol organau." },
          { id: "glandular", term: "Meinwe chwarennol", def: "Meinwe sy'n gwneud sylweddau fel ensymau a hormonau." },
        ],
      },
    ],
  },

  "bio-digestion": {
    en: [
      { type: "p", text: "Food has big molecules in it. They are too big to pass through the gut wall into the blood. Digestion breaks them into small molecules that dissolve and can be absorbed. Digestive enzymes do the breaking down." },
      { type: "h", text: "The three main enzymes" },
      {
        type: "list",
        items: [
          "Carbohydrases break carbohydrates down into simple sugars. Amylase is one. It breaks starch into sugars. It is made in the salivary glands, pancreas and small intestine.",
          "Proteases break proteins down into amino acids. They are made in the stomach, pancreas and small intestine.",
          "Lipases break fats and oils (lipids) down into glycerol and fatty acids. They are made in the pancreas and small intestine.",
        ],
      },
      { type: "p", text: "The small molecules go into the blood. The body uses them to build new carbohydrates, proteins and fats. Some glucose is used for respiration." },
      { type: "h", text: "Bile" },
      { type: "p", text: "Bile is made in the liver and stored in the gall bladder. It goes into the small intestine and does two jobs:" },
      {
        type: "list",
        items: [
          "It is alkaline, so it cancels out the acid from the stomach. This gives the enzymes in the small intestine the right pH to work well.",
          "It emulsifies fat. That means it breaks big fat drops into tiny ones. Tiny drops have more surface area, so lipase can break the fat down faster.",
        ],
      },
      { type: "callout", tone: "warning", text: "Bile is not an enzyme, and it doesn't digest fat chemically. It only breaks fat into smaller drops. Lipase does the chemical breakdown." },
      { type: "h", text: "Food tests" },
      {
        type: "list",
        items: [
          "Sugars: add Benedict's solution and heat it in a water bath. Blue turns green, yellow, orange or brick red, depending on how much sugar there is.",
          "Starch: add iodine solution. Browny-orange turns blue-black.",
          "Protein: add biuret solution. Blue turns purple (lilac).",
          "Fat: mix the food with ethanol, then pour it into water. A cloudy white mixture means fat is there.",
        ],
      },
      { type: "callout", tone: "exam", text: "Give the colour before and after. \"It changes colour\" gets no mark, but \"blue to brick red\" does." },
      {
        type: "terms",
        items: [
          { id: "digestion", term: "Digestion", def: "Breaking big food molecules into small ones that can be absorbed." },
          { id: "carbohydrase", term: "Carbohydrase", def: "An enzyme that breaks carbohydrates into simple sugars." },
          { id: "protease", term: "Protease", def: "An enzyme that breaks proteins into amino acids." },
          { id: "lipase", term: "Lipase", def: "An enzyme that breaks fats into glycerol and fatty acids." },
          { id: "bile", term: "Bile", def: "A liquid made in the liver. It cancels stomach acid and breaks fat into small drops." },
          { id: "emulsify", term: "Emulsify", def: "Break big fat drops into smaller ones, which have more surface area." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae moleciwlau mawr mewn bwyd. Maen nhw'n rhy fawr i fynd drwy wal y perfedd i'r gwaed. Mae treuliad yn eu torri'n foleciwlau bach sy'n hydoddi ac y gellir eu hamsugno. Ensymau treulio sy'n gwneud y torri i lawr." },
      { type: "h", text: "Y tri phrif ensym" },
      {
        type: "list",
        items: [
          "Mae carbohydrasau yn torri carbohydradau i lawr yn siwgrau syml. Mae amylas yn un. Mae'n torri startsh yn siwgrau. Caiff ei wneud yn y chwarennau poer, y pancreas a'r coluddyn bach.",
          "Mae proteasau yn torri proteinau i lawr yn asidau amino. Cânt eu gwneud yn y stumog, y pancreas a'r coluddyn bach.",
          "Mae lipasau yn torri brasterau ac olewau (lipidau) i lawr yn glyserol ac asidau brasterog. Cânt eu gwneud yn y pancreas a'r coluddyn bach.",
        ],
      },
      { type: "p", text: "Mae'r moleciwlau bach yn mynd i'r gwaed. Mae'r corff yn eu defnyddio i adeiladu carbohydradau, proteinau a brasterau newydd. Defnyddir peth glwcos ar gyfer resbiradaeth." },
      { type: "h", text: "Bustl" },
      { type: "p", text: "Caiff bustl ei wneud yn yr afu a'i storio yn y goden fustl. Mae'n mynd i'r coluddyn bach ac yn gwneud dwy swydd:" },
      {
        type: "list",
        items: [
          "Mae'n alcalïaidd, felly mae'n canslo asid y stumog. Mae hyn yn rhoi'r pH cywir i'r ensymau yn y coluddyn bach weithio'n dda.",
          "Mae'n emwlseiddio braster. Mae hynny'n golygu ei fod yn torri diferion braster mawr yn rhai bach iawn. Mae gan ddiferion bach fwy o arwynebedd arwyneb, felly gall lipas dorri'r braster yn gyflymach.",
        ],
      },
      { type: "callout", tone: "warning", text: "Dydy bustl ddim yn ensym, ac nid yw'n treulio braster yn gemegol. Dim ond torri braster yn ddiferion llai y mae'n ei wneud. Lipas sy'n gwneud y dadelfeniad cemegol." },
      { type: "h", text: "Profion bwyd" },
      {
        type: "list",
        items: [
          "Siwgrau: ychwanegwch hydoddiant Benedict a gwresogwch mewn baddon dŵr. Mae glas yn troi'n wyrdd, melyn, oren neu goch brics, yn dibynnu faint o siwgr sydd yno.",
          "Startsh: ychwanegwch hydoddiant ïodin. Mae oren-frown yn troi'n las-ddu.",
          "Protein: ychwanegwch hydoddiant biwret. Mae glas yn troi'n borffor (lelog).",
          "Braster: cymysgwch y bwyd ag ethanol, yna arllwyswch i ddŵr. Mae cymysgedd gwyn cymylog yn golygu bod braster yno.",
        ],
      },
      { type: "callout", tone: "exam", text: "Rhowch y lliw cyn ac ar ôl. Dydy \"mae'n newid lliw\" ddim yn cael marc, ond mae \"glas i goch brics\" yn cael marc." },
      {
        type: "terms",
        items: [
          { id: "digestion", term: "Treuliad", def: "Torri moleciwlau bwyd mawr yn rhai bach y gellir eu hamsugno." },
          { id: "carbohydrase", term: "Carbohydras", def: "Ensym sy'n torri carbohydradau yn siwgrau syml." },
          { id: "protease", term: "Proteas", def: "Ensym sy'n torri proteinau yn asidau amino." },
          { id: "lipase", term: "Lipas", def: "Ensym sy'n torri brasterau yn glyserol ac asidau brasterog." },
          { id: "bile", term: "Bustl", def: "Hylif a wneir yn yr afu. Mae'n canslo asid y stumog ac yn torri braster yn ddiferion bach." },
          { id: "emulsify", term: "Emwlseiddio", def: "Torri diferion braster mawr yn rhai llai, sydd â mwy o arwynebedd arwyneb." },
        ],
      },
    ],
  },

  "bio-enzymes": {
    en: [
      { type: "p", text: "A catalyst speeds up a reaction and is not used up. Enzymes are biological catalysts, and they are proteins. Cells need them because reactions would be far too slow at body temperature without them." },
      { type: "h", text: "The lock and key model" },
      { type: "p", text: "Every enzyme has a special-shaped dent called the active site. The substance the enzyme works on is the substrate. The substrate fits the active site like a key fits a lock. The substrate sticks to the enzyme, the reaction happens, and the products come off. Because the shapes must match, each enzyme works on only one substrate." },
      { type: "h", text: "Temperature and pH" },
      { type: "p", text: "A higher temperature makes particles move faster. The enzyme and substrate meet more often, so the reaction speeds up. Above the enzyme's best temperature (its optimum), the rate drops fast. The enzyme's shape is damaged and the active site changes shape. The substrate no longer fits. We say the enzyme is denatured. This can't be undone." },
      { type: "p", text: "pH works in a similar way. Each enzyme has an optimum pH. A pH that is too high or too low also denatures it. The optimum differs between enzymes. Protease in the stomach works best at about pH 2. Amylase in the mouth works best at about pH 7." },
      { type: "equation", text: "rate of reaction = amount of product formed ÷ time" },
      {
        type: "example",
        title: "Working out a rate",
        steps: [
          "An enzyme makes 60 cm³ of gas in 120 seconds.",
          "Rate = 60 ÷ 120.",
          "Rate = 0.5 cm³ per second.",
        ],
        answer: "0.5 cm³/s",
      },
      { type: "h", text: "Required practical: pH and amylase" },
      {
        type: "list",
        ordered: true,
        items: [
          "Put a drop of iodine in each well of a spotting tile.",
          "Mix amylase, starch and a buffer of a set pH in a test tube. Keep it at a steady temperature.",
          "Every 30 seconds, take a drop of the mixture and add it to a well of iodine.",
          "Write down the time when the iodine stops turning blue-black. This means all the starch has gone.",
          "Repeat with buffers of other pH. A shorter time means a faster reaction.",
        ],
      },
      { type: "callout", tone: "exam", text: "Say \"the active site changes shape so the substrate no longer fits\". Don't say the enzyme \"died\". Enzymes are not alive." },
      {
        type: "terms",
        items: [
          { id: "catalyst", term: "Catalyst", def: "Something that speeds up a reaction and isn't used up." },
          { id: "active-site", term: "Active site", def: "The special-shaped part of an enzyme where the substrate fits." },
          { id: "substrate", term: "Substrate", def: "The substance an enzyme works on." },
          { id: "denatured", term: "Denatured", def: "An enzyme whose active site has changed shape, so it can't work any more." },
          { id: "optimum", term: "Optimum", def: "The temperature or pH where an enzyme works fastest." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae catalydd yn cyflymu adwaith ac nid yw'n cael ei ddefnyddio. Catalyddion biolegol yw ensymau, ac maen nhw'n broteinau. Mae celloedd eu hangen oherwydd y byddai adweithiau'n llawer rhy araf ar dymheredd y corff hebddyn nhw." },
      { type: "h", text: "Y model clo ac allwedd" },
      { type: "p", text: "Mae gan bob ensym bantiad â siâp arbennig o'r enw'r safle actif. Y swbstrad yw'r sylwedd mae'r ensym yn gweithio arno. Mae'r swbstrad yn ffitio'r safle actif fel mae allwedd yn ffitio clo. Mae'r swbstrad yn glynu wrth yr ensym, mae'r adwaith yn digwydd, ac mae'r cynhyrchion yn dod i ffwrdd. Gan fod rhaid i'r siapiau gyd-fynd, dim ond ar un swbstrad mae pob ensym yn gweithio." },
      { type: "h", text: "Tymheredd a pH" },
      { type: "p", text: "Mae tymheredd uwch yn gwneud i ronynnau symud yn gyflymach. Mae'r ensym a'r swbstrad yn cwrdd yn amlach, felly mae'r adwaith yn cyflymu. Uwchlaw tymheredd gorau'r ensym (ei optimwm), mae'r gyfradd yn gostwng yn gyflym. Mae siâp yr ensym yn cael ei ddifrodi ac mae'r safle actif yn newid siâp. Dydy'r swbstrad ddim yn ffitio mwyach. Rydyn ni'n dweud bod yr ensym wedi'i ddadnatureiddio. Ni ellir dadwneud hyn." },
      { type: "p", text: "Mae pH yn gweithio mewn ffordd debyg. Mae gan bob ensym pH optimwm. Mae pH sy'n rhy uchel neu'n rhy isel yn ei ddadnatureiddio hefyd. Mae'r optimwm yn wahanol rhwng ensymau. Mae proteas yn y stumog yn gweithio orau ar tua pH 2. Mae amylas yn y geg yn gweithio orau ar tua pH 7." },
      { type: "equation", text: "cyfradd adwaith = faint o gynnyrch a ffurfir ÷ amser" },
      {
        type: "example",
        title: "Cyfrifo cyfradd",
        steps: [
          "Mae ensym yn gwneud 60 cm³ o nwy mewn 120 eiliad.",
          "Cyfradd = 60 ÷ 120.",
          "Cyfradd = 0.5 cm³ yr eiliad.",
        ],
        answer: "0.5 cm³/s",
      },
      { type: "h", text: "Arbrawf gofynnol: pH ac amylas" },
      {
        type: "list",
        ordered: true,
        items: [
          "Rhowch ddiferyn o ïodin ym mhob ffynnon o deilsen smotio.",
          "Cymysgwch amylas, startsh a byffer â pH penodol mewn tiwb profi. Cadwch ef ar dymheredd cyson.",
          "Bob 30 eiliad, cymerwch ddiferyn o'r cymysgedd a'i ychwanegu at ffynnon o ïodin.",
          "Ysgrifennwch yr amser pan fydd yr ïodin yn rhoi'r gorau i droi'n las-ddu. Mae hyn yn golygu bod yr holl startsh wedi mynd.",
          "Ailadroddwch gyda byfferau o pH eraill. Mae amser byrrach yn golygu adwaith cyflymach.",
        ],
      },
      { type: "callout", tone: "exam", text: "Dywedwch \"mae'r safle actif yn newid siâp felly nid yw'r swbstrad yn ffitio mwyach\". Peidiwch â dweud bod yr ensym wedi \"marw\". Dydy ensymau ddim yn fyw." },
      {
        type: "terms",
        items: [
          { id: "catalyst", term: "Catalydd", def: "Rhywbeth sy'n cyflymu adwaith ac nad yw'n cael ei ddefnyddio." },
          { id: "active-site", term: "Safle actif", def: "Y rhan o ensym â siâp arbennig lle mae'r swbstrad yn ffitio." },
          { id: "substrate", term: "Swbstrad", def: "Y sylwedd mae ensym yn gweithio arno." },
          { id: "denatured", term: "Wedi'i ddadnatureiddio", def: "Ensym y mae ei safle actif wedi newid siâp, felly ni all weithio mwyach." },
          { id: "optimum", term: "Optimwm", def: "Y tymheredd neu'r pH lle mae ensym yn gweithio gyflymaf." },
        ],
      },
    ],
  },

  "bio-heart-vessels": {
    en: [
      { type: "p", text: "Humans have a double circulatory system. In one loop, blood goes from the heart to the lungs to pick up oxygen, then back to the heart. In the other loop, the heart pumps that blood around the rest of the body. Blood passes through the heart twice on each full trip." },
      { type: "h", text: "The heart" },
      { type: "p", text: "The heart is an organ made mostly of muscle. It has four chambers. The two top chambers, the atria, receive blood. The two bottom chambers, the ventricles, pump it out. Valves stop the blood going backwards." },
      {
        type: "list",
        ordered: true,
        items: [
          "Blood with little oxygen comes from the body into the right atrium, through the vena cava.",
          "It goes into the right ventricle, which pumps it to the lungs through the pulmonary artery.",
          "In the lungs the blood picks up oxygen. It comes back to the left atrium through the pulmonary vein.",
          "It goes into the left ventricle, which pumps it around the body through the aorta.",
        ],
      },
      { type: "p", text: "The left ventricle has a much thicker wall than the right. It has to push blood around the whole body at high pressure. The right ventricle only has to reach the lungs next door." },
      { type: "p", text: "The heart muscle gets its own blood from the coronary arteries. A group of cells in the right atrium works as a natural pacemaker. It sets the resting heart rate. If it doesn't work properly, doctors can fit an artificial pacemaker that sends regular electrical signals." },
      { type: "h", text: "Blood vessels" },
      {
        type: "list",
        items: [
          "Arteries carry blood away from the heart at high pressure. They have thick, stretchy, muscly walls and a narrow space inside (the lumen).",
          "Veins carry blood back to the heart at low pressure. They have thinner walls, a wider lumen and valves that stop backflow.",
          "Capillaries are tiny vessels that join arteries to veins and pass close to every cell. Their walls are one cell thick, so substances pass through quickly.",
        ],
      },
      { type: "callout", tone: "warning", text: "Arteries don't always carry blood rich in oxygen, and veins don't always carry blood low in oxygen. The pulmonary artery carries blood low in oxygen, and the pulmonary vein carries blood rich in oxygen. Define a vessel by its direction: away from the heart or towards it." },
      {
        type: "terms",
        items: [
          { id: "atrium", term: "Atrium", def: "A top chamber of the heart that receives blood." },
          { id: "ventricle", term: "Ventricle", def: "A bottom chamber of the heart that pumps blood out." },
          { id: "artery", term: "Artery", def: "A vessel that carries blood away from the heart at high pressure." },
          { id: "vein", term: "Vein", def: "A vessel that carries blood towards the heart. It has valves." },
          { id: "capillary", term: "Capillary", def: "A tiny vessel with walls one cell thick, where substances are swapped." },
          { id: "pacemaker", term: "Pacemaker", def: "Cells in the right atrium that set the resting heart rate." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae gan bobl system gylchrediad dwbl. Mewn un ddolen, mae gwaed yn mynd o'r galon i'r ysgyfaint i gasglu ocsigen, yna'n ôl i'r galon. Yn y ddolen arall, mae'r galon yn pwmpio'r gwaed hwnnw o gwmpas gweddill y corff. Mae gwaed yn mynd drwy'r galon ddwywaith ar bob taith lawn." },
      { type: "h", text: "Y galon" },
      { type: "p", text: "Organ sydd wedi'i gwneud yn bennaf o gyhyr yw'r galon. Mae ganddi bedair siambr. Mae'r ddwy siambr uchaf, yr atria, yn derbyn gwaed. Mae'r ddwy siambr isaf, y fentriglau, yn ei bwmpio allan. Mae falfiau'n atal y gwaed rhag mynd am yn ôl." },
      {
        type: "list",
        ordered: true,
        items: [
          "Mae gwaed â llai o ocsigen yn dod o'r corff i'r atriwm dde, drwy'r wythïen gava.",
          "Mae'n mynd i'r fentrigl dde, sy'n ei bwmpio i'r ysgyfaint drwy'r rhydweli ysgyfeiniol.",
          "Yn yr ysgyfaint mae'r gwaed yn codi ocsigen. Mae'n dod yn ôl i'r atriwm chwith drwy'r wythïen ysgyfeiniol.",
          "Mae'n mynd i'r fentrigl chwith, sy'n ei bwmpio o gwmpas y corff drwy'r aorta.",
        ],
      },
      { type: "p", text: "Mae gan y fentrigl chwith wal lawer mwy trwchus na'r dde. Mae'n rhaid iddi wthio gwaed o gwmpas y corff cyfan ar bwysedd uchel. Dim ond cyrraedd yr ysgyfaint drws nesaf sydd rhaid i'r fentrigl dde." },
      { type: "p", text: "Mae cyhyr y galon yn cael ei waed ei hun o'r rhydwelïau coronaidd. Mae grŵp o gelloedd yn yr atriwm dde yn gweithio fel rheolydd calon naturiol. Mae'n gosod cyfradd curiad y galon wrth orffwys. Os nad yw'n gweithio'n iawn, gall meddygon osod rheolydd calon artiffisial sy'n anfon signalau trydanol rheolaidd." },
      { type: "h", text: "Pibellau gwaed" },
      {
        type: "list",
        items: [
          "Mae rhydwelïau yn cario gwaed i ffwrdd o'r galon ar bwysedd uchel. Mae ganddyn nhw waliau trwchus, ymestynnol, cyhyrog a gofod cul y tu mewn (y lwmen).",
          "Mae gwythiennau yn cario gwaed yn ôl i'r galon ar bwysedd isel. Mae ganddyn nhw waliau teneuach, lwmen ehangach a falfiau sy'n atal ôl-lif.",
          "Pibellau bach iawn yw capilarïau sy'n cysylltu rhydwelïau â gwythiennau ac yn mynd yn agos at bob cell. Mae eu waliau un gell o drwch, felly mae sylweddau'n mynd drwodd yn gyflym.",
        ],
      },
      { type: "callout", tone: "warning", text: "Dydy rhydwelïau ddim bob amser yn cario gwaed llawn ocsigen, a dydy gwythiennau ddim bob amser yn cario gwaed â llai o ocsigen. Mae'r rhydweli ysgyfeiniol yn cario gwaed â llai o ocsigen, ac mae'r wythïen ysgyfeiniol yn cario gwaed llawn ocsigen. Diffiniwch bibell yn ôl ei chyfeiriad: i ffwrdd o'r galon neu tuag ati." },
      {
        type: "terms",
        items: [
          { id: "atrium", term: "Atriwm", def: "Siambr uchaf y galon sy'n derbyn gwaed." },
          { id: "ventricle", term: "Fentrigl", def: "Siambr isaf y galon sy'n pwmpio gwaed allan." },
          { id: "artery", term: "Rhydweli", def: "Pibell sy'n cario gwaed i ffwrdd o'r galon ar bwysedd uchel." },
          { id: "vein", term: "Gwythïen", def: "Pibell sy'n cario gwaed tuag at y galon. Mae ganddi falfiau." },
          { id: "capillary", term: "Capilari", def: "Pibell fach iawn â waliau un gell o drwch, lle caiff sylweddau eu cyfnewid." },
          { id: "pacemaker", term: "Rheolydd calon", def: "Celloedd yn yr atriwm dde sy'n gosod cyfradd curiad y galon wrth orffwys." },
        ],
      },
    ],
  },

  "bio-blood": {
    en: [
      { type: "p", text: "Blood is a tissue. It is a liquid with different kinds of cell carried in it." },
      { type: "h", text: "Plasma" },
      { type: "p", text: "Plasma is the pale yellow liquid part of blood. It carries many things around the body: carbon dioxide from the organs to the lungs, urea from the liver to the kidneys, hormones, and digested food from the small intestine to the cells." },
      { type: "h", text: "Red blood cells" },
      { type: "p", text: "Red blood cells carry oxygen from the lungs to every cell. They are shaped like a disc with a dip on each side (biconcave). This gives a big surface area for taking in oxygen. They have no nucleus, which leaves more room for haemoglobin, the red protein. In the lungs, haemoglobin joins with oxygen to make oxyhaemoglobin. In the body's tissues, it lets the oxygen go again." },
      { type: "h", text: "White blood cells" },
      { type: "p", text: "White blood cells defend the body against pathogens (germs). They have a nucleus. Some, called phagocytes, swallow and digest pathogens. Others, called lymphocytes, make antibodies. You'll meet both again in the lessons on infection." },
      { type: "h", text: "Platelets" },
      { type: "p", text: "Platelets are small pieces of cells with no nucleus. They help blood to clot at a wound. The clot dries into a scab that stops blood loss and keeps germs out." },
      { type: "callout", tone: "exam", text: "Always link a feature to its job: \"no nucleus, so more space for haemoglobin, so it can carry more oxygen\". A feature on its own gets no mark." },
      {
        type: "terms",
        items: [
          { id: "plasma", term: "Plasma", def: "The liquid part of blood. It carries dissolved substances around the body." },
          { id: "haemoglobin", term: "Haemoglobin", def: "The red protein in red blood cells that joins with oxygen." },
          { id: "oxyhaemoglobin", term: "Oxyhaemoglobin", def: "Haemoglobin joined with oxygen." },
          { id: "phagocyte", term: "Phagocyte", def: "A white blood cell that swallows and digests pathogens." },
          { id: "platelet", term: "Platelet", def: "A small piece of a cell that helps blood to clot." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Meinwe yw gwaed. Hylif ydyw â gwahanol fathau o gell yn cael eu cario ynddo." },
      { type: "h", text: "Plasma" },
      { type: "p", text: "Plasma yw rhan hylifol felen golau gwaed. Mae'n cario llawer o bethau o gwmpas y corff: carbon deuocsid o'r organau i'r ysgyfaint, wrea o'r afu i'r arennau, hormonau, a bwyd wedi'i dreulio o'r coluddyn bach i'r celloedd." },
      { type: "h", text: "Celloedd gwaed coch" },
      { type: "p", text: "Mae celloedd gwaed coch yn cario ocsigen o'r ysgyfaint i bob cell. Maen nhw'n siâp disg â phantiad ar bob ochr (dwygeuol). Mae hyn yn rhoi arwynebedd arwyneb mawr i dderbyn ocsigen. Does ganddyn nhw ddim cnewyllyn, sy'n gadael mwy o le i haemoglobin, y protein coch. Yn yr ysgyfaint, mae haemoglobin yn uno ag ocsigen i wneud ocsihaemoglobin. Ym meinweoedd y corff, mae'n gollwng yr ocsigen eto." },
      { type: "h", text: "Celloedd gwaed gwyn" },
      { type: "p", text: "Mae celloedd gwaed gwyn yn amddiffyn y corff rhag pathogenau (germau). Mae ganddyn nhw gnewyllyn. Mae rhai, o'r enw ffagocytau, yn llyncu ac yn treulio pathogenau. Mae eraill, o'r enw lymffocytau, yn gwneud gwrthgyrff. Byddwch yn cwrdd â'r ddau eto yn y gwersi ar haint." },
      { type: "h", text: "Platennau" },
      { type: "p", text: "Darnau bach o gelloedd heb gnewyllyn yw platennau. Maen nhw'n helpu gwaed i geulo wrth glwyf. Mae'r clot yn sychu'n gramen sy'n atal colli gwaed ac yn cadw germau allan." },
      { type: "callout", tone: "exam", text: "Cysylltwch nodwedd â'i swydd bob amser: \"dim cnewyllyn, felly mwy o le i haemoglobin, felly gall gario mwy o ocsigen\". Nid yw nodwedd ar ei phen ei hun yn cael marc." },
      {
        type: "terms",
        items: [
          { id: "plasma", term: "Plasma", def: "Rhan hylifol gwaed. Mae'n cario sylweddau toddedig o gwmpas y corff." },
          { id: "haemoglobin", term: "Haemoglobin", def: "Y protein coch mewn celloedd gwaed coch sy'n uno ag ocsigen." },
          { id: "oxyhaemoglobin", term: "Ocsihaemoglobin", def: "Haemoglobin wedi'i uno ag ocsigen." },
          { id: "phagocyte", term: "Ffagocyt", def: "Cell waed wen sy'n llyncu ac yn treulio pathogenau." },
          { id: "platelet", term: "Platen", def: "Darn bach o gell sy'n helpu gwaed i geulo." },
        ],
      },
    ],
  },

  "bio-heart-disease": {
    en: [
      { type: "p", text: "A non-communicable disease is one you can't catch from another person. Coronary heart disease and most cancers are examples." },
      { type: "h", text: "Coronary heart disease" },
      { type: "p", text: "In coronary heart disease, fatty material builds up inside the coronary arteries. This makes them narrow, so less blood reaches the heart muscle. The muscle gets less oxygen. This can cause pain or a heart attack." },
      {
        type: "list",
        items: [
          "Stents are small tubes put inside a narrowed artery to keep it open. They work straight away, but the underlying problem is still there.",
          "Statins are drugs that lower the cholesterol in the blood. This slows the build-up of fatty material. They have to be taken for a long time, and some people get side effects such as muscle pain.",
          "If a heart valve leaks or won't open fully, it can be replaced with a mechanical or a biological one.",
          "If the heart is failing, a donor heart can be transplanted. Artificial hearts can keep a patient alive while they wait, but they risk blood clots and infection.",
        ],
      },
      { type: "h", text: "Risk factors" },
      { type: "p", text: "A risk factor is something that makes a disease more likely. It doesn't mean you will definitely get it. Many diseases have several risk factors working together:" },
      {
        type: "list",
        items: [
          "Smoking, a diet high in saturated fat, and too little exercise raise the risk of coronary heart disease.",
          "Obesity raises the risk of type 2 diabetes.",
          "Alcohol can damage the liver and brain. If a pregnant woman drinks, it can harm her baby.",
          "Carcinogens can cause cancer. They include ionising radiation such as X-rays and UV light.",
        ],
      },
      { type: "h", text: "Cancer" },
      { type: "p", text: "Cancer happens when changes in cells make them grow and divide without control. The cells form a lump called a tumour." },
      {
        type: "list",
        items: [
          "A benign tumour stays in one place and doesn't spread. It is usually not dangerous.",
          "A malignant tumour is cancer. Its cells invade nearby tissue and can travel in the blood to other parts of the body. There they form secondary tumours.",
        ],
      },
      { type: "p", text: "Some risk factors for cancer are inherited. Some are lifestyle choices, such as smoking and obesity. Some come from the environment, such as UV light or a virus." },
      { type: "callout", tone: "exam", text: "\"Benign\" and \"malignant\" are about whether the cells spread. A benign tumour may still need removing if it presses on something." },
      {
        type: "terms",
        items: [
          { id: "non-communicable", term: "Non-communicable disease", def: "A disease you can't catch from another person." },
          { id: "stent", term: "Stent", def: "A small tube put in an artery to keep it open." },
          { id: "statin", term: "Statin", def: "A drug that lowers cholesterol in the blood." },
          { id: "risk-factor", term: "Risk factor", def: "Something that makes a disease more likely." },
          { id: "tumour", term: "Tumour", def: "A lump of cells that have grown and divided without control." },
          { id: "malignant", term: "Malignant", def: "A tumour that invades other tissue and can spread. This is cancer." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Clefyd anheintus yw un na allwch ei ddal gan berson arall. Mae clefyd coronaidd y galon a'r rhan fwyaf o ganserau yn enghreifftiau." },
      { type: "h", text: "Clefyd coronaidd y galon" },
      { type: "p", text: "Mewn clefyd coronaidd y galon, mae deunydd brasterog yn cronni y tu mewn i'r rhydwelïau coronaidd. Mae hyn yn eu culhau, felly mae llai o waed yn cyrraedd cyhyr y galon. Mae'r cyhyr yn cael llai o ocsigen. Gall hyn achosi poen neu drawiad ar y galon." },
      {
        type: "list",
        items: [
          "Tiwbiau bach a roddir y tu mewn i rydweli gul i'w chadw ar agor yw stentiau. Maen nhw'n gweithio ar unwaith, ond mae'r broblem sylfaenol yno o hyd.",
          "Cyffuriau sy'n gostwng y colesterol yn y gwaed yw statinau. Mae hyn yn arafu cronni deunydd brasterog. Mae'n rhaid eu cymryd am amser hir, ac mae rhai pobl yn cael sgil-effeithiau fel poen yn y cyhyrau.",
          "Os yw falf y galon yn gollwng neu ddim yn agor yn llawn, gellir ei disodli ag un fecanyddol neu fiolegol.",
          "Os yw'r galon yn methu, gellir trawsblannu calon rhoddwr. Gall calonnau artiffisial gadw claf yn fyw tra byddan nhw'n aros, ond maen nhw'n peri risg o geuladau gwaed a haint.",
        ],
      },
      { type: "h", text: "Ffactorau risg" },
      { type: "p", text: "Ffactor risg yw rhywbeth sy'n gwneud clefyd yn fwy tebygol. Dydy hynny ddim yn golygu y byddwch yn bendant yn ei gael. Mae gan lawer o glefydau sawl ffactor risg yn gweithio gyda'i gilydd:" },
      {
        type: "list",
        items: [
          "Mae ysmygu, diet sy'n uchel mewn braster dirlawn, a rhy ychydig o ymarfer corff yn codi'r risg o glefyd coronaidd y galon.",
          "Mae gordewdra yn codi'r risg o ddiabetes math 2.",
          "Gall alcohol niweidio'r afu a'r ymennydd. Os bydd menyw feichiog yn yfed, gall niweidio ei babi.",
          "Gall carsinogenau achosi canser. Maen nhw'n cynnwys ymbelydredd ïoneiddio fel pelydrau X a golau UV.",
        ],
      },
      { type: "h", text: "Canser" },
      { type: "p", text: "Mae canser yn digwydd pan fydd newidiadau mewn celloedd yn gwneud iddyn nhw dyfu a rhannu heb reolaeth. Mae'r celloedd yn ffurfio lwmp o'r enw tiwmor." },
      {
        type: "list",
        items: [
          "Mae tiwmor diniwed yn aros mewn un lle ac nid yw'n lledaenu. Fel arfer nid yw'n beryglus.",
          "Canser yw tiwmor malaen. Mae ei gelloedd yn goresgyn meinwe gerllaw a gallan nhw deithio yn y gwaed i rannau eraill o'r corff. Yno maen nhw'n ffurfio tiwmorau eilaidd.",
        ],
      },
      { type: "p", text: "Mae rhai ffactorau risg ar gyfer canser yn cael eu hetifeddu. Mae rhai yn ddewisiadau ffordd o fyw, fel ysmygu a gordewdra. Mae rhai yn dod o'r amgylchedd, fel golau UV neu firws." },
      { type: "callout", tone: "exam", text: "Mae \"diniwed\" a \"malaen\" yn ymwneud ag a yw'r celloedd yn lledaenu. Efallai y bydd angen tynnu tiwmor diniwed o hyd os yw'n gwasgu ar rywbeth." },
      {
        type: "terms",
        items: [
          { id: "non-communicable", term: "Clefyd anheintus", def: "Clefyd na allwch ei ddal gan berson arall." },
          { id: "stent", term: "Stent", def: "Tiwb bach a roddir mewn rhydweli i'w chadw ar agor." },
          { id: "statin", term: "Statin", def: "Cyffur sy'n gostwng colesterol yn y gwaed." },
          { id: "risk-factor", term: "Ffactor risg", def: "Rhywbeth sy'n gwneud clefyd yn fwy tebygol." },
          { id: "tumour", term: "Tiwmor", def: "Lwmp o gelloedd sydd wedi tyfu a rhannu heb reolaeth." },
          { id: "malignant", term: "Malaen", def: "Tiwmor sy'n goresgyn meinwe arall ac yn gallu lledaenu. Canser yw hwn." },
        ],
      },
    ],
  },

  "bio-plant-organisation": {
    en: [
      { type: "p", text: "Plants are organised like animals. Cells make tissues, tissues make organs, and organs make systems. The main plant organs are the stems, roots and leaves. Together they move substances into and around the plant." },
      { type: "h", text: "Plant tissues" },
      {
        type: "list",
        items: [
          "Epidermal tissue covers the plant's surfaces. On leaves it has a waxy layer that cuts down water loss.",
          "Palisade mesophyll is packed with chloroplasts and does most of the photosynthesis.",
          "Spongy mesophyll has air spaces so gases such as carbon dioxide can spread through the leaf.",
          "Xylem carries water and mineral ions up from the roots to the leaves.",
          "Phloem carries dissolved sugars up and down the plant.",
          "Meristem tissue at the tips of roots and shoots can turn into many cell types, so the plant keeps growing.",
        ],
      },
      { type: "h", text: "Transpiration" },
      { type: "p", text: "Transpiration is water vapour escaping from the leaves. Water evaporates from cells inside the leaf and spreads out through tiny holes called stomata. This pulls more water up the xylem from the roots. The flow is called the transpiration stream. It brings water for photosynthesis and helps support and cool the plant." },
      { type: "p", text: "Each stoma has a pair of guard cells around it. When the guard cells are full of water, they swell and curve, and the stoma opens. When they lose water, they go floppy and the stoma closes. Stomata are usually open in light, so carbon dioxide can get in for photosynthesis. They close in the dark or when the plant is short of water. If a plant loses water faster than its roots take it up, its cells lose turgor pressure and go flaccid, and the plant wilts." },
      { type: "h", text: "What changes the rate of transpiration" },
      {
        type: "list",
        items: [
          "Higher temperature: faster evaporation and diffusion.",
          "Lower humidity: a steeper concentration gradient, so water vapour leaves faster.",
          "More air movement: wind blows water vapour away and keeps the gradient steep.",
          "Brighter light: more stomata open, so more water escapes.",
        ],
      },
      { type: "callout", tone: "warning", text: "Higher humidity slows transpiration, because the air outside the leaf already holds lots of water vapour. Lots of students get this the wrong way round." },
      { type: "h", text: "Translocation" },
      { type: "p", text: "Translocation is the movement of dissolved sugars, mainly sucrose, from the leaves where they are made to the rest of the plant. The sugars are used for respiration and growth, or stored. Phloem carries them, and they can move up or down to wherever they are needed." },
      { type: "callout", tone: "exam", text: "Know the difference. Xylem carries water one way, up from the roots to the leaves. Phloem carries sugars in both directions." },
      {
        type: "terms",
        items: [
          { id: "transpiration", term: "Transpiration", def: "Water vapour escaping from a plant, mainly through the stomata of the leaves." },
          { id: "stomata", term: "Stomata", def: "Tiny holes in the leaf surface that let gases in and water vapour out." },
          { id: "guard-cell", term: "Guard cell", def: "One of a pair of cells that open and close a stoma." },
          { id: "xylem-tissue", term: "Xylem", def: "Tissue that carries water and mineral ions up from the roots." },
          { id: "phloem-tissue", term: "Phloem", def: "Tissue that carries dissolved sugars around the plant." },
          { id: "translocation", term: "Translocation", def: "Moving dissolved sugars from the leaves to the rest of the plant." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae planhigion wedi'u trefnu fel anifeiliaid. Mae celloedd yn gwneud meinweoedd, mae meinweoedd yn gwneud organau, ac mae organau'n gwneud systemau. Prif organau planhigion yw'r coesynnau, y gwreiddiau a'r dail. Gyda'i gilydd maen nhw'n symud sylweddau i mewn i'r planhigyn ac o'i gwmpas." },
      { type: "h", text: "Meinweoedd planhigion" },
      {
        type: "list",
        items: [
          "Mae meinwe epidermaidd yn gorchuddio arwynebau'r planhigyn. Ar ddail mae ganddi haen gwyraidd sy'n lleihau colli dŵr.",
          "Mae mesoffyl palis yn llawn cloroplastau ac yn gwneud y rhan fwyaf o'r ffotosynthesis.",
          "Mae gan fesoffyl sbwngaidd fylchau aer fel y gall nwyon fel carbon deuocsid ledaenu drwy'r ddeilen.",
          "Mae sylem yn cario dŵr ac ïonau mwynol i fyny o'r gwreiddiau i'r dail.",
          "Mae ffloem yn cario siwgrau toddedig i fyny ac i lawr y planhigyn.",
          "Gall meinwe meristem ym mhennau gwreiddiau ac egin droi'n llawer o fathau o gell, felly mae'r planhigyn yn dal i dyfu.",
        ],
      },
      { type: "h", text: "Trydarthiad" },
      { type: "p", text: "Trydarthiad yw anwedd dŵr yn dianc o'r dail. Mae dŵr yn anweddu o gelloedd y tu mewn i'r ddeilen ac yn lledaenu allan drwy dyllau bach o'r enw stomata. Mae hyn yn tynnu mwy o ddŵr i fyny'r sylem o'r gwreiddiau. Y llif trydarthiad yw enw'r llif. Mae'n dod â dŵr ar gyfer ffotosynthesis ac yn helpu i gynnal ac oeri'r planhigyn." },
      { type: "p", text: "Mae gan bob stoma bâr o gelloedd gwarchod o'i gwmpas. Pan fydd y celloedd gwarchod yn llawn dŵr, maen nhw'n chwyddo ac yn crymu, ac mae'r stoma yn agor. Pan fyddan nhw'n colli dŵr, maen nhw'n mynd yn llipa ac mae'r stoma yn cau. Fel arfer mae stomata ar agor mewn golau, fel y gall carbon deuocsid fynd i mewn ar gyfer ffotosynthesis. Maen nhw'n cau yn y tywyllwch neu pan fydd y planhigyn yn brin o ddŵr. Os bydd planhigyn yn colli dŵr yn gyflymach nag y mae ei wreiddiau'n ei godi, mae ei gelloedd yn colli pwysau chwydd ac yn mynd yn llipa, ac mae'r planhigyn yn gwywo." },
      { type: "h", text: "Beth sy'n newid cyfradd trydarthiad" },
      {
        type: "list",
        items: [
          "Tymheredd uwch: anweddiad a thryledu cyflymach.",
          "Lleithder is: graddiant crynodiad mwy serth, felly mae anwedd dŵr yn gadael yn gyflymach.",
          "Mwy o symudiad aer: mae gwynt yn chwythu anwedd dŵr i ffwrdd ac yn cadw'r graddiant yn serth.",
          "Golau mwy llachar: mae mwy o stomata ar agor, felly mae mwy o ddŵr yn dianc.",
        ],
      },
      { type: "callout", tone: "warning", text: "Mae lleithder uwch yn arafu trydarthiad, oherwydd bod yr aer y tu allan i'r ddeilen eisoes yn dal llawer o anwedd dŵr. Mae llawer o fyfyrwyr yn cael hyn y ffordd anghywir." },
      { type: "h", text: "Trawsleoli" },
      { type: "p", text: "Trawsleoli yw symud siwgrau toddedig, swcros yn bennaf, o'r dail lle maen nhw'n cael eu gwneud i weddill y planhigyn. Defnyddir y siwgrau ar gyfer resbiradaeth a thwf, neu cânt eu storio. Mae ffloem yn eu cario, a gallan nhw symud i fyny neu i lawr i ble bynnag mae eu hangen." },
      { type: "callout", tone: "exam", text: "Gwybod y gwahaniaeth. Mae sylem yn cario dŵr un ffordd, i fyny o'r gwreiddiau i'r dail. Mae ffloem yn cario siwgrau i'r ddau gyfeiriad." },
      {
        type: "terms",
        items: [
          { id: "transpiration", term: "Trydarthiad", def: "Anwedd dŵr yn dianc o blanhigyn, yn bennaf drwy stomata'r dail." },
          { id: "stomata", term: "Stomata", def: "Tyllau bach yn arwyneb y ddeilen sy'n gadael nwyon i mewn ac anwedd dŵr allan." },
          { id: "guard-cell", term: "Cell warchod", def: "Un o bâr o gelloedd sy'n agor ac yn cau stoma." },
          { id: "xylem-tissue", term: "Sylem", def: "Meinwe sy'n cario dŵr ac ïonau mwynol i fyny o'r gwreiddiau." },
          { id: "phloem-tissue", term: "Ffloem", def: "Meinwe sy'n cario siwgrau toddedig o gwmpas y planhigyn." },
          { id: "translocation", term: "Trawsleoli", def: "Symud siwgrau toddedig o'r dail i weddill y planhigyn." },
        ],
      },
    ],
  },
};
