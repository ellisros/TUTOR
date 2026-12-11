import type { L } from "@/lib/i18n/config";
import type { Option, Question } from "@/lib/content/types";

// TUTOR practice questions for AQA GCSE Biology 4.2 (organisation). Written for this
// platform; none are taken from official papers.

const t = (en: string, cy: string): L => ({ en, cy });
const opts = (...list: [string, string, string][]): Option[] => list.map(([id, en, cy]) => ({ id, text: { en, cy } }));
const topicId = "bio-organisation";

export const organisationQuestions: Question[] = [
  // ---- Levels of organisation ----
  {
    id: "bio-c45", topicId, kind: "order", marks: 2,
    prompt: t("Put these levels of organisation in order, from smallest to largest.", "Rhowch y lefelau trefniadaeth hyn yn eu trefn, o'r lleiaf i'r mwyaf."),
    items: opts(
      ["cell", "Cell", "Cell"],
      ["tissue", "Tissue", "Meinwe"],
      ["organ", "Organ", "Organ"],
      ["system", "Organ system", "System organau"],
      ["organism", "Organism", "Organeb"],
    ),
    explanation: t("Cells form tissues, tissues form organs, organs form organ systems and systems make up the organism.", "Mae celloedd yn ffurfio meinweoedd, meinweoedd yn ffurfio organau, organau yn ffurfio systemau organau ac mae systemau'n ffurfio'r organeb."),
  },
  {
    id: "bio-c46", topicId, kind: "mcq", marks: 1,
    prompt: t("What is a tissue?", "Beth yw meinwe?"),
    options: opts(
      ["a", "A group of similar cells that work together to carry out a function", "Grŵp o gelloedd tebyg sy'n gweithio gyda'i gilydd i gyflawni swyddogaeth"],
      ["b", "A group of different organs", "Grŵp o organau gwahanol"],
      ["c", "A single specialised cell", "Un gell arbenigol"],
      ["d", "The whole living organism", "Yr organeb fyw gyfan"],
    ),
    answer: "a",
    explanation: t("A tissue is made of similar cells. Several different tissues make an organ.", "Mae meinwe wedi'i gwneud o gelloedd tebyg. Mae sawl meinwe wahanol yn gwneud organ."),
  },
  {
    id: "bio-c47", topicId, kind: "match", marks: 3,
    prompt: t("Match each tissue in the stomach to its job.", "Cysylltwch bob meinwe yn y stumog â'i swydd."),
    pairs: [
      { id: "muscle", left: t("Muscular tissue", "Meinwe gyhyrol"), right: t("Churns the food and digestive juices", "Corddi'r bwyd a'r sudd treulio") },
      { id: "gland", left: t("Glandular tissue", "Meinwe chwarennol"), right: t("Makes enzymes and acid", "Gwneud ensymau ac asid") },
      { id: "epi", left: t("Epithelial tissue", "Meinwe epitheliwm"), right: t("Covers the inside and outside surfaces", "Gorchuddio'r arwynebau mewnol ac allanol") },
    ],
    explanation: t("One mark for each correct match.", "Un marc am bob pâr cywir."),
  },
  {
    id: "bio-c48", topicId, kind: "mcq", marks: 1,
    prompt: t("Which of these is an organ system?", "Pa un o'r rhain sy'n system organau?"),
    options: opts(
      ["a", "The digestive system", "Y system dreulio"],
      ["b", "The stomach", "Y stumog"],
      ["c", "Muscular tissue", "Meinwe gyhyrol"],
      ["d", "A sperm cell", "Cell sberm"],
    ),
    answer: "a",
    explanation: t("The digestive system is made of several organs. The stomach is one of them.", "Mae'r system dreulio wedi'i gwneud o sawl organ. Mae'r stumog yn un ohonyn nhw."),
  },
  {
    id: "bio-c49", topicId, kind: "written", marks: 2,
    prompt: t("Explain why the stomach is an organ and not a tissue.", "Esboniwch pam mae'r stumog yn organ ac nid yn feinwe."),
    markScheme: {
      en: ["It contains several different tissues (such as muscular, glandular and epithelial).", "These tissues work together to carry out a function (digesting food)."],
      cy: ["Mae'n cynnwys sawl meinwe wahanol (fel cyhyrol, chwarennol ac epitheliwm).", "Mae'r meinweoedd hyn yn gweithio gyda'i gilydd i gyflawni swyddogaeth (treulio bwyd)."],
    },
    modelAnswer: t("The stomach contains several different tissues, such as muscular and glandular tissue, which work together to digest food.", "Mae'r stumog yn cynnwys sawl meinwe wahanol, fel meinwe gyhyrol a chwarennol, sy'n gweithio gyda'i gilydd i dreulio bwyd."),
    explanation: t("One mark for each point.", "Un marc am bob pwynt."),
  },

  // ---- Digestion ----
  {
    id: "bio-c50", topicId, kind: "match", marks: 3,
    prompt: t("Match each enzyme to the products it makes.", "Cysylltwch bob ensym â'r cynhyrchion mae'n eu gwneud."),
    pairs: [
      { id: "carb", left: t("Carbohydrase (amylase)", "Carbohydras (amylas)"), right: t("Simple sugars", "Siwgrau syml") },
      { id: "prot", left: t("Protease", "Proteas"), right: t("Amino acids", "Asidau amino") },
      { id: "lip", left: t("Lipase", "Lipas"), right: t("Glycerol and fatty acids", "Glyserol ac asidau brasterog") },
    ],
    explanation: t("One mark for each correct match.", "Un marc am bob pâr cywir."),
  },
  {
    id: "bio-c51", topicId, kind: "mcq", marks: 1,
    prompt: t("Where is bile made?", "Ble mae bustl yn cael ei wneud?"),
    options: opts(
      ["a", "The liver", "Yr afu"],
      ["b", "The gall bladder", "Y goden fustl"],
      ["c", "The pancreas", "Y pancreas"],
      ["d", "The stomach", "Y stumog"],
    ),
    answer: "a",
    explanation: t("Bile is made in the liver and stored in the gall bladder.", "Caiff bustl ei wneud yn yr afu a'i storio yn y goden fustl."),
  },
  {
    id: "bio-c52", topicId, kind: "multi", marks: 2,
    prompt: t("Which two statements describe what bile does?", "Pa ddau ddatganiad sy'n disgrifio'r hyn mae bustl yn ei wneud?"),
    options: opts(
      ["a", "Neutralises the acid from the stomach", "Niwtraleiddio'r asid o'r stumog"],
      ["b", "Emulsifies fat to give a larger surface area", "Emwlseiddio braster i roi arwynebedd arwyneb mwy"],
      ["c", "Breaks proteins into amino acids", "Torri proteinau yn asidau amino"],
      ["d", "Breaks starch into sugars", "Torri startsh yn siwgrau"],
    ),
    answers: ["a", "b"],
    explanation: t("Bile is alkaline and emulsifies fat. It contains no enzymes, so it doesn't digest protein or starch.", "Mae bustl yn alcalïaidd ac yn emwlseiddio braster. Does dim ensymau ynddo, felly nid yw'n treulio protein na startsh."),
  },
  {
    id: "bio-c53", topicId, kind: "mcq", marks: 1,
    prompt: t("What colour change shows that starch is present when iodine solution is added?", "Pa newid lliw sy'n dangos bod startsh yn bresennol pan ychwanegir hydoddiant ïodin?"),
    options: opts(
      ["a", "Browny-orange to blue-black", "Oren-frown i las-ddu"],
      ["b", "Blue to brick red", "Glas i goch brics"],
      ["c", "Blue to purple", "Glas i borffor"],
      ["d", "Clear to cloudy white", "Clir i wyn cymylog"],
    ),
    answer: "a",
    explanation: t("B is Benedict's test for sugar, C is the biuret test for protein and D is the emulsion test for lipids.", "Prawf Benedict am siwgr yw B, prawf biwret am brotein yw C a phrawf emwlsiwn am lipidau yw D."),
  },
  {
    id: "bio-c54", topicId, kind: "written", marks: 3,
    prompt: t("Describe how you would test a food sample for reducing sugars.", "Disgrifiwch sut y byddech yn profi sampl bwyd am siwgrau rhydwythol."),
    markScheme: {
      en: ["Add Benedict's solution to the (dissolved) food sample.", "Heat in a water bath.", "A positive result is a colour change from blue to green, yellow, orange or brick red."],
      cy: ["Ychwanegu hydoddiant Benedict at y sampl bwyd (wedi'i hydoddi).", "Gwresogi mewn baddon dŵr.", "Canlyniad positif yw newid lliw o las i wyrdd, melyn, oren neu goch brics."],
    },
    modelAnswer: t("Add Benedict's solution to the dissolved food and heat it in a water bath. If sugar is present, the blue solution turns green, yellow, orange or brick red.", "Ychwanegwch hydoddiant Benedict at y bwyd wedi'i hydoddi a'i wresogi mewn baddon dŵr. Os yw siwgr yn bresennol, mae'r hydoddiant glas yn troi'n wyrdd, melyn, oren neu goch brics."),
    explanation: t("One mark for each stage.", "Un marc am bob cam."),
  },

  // ---- Enzymes ----
  {
    id: "bio-c55", topicId, kind: "mcq", marks: 1,
    prompt: t("What is an enzyme?", "Beth yw ensym?"),
    options: opts(
      ["a", "A biological catalyst made of protein", "Catalydd biolegol wedi'i wneud o brotein"],
      ["b", "A carbohydrate that stores energy", "Carbohydrad sy'n storio egni"],
      ["c", "A cell that digests food", "Cell sy'n treulio bwyd"],
      ["d", "A type of acid in the stomach", "Math o asid yn y stumog"],
    ),
    answer: "a",
    explanation: t("Enzymes are proteins that speed up reactions without being used up.", "Proteinau sy'n cyflymu adweithiau heb gael eu defnyddio yw ensymau."),
  },
  {
    id: "bio-c56", topicId, kind: "mcq", marks: 1,
    prompt: t("What happens to an enzyme at a temperature well above its optimum?", "Beth sy'n digwydd i ensym ar dymheredd ymhell uwchlaw ei optimwm?"),
    options: opts(
      ["a", "The active site changes shape and the substrate no longer fits", "Mae'r safle actif yn newid siâp ac nid yw'r swbstrad yn ffitio mwyach"],
      ["b", "It works faster and faster", "Mae'n gweithio'n gyflymach ac yn gyflymach"],
      ["c", "It turns into a different enzyme", "Mae'n troi'n ensym gwahanol"],
      ["d", "It dies", "Mae'n marw"],
    ),
    answer: "a",
    explanation: t("The enzyme is denatured. It isn't alive, so it can't 'die'.", "Mae'r ensym wedi'i ddadnatureiddio. Dydy e ddim yn fyw, felly ni all 'farw'."),
  },
  {
    id: "bio-c57", topicId, kind: "mcq", marks: 1,
    prompt: t("Why does each enzyme work on only one type of substrate?", "Pam mae pob ensym yn gweithio ar un math o swbstrad yn unig?"),
    options: opts(
      ["a", "The shape of its active site matches only that substrate", "Dim ond y swbstrad hwnnw mae siâp ei safle actif yn cyd-fynd ag ef"],
      ["b", "Enzymes are too large to react with other substances", "Mae ensymau'n rhy fawr i adweithio â sylweddau eraill"],
      ["c", "Other substrates are always too hot", "Mae swbstradau eraill bob amser yn rhy boeth"],
      ["d", "Enzymes are used up in the reaction", "Mae ensymau'n cael eu defnyddio yn yr adwaith"],
    ),
    answer: "a",
    explanation: t("This is the lock and key model: only a substrate with a complementary shape fits the active site.", "Dyma'r model clo ac allwedd: dim ond swbstrad â siâp cyflenwol sy'n ffitio'r safle actif."),
  },
  {
    id: "bio-c58", topicId, kind: "numeric", marks: 2,
    prompt: t("An enzyme makes 90 cm³ of gas in 180 seconds. Calculate the rate of reaction in cm³ per second.", "Mae ensym yn gwneud 90 cm³ o nwy mewn 180 eiliad. Cyfrifwch gyfradd yr adwaith mewn cm³ yr eiliad."),
    answer: 0.5, tolerance: 0.01, unit: t("cm³/s", "cm³/s"),
    explanation: t("Rate = 90 ÷ 180 = 0.5 cm³ per second.", "Cyfradd = 90 ÷ 180 = 0.5 cm³ yr eiliad."),
  },
  {
    id: "bio-c59", topicId, kind: "written", marks: 3,
    prompt: t("Describe how you could investigate the effect of pH on the rate at which amylase breaks down starch.", "Disgrifiwch sut y gallech ymchwilio i effaith pH ar y gyfradd mae amylas yn torri startsh i lawr."),
    markScheme: {
      en: ["Mix amylase and starch with a buffer solution of a known pH, at a constant temperature.", "At regular intervals, take samples and add them to iodine solution.", "Record the time taken for the iodine to stop turning blue-black, and repeat with different pH buffers."],
      cy: ["Cymysgu amylas a startsh â hydoddiant byffer o pH hysbys, ar dymheredd cyson.", "Ar adegau rheolaidd, cymryd samplau a'u hychwanegu at hydoddiant ïodin.", "Cofnodi'r amser mae'n ei gymryd i'r ïodin roi'r gorau i droi'n las-ddu, ac ailadrodd gyda byfferau o wahanol pH."],
    },
    modelAnswer: t("Mix amylase and starch with a buffer of a set pH, keeping the temperature constant. Every 30 seconds, drop some of the mixture into iodine. Record the time until the iodine stays browny-orange, then repeat with other pH buffers.", "Cymysgwch amylas a startsh â byffer o pH penodol, gan gadw'r tymheredd yn gyson. Bob 30 eiliad, rhowch ddiferyn o'r cymysgedd i mewn i ïodin. Cofnodwch yr amser nes bod yr ïodin yn aros yn oren-frown, yna ailadroddwch â byfferau pH eraill."),
    explanation: t("One mark for each stage.", "Un marc am bob cam."),
  },

  // ---- Heart and vessels ----
  {
    id: "bio-c60", topicId, kind: "order", marks: 3,
    prompt: t("Put these in the order that blood passes through them, starting at the right atrium.", "Rhowch y rhain yn y drefn mae gwaed yn mynd drwyddyn nhw, gan ddechrau yn yr atriwm dde."),
    items: opts(
      ["ra", "Right atrium", "Atriwm dde"],
      ["rv", "Right ventricle", "Fentrigl dde"],
      ["lungs", "Lungs", "Ysgyfaint"],
      ["la", "Left atrium", "Atriwm chwith"],
      ["lv", "Left ventricle", "Fentrigl chwith"],
    ),
    explanation: t("Blood goes to the lungs first, then returns to the left side of the heart to be pumped around the body.", "Mae gwaed yn mynd i'r ysgyfaint yn gyntaf, yna'n dychwelyd i ochr chwith y galon i gael ei bwmpio o gwmpas y corff."),
  },
  {
    id: "bio-c61", topicId, kind: "mcq", marks: 1,
    prompt: t("Why is the wall of the left ventricle thicker than the right?", "Pam mae wal y fentrigl chwith yn fwy trwchus na'r dde?"),
    options: opts(
      ["a", "It pumps blood around the whole body at higher pressure", "Mae'n pwmpio gwaed o gwmpas y corff cyfan ar bwysedd uwch"],
      ["b", "It pumps blood only to the lungs", "Mae'n pwmpio gwaed i'r ysgyfaint yn unig"],
      ["c", "It stores more blood", "Mae'n storio mwy o waed"],
      ["d", "It contains valves", "Mae'n cynnwys falfiau"],
    ),
    answer: "a",
    explanation: t("The right ventricle only needs to reach the nearby lungs.", "Dim ond cyrraedd yr ysgyfaint cyfagos sydd ei angen ar y fentrigl dde."),
  },
  {
    id: "bio-c62", topicId, kind: "match", marks: 3,
    prompt: t("Match each blood vessel to its description.", "Cysylltwch bob pibell waed â'i disgrifiad."),
    pairs: [
      { id: "artery", left: t("Artery", "Rhydweli"), right: t("Carries blood away from the heart at high pressure", "Cario gwaed i ffwrdd o'r galon ar bwysedd uchel") },
      { id: "vein", left: t("Vein", "Gwythïen"), right: t("Has valves to stop blood flowing backwards", "Mae ganddi falfiau i atal gwaed rhag llifo am yn ôl") },
      { id: "cap", left: t("Capillary", "Capilari"), right: t("Walls one cell thick for exchange", "Waliau un gell o drwch ar gyfer cyfnewid") },
    ],
    explanation: t("One mark for each correct match.", "Un marc am bob pâr cywir."),
  },
  {
    id: "bio-c63", topicId, kind: "mcq", marks: 1,
    prompt: t("Which blood vessel carries oxygenated blood from the lungs to the heart?", "Pa bibell waed sy'n cario gwaed ocsigenedig o'r ysgyfaint i'r galon?"),
    options: opts(
      ["a", "Pulmonary vein", "Gwythïen ysgyfeiniol"],
      ["b", "Pulmonary artery", "Rhydweli ysgyfeiniol"],
      ["c", "Vena cava", "Gwythïen gava"],
      ["d", "Aorta", "Aorta"],
    ),
    answer: "a",
    explanation: t("The pulmonary vein brings oxygenated blood into the left atrium. The pulmonary artery carries deoxygenated blood to the lungs.", "Mae'r wythïen ysgyfeiniol yn dod â gwaed ocsigenedig i'r atriwm chwith. Mae'r rhydweli ysgyfeiniol yn cario gwaed dadocsigenedig i'r ysgyfaint."),
  },
  {
    id: "bio-c64", topicId, kind: "written", marks: 2,
    prompt: t("Explain how the structure of a capillary suits its function.", "Esboniwch sut mae adeiledd capilari yn gweddu i'w swyddogaeth."),
    markScheme: {
      en: ["Its wall is one cell thick, so the diffusion distance is short.", "So substances such as oxygen and glucose can pass between the blood and cells quickly."],
      cy: ["Mae ei wal un gell o drwch, felly mae'r pellter tryledu yn fyr.", "Fel y gall sylweddau fel ocsigen a glwcos fynd rhwng y gwaed a'r celloedd yn gyflym."],
    },
    modelAnswer: t("A capillary wall is only one cell thick, giving a short diffusion distance, so oxygen and glucose can pass quickly between the blood and the cells.", "Mae wal capilari yn un gell o drwch yn unig, sy'n rhoi pellter tryledu byr, felly gall ocsigen a glwcos fynd yn gyflym rhwng y gwaed a'r celloedd."),
    explanation: t("One mark for the structure and one for how it helps.", "Un marc am yr adeiledd ac un am sut mae'n helpu."),
  },

  // ---- Blood ----
  {
    id: "bio-c65", topicId, kind: "match", marks: 4,
    prompt: t("Match each part of the blood to its function.", "Cysylltwch bob rhan o'r gwaed â'i swyddogaeth."),
    pairs: [
      { id: "rbc", left: t("Red blood cell", "Cell waed goch"), right: t("Carries oxygen", "Cario ocsigen") },
      { id: "wbc", left: t("White blood cell", "Cell waed wen"), right: t("Defends against pathogens", "Amddiffyn rhag pathogenau") },
      { id: "plat", left: t("Platelet", "Platen"), right: t("Helps the blood to clot", "Helpu'r gwaed i geulo") },
      { id: "plasma", left: t("Plasma", "Plasma"), right: t("Carries dissolved substances such as urea", "Cario sylweddau toddedig fel wrea") },
    ],
    explanation: t("One mark for each correct match.", "Un marc am bob pâr cywir."),
  },
  {
    id: "bio-c66", topicId, kind: "mcq", marks: 1,
    prompt: t("Why do red blood cells have no nucleus?", "Pam does gan gelloedd gwaed coch ddim cnewyllyn?"),
    options: opts(
      ["a", "To make more room for haemoglobin", "I wneud mwy o le i haemoglobin"],
      ["b", "Because they don't need energy", "Oherwydd nad oes angen egni arnyn nhw"],
      ["c", "To make antibodies", "I wneud gwrthgyrff"],
      ["d", "To help them divide faster", "I'w helpu i rannu'n gyflymach"],
    ),
    answer: "a",
    explanation: t("More haemoglobin means more oxygen can be carried.", "Mae mwy o haemoglobin yn golygu y gellir cario mwy o ocsigen."),
  },
  {
    id: "bio-c67", topicId, kind: "mcq", marks: 1,
    prompt: t("What does haemoglobin do in the lungs?", "Beth mae haemoglobin yn ei wneud yn yr ysgyfaint?"),
    options: opts(
      ["a", "Binds to oxygen to form oxyhaemoglobin", "Rhwymo wrth ocsigen i ffurfio ocsihaemoglobin"],
      ["b", "Releases carbon dioxide to the air", "Rhyddhau carbon deuocsid i'r aer"],
      ["c", "Digests oxygen", "Treulio ocsigen"],
      ["d", "Makes platelets", "Gwneud platennau"],
    ),
    answer: "a",
    explanation: t("Oxyhaemoglobin carries oxygen to the tissues, where it is released.", "Mae ocsihaemoglobin yn cario ocsigen i'r meinweoedd, lle mae'n cael ei ryddhau."),
  },
  {
    id: "bio-c68", topicId, kind: "mcq", marks: 1,
    prompt: t("Why is the biconcave shape useful for a red blood cell?", "Pam mae'r siâp dwygeuol yn ddefnyddiol i gell waed goch?"),
    options: opts(
      ["a", "It gives a large surface area for taking in oxygen", "Mae'n rhoi arwynebedd arwyneb mawr i dderbyn ocsigen"],
      ["b", "It makes the cell stronger", "Mae'n gwneud y gell yn gryfach"],
      ["c", "It stops the cell moving", "Mae'n atal y gell rhag symud"],
      ["d", "It lets the cell divide", "Mae'n gadael i'r gell rannu"],
    ),
    answer: "a",
    explanation: t("A larger surface area to volume ratio means oxygen can diffuse in and out quickly.", "Mae cymhareb arwynebedd arwyneb i gyfaint fwy yn golygu y gall ocsigen dryledu i mewn ac allan yn gyflym."),
  },
  {
    id: "bio-c69", topicId, kind: "multi", marks: 3,
    prompt: t("Which of these are carried in blood plasma?", "Pa rai o'r rhain sy'n cael eu cario mewn plasma gwaed?"),
    options: opts(
      ["a", "Carbon dioxide", "Carbon deuocsid"],
      ["b", "Urea", "Wrea"],
      ["c", "Hormones", "Hormonau"],
      ["d", "Haemoglobin", "Haemoglobin"],
    ),
    answers: ["a", "b", "c"],
    explanation: t("Haemoglobin is inside red blood cells, not dissolved in the plasma.", "Mae haemoglobin y tu mewn i gelloedd gwaed coch, nid wedi'i doddi yn y plasma."),
  },

  // ---- Heart disease, risk factors, cancer ----
  {
    id: "bio-c70", topicId, kind: "mcq", marks: 1,
    prompt: t("What causes coronary heart disease?", "Beth sy'n achosi clefyd coronaidd y galon?"),
    options: opts(
      ["a", "Fatty material builds up in the coronary arteries and narrows them", "Mae deunydd brasterog yn cronni yn y rhydwelïau coronaidd ac yn eu culhau"],
      ["b", "A virus infects the heart", "Mae firws yn heintio'r galon"],
      ["c", "The valves grow too large", "Mae'r falfiau'n tyfu'n rhy fawr"],
      ["d", "The heart makes too many red blood cells", "Mae'r galon yn gwneud gormod o gelloedd gwaed coch"],
    ),
    answer: "a",
    explanation: t("Less blood reaches the heart muscle, so it gets less oxygen.", "Mae llai o waed yn cyrraedd cyhyr y galon, felly mae'n cael llai o ocsigen."),
  },
  {
    id: "bio-c71", topicId, kind: "mcq", marks: 1,
    prompt: t("What does a stent do?", "Beth mae stent yn ei wneud?"),
    options: opts(
      ["a", "Keeps a narrowed coronary artery open", "Cadw rhydweli goronaidd gul ar agor"],
      ["b", "Lowers blood cholesterol", "Gostwng colesterol y gwaed"],
      ["c", "Replaces a faulty valve", "Disodli falf ddiffygiol"],
      ["d", "Controls the heart rate", "Rheoli cyfradd curiad y galon"],
    ),
    answer: "a",
    explanation: t("A is a stent, B is a statin, C is a valve replacement and D is a pacemaker.", "Stent yw A, statin yw B, disodli falf yw C a rheolydd calon yw D."),
  },
  {
    id: "bio-c72", topicId, kind: "multi", marks: 2,
    prompt: t("Which two are risk factors for coronary heart disease?", "Pa ddau sy'n ffactorau risg ar gyfer clefyd coronaidd y galon?"),
    options: opts(
      ["a", "Smoking", "Ysmygu"],
      ["b", "A diet high in saturated fat", "Diet sy'n uchel mewn braster dirlawn"],
      ["c", "Regular exercise", "Ymarfer corff rheolaidd"],
      ["d", "Eating plenty of fruit and vegetables", "Bwyta digon o ffrwythau a llysiau"],
    ),
    answers: ["a", "b"],
    explanation: t("Exercise and a balanced diet lower the risk.", "Mae ymarfer corff a diet gytbwys yn gostwng y risg."),
  },
  {
    id: "bio-c73", topicId, kind: "mcq", marks: 1,
    prompt: t("What is a benign tumour?", "Beth yw tiwmor diniwed?"),
    options: opts(
      ["a", "A growth of cells that stays in one place and doesn't spread", "Twf o gelloedd sy'n aros mewn un lle ac nad yw'n lledaenu"],
      ["b", "A tumour that spreads to other organs", "Tiwmor sy'n lledaenu i organau eraill"],
      ["c", "Another name for a secondary tumour", "Enw arall am diwmor eilaidd"],
      ["d", "A tumour that can only form in the lungs", "Tiwmor na all ffurfio ond yn yr ysgyfaint"],
    ),
    answer: "a",
    explanation: t("Malignant tumours invade other tissues and spread. Benign ones don't.", "Mae tiwmorau malaen yn goresgyn meinweoedd eraill ac yn lledaenu. Dydy rhai diniwed ddim."),
  },
  {
    id: "bio-c74", topicId, kind: "written", marks: 2,
    prompt: t("Explain how statins reduce the risk of coronary heart disease, and give one disadvantage of taking them.", "Esboniwch sut mae statinau yn lleihau'r risg o glefyd coronaidd y galon, a rhowch un anfantais o'u cymryd."),
    markScheme: {
      en: ["They reduce the level of cholesterol in the blood, which slows the build-up of fatty material in the arteries.", "Disadvantage: they must be taken for a long time / can have side effects such as muscle pain."],
      cy: ["Maen nhw'n lleihau lefel y colesterol yn y gwaed, sy'n arafu cronni deunydd brasterog yn y rhydwelïau.", "Anfantais: rhaid eu cymryd am amser hir / gallan nhw gael sgil-effeithiau fel poen yn y cyhyrau."],
    },
    modelAnswer: t("Statins lower blood cholesterol, which slows the build-up of fatty deposits in the coronary arteries. A disadvantage is that they have to be taken for a long time and can cause side effects.", "Mae statinau yn gostwng colesterol y gwaed, sy'n arafu cronni dyddodion brasterog yn y rhydwelïau coronaidd. Anfantais yw bod rhaid eu cymryd am amser hir a gallan nhw achosi sgil-effeithiau."),
    explanation: t("One mark for how they work and one for a disadvantage.", "Un marc am sut maen nhw'n gweithio ac un am anfantais."),
  },

  // ---- Plants ----
  {
    id: "bio-c75", topicId, kind: "mcq", marks: 1,
    prompt: t("What is transpiration?", "Beth yw trydarthiad?"),
    options: opts(
      ["a", "Loss of water vapour from a plant, mainly through the stomata", "Colli anwedd dŵr o blanhigyn, yn bennaf drwy'r stomata"],
      ["b", "Movement of sugars to the roots", "Symud siwgrau i'r gwreiddiau"],
      ["c", "Absorption of water by the roots", "Amsugno dŵr gan y gwreiddiau"],
      ["d", "Making food using light", "Gwneud bwyd gan ddefnyddio golau"],
    ),
    answer: "a",
    explanation: t("B is translocation, C is water uptake and D is photosynthesis.", "Trawsleoli yw B, derbyn dŵr yw C a ffotosynthesis yw D."),
  },
  {
    id: "bio-c76", topicId, kind: "multi", marks: 2,
    prompt: t("Which two conditions increase the rate of transpiration?", "Pa ddwy amod sy'n cynyddu cyfradd trydarthiad?"),
    options: opts(
      ["a", "A high temperature", "Tymheredd uchel"],
      ["b", "High humidity", "Lleithder uchel"],
      ["c", "Strong air movement", "Symudiad aer cryf"],
      ["d", "Low light intensity", "Dwyster golau isel"],
    ),
    answers: ["a", "c"],
    explanation: t("High humidity slows it, because the air around the leaf already holds water vapour. Low light means more stomata close.", "Mae lleithder uchel yn ei arafu, oherwydd bod yr aer o gwmpas y ddeilen eisoes yn dal anwedd dŵr. Mae golau isel yn golygu bod mwy o stomata'n cau."),
  },
  {
    id: "bio-c77", topicId, kind: "mcq", marks: 1,
    prompt: t("Which tissue carries dissolved sugars around a plant?", "Pa feinwe sy'n cario siwgrau toddedig o gwmpas planhigyn?"),
    options: opts(
      ["a", "Phloem", "Ffloem"],
      ["b", "Xylem", "Sylem"],
      ["c", "Palisade mesophyll", "Mesoffyl palis"],
      ["d", "Epidermis", "Epidermis"],
    ),
    answer: "a",
    explanation: t("Phloem carries sugars in both directions. Xylem carries water up from the roots.", "Mae ffloem yn cario siwgrau i'r ddau gyfeiriad. Mae sylem yn cario dŵr i fyny o'r gwreiddiau."),
  },
  {
    id: "bio-c78", topicId, kind: "mcq", marks: 1,
    prompt: t("What is the job of guard cells?", "Beth yw swydd celloedd gwarchod?"),
    options: opts(
      ["a", "To open and close the stomata", "Agor a chau'r stomata"],
      ["b", "To carry water up the stem", "Cario dŵr i fyny'r coesyn"],
      ["c", "To absorb light for photosynthesis", "Amsugno golau ar gyfer ffotosynthesis"],
      ["d", "To store sugars", "Storio siwgrau"],
    ),
    answer: "a",
    explanation: t("Guard cells control gas exchange and water loss by changing the size of the stomata.", "Mae celloedd gwarchod yn rheoli cyfnewid nwyon a cholli dŵr drwy newid maint y stomata."),
  },
  {
    id: "bio-c79", topicId, kind: "written", marks: 2,
    prompt: t("Explain why a plant wilts when it loses water faster than it can take it up.", "Esboniwch pam mae planhigyn yn gwywo pan fydd yn colli dŵr yn gyflymach nag y gall ei dderbyn."),
    markScheme: {
      en: ["The cells lose water and become flaccid (they lose turgor pressure).", "So the stems and leaves can no longer be supported and they droop."],
      cy: ["Mae'r celloedd yn colli dŵr ac yn mynd yn llipa (maen nhw'n colli pwysau chwydd).", "Felly ni all y coesynnau a'r dail gael eu cynnal mwyach ac maen nhw'n gwyro."],
    },
    modelAnswer: t("The cells lose water and become flaccid, so there is no turgor pressure pushing against the cell walls. The stems and leaves are no longer supported and they droop.", "Mae'r celloedd yn colli dŵr ac yn mynd yn llipa, felly does dim pwysau chwydd yn gwthio yn erbyn y cellfuriau. Ni chaiff y coesynnau a'r dail eu cynnal mwyach ac maen nhw'n gwyro."),
    explanation: t("One mark for each point.", "Un marc am bob pwynt."),
  },
];
