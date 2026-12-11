import type { Lesson } from "@/lib/content/types";

// AQA GCSE Biology (8461) sections 4.2.2.2 to 4.2.2.8. Welsh text is a draft awaiting teacher review.

const AQA = "aqa-gcse-biology";

export const heartAndVessels: Lesson = {
  id: "bio-heart-vessels",
  subjectId: "biology",
  topicId: "bio-organisation",
  minutes: 12,
  specRefs: [
    { qualificationId: AQA, ref: "4.2.2.2" },
    { qualificationId: AQA, ref: "4.2.2.3" },
  ],
  quiz: ["bio-c60", "bio-c61", "bio-c62"],
  cyStatus: "draft",
  title: { en: "The heart and blood vessels", cy: "Y galon a'r pibellau gwaed" },
  summary: {
    en: "The double circulatory system, the route blood takes through the heart, and how arteries, veins and capillaries differ.",
    cy: "Y system gylchrediad dwbl, y llwybr mae gwaed yn ei ddilyn drwy'r galon, a sut mae rhydwelïau, gwythiennau a chapilarïau yn wahanol.",
  },
  body: {
    en: [
      { type: "p", text: "Humans have a double circulatory system. In one circuit, blood travels from the heart to the lungs to pick up oxygen and then returns to the heart. In the other, the heart pumps that oxygenated blood around the rest of the body. Blood passes through the heart twice on each full trip." },
      { type: "h", text: "The heart" },
      { type: "p", text: "The heart is an organ made mostly of muscle tissue. It has four chambers. The two upper chambers, the atria, receive blood. The two lower chambers, the ventricles, pump it out. Valves between the chambers and in the exits stop blood flowing backwards." },
      {
        type: "list",
        ordered: true,
        items: [
          "Deoxygenated blood from the body enters the right atrium through the vena cava.",
          "It passes into the right ventricle, which pumps it to the lungs through the pulmonary artery.",
          "In the lungs the blood picks up oxygen. It returns to the left atrium through the pulmonary vein.",
          "It passes into the left ventricle, which pumps it around the body through the aorta.",
        ],
      },
      { type: "p", text: "The wall of the left ventricle is much thicker than the right. The left ventricle has to pump blood around the whole body at higher pressure, while the right only has to reach the nearby lungs." },
      { type: "p", text: "The heart muscle has its own blood supply from the coronary arteries. A group of cells in the right atrium wall acts as a natural pacemaker and controls the resting heart rate. If this doesn't work properly, an artificial pacemaker can be fitted to give the heart regular electrical signals." },
      { type: "h", text: "Blood vessels" },
      {
        type: "list",
        items: [
          "Arteries carry blood away from the heart at high pressure. They have thick, elastic, muscular walls and a narrow lumen (the space inside).",
          "Veins carry blood back to the heart at low pressure. They have thinner walls and a wider lumen, and valves that prevent backflow.",
          "Capillaries are tiny vessels that connect arteries and veins and run close to every cell. Their walls are one cell thick, so substances can pass through quickly.",
        ],
      },
      { type: "callout", tone: "warning", text: "Arteries don't always carry oxygenated blood, and veins don't always carry deoxygenated blood. The pulmonary artery carries deoxygenated blood and the pulmonary vein carries oxygenated blood. Define them by direction relative to the heart." },
      {
        type: "terms",
        items: [
          { id: "atrium", term: "Atrium", def: "An upper chamber of the heart that receives blood." },
          { id: "ventricle", term: "Ventricle", def: "A lower chamber of the heart that pumps blood out." },
          { id: "artery", term: "Artery", def: "A vessel carrying blood away from the heart at high pressure." },
          { id: "vein", term: "Vein", def: "A vessel carrying blood towards the heart, with valves to stop backflow." },
          { id: "capillary", term: "Capillary", def: "A tiny vessel with walls one cell thick where substances are exchanged." },
          { id: "pacemaker", term: "Pacemaker", def: "A group of cells in the right atrium that controls the resting heart rate." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae gan bobl system gylchrediad dwbl. Mewn un gylched, mae gwaed yn teithio o'r galon i'r ysgyfaint i gasglu ocsigen ac yna'n dychwelyd i'r galon. Yn y llall, mae'r galon yn pwmpio'r gwaed ocsigenedig hwnnw o gwmpas gweddill y corff. Mae gwaed yn mynd drwy'r galon ddwywaith ar bob taith lawn." },
      { type: "h", text: "Y galon" },
      { type: "p", text: "Organ sydd wedi'i gwneud yn bennaf o feinwe gyhyrol yw'r galon. Mae ganddi bedair siambr. Mae'r ddwy siambr uchaf, yr atria, yn derbyn gwaed. Mae'r ddwy siambr isaf, y fentriglau, yn ei bwmpio allan. Mae falfiau rhwng y siambrau ac yn y ffyrdd allan yn atal gwaed rhag llifo am yn ôl." },
      {
        type: "list",
        ordered: true,
        items: [
          "Mae gwaed dadocsigenedig o'r corff yn mynd i mewn i'r atriwm dde drwy'r wythïen gava.",
          "Mae'n mynd i mewn i'r fentrigl dde, sy'n ei bwmpio i'r ysgyfaint drwy'r rhydweli ysgyfeiniol.",
          "Yn yr ysgyfaint mae'r gwaed yn codi ocsigen. Mae'n dychwelyd i'r atriwm chwith drwy'r wythïen ysgyfeiniol.",
          "Mae'n mynd i mewn i'r fentrigl chwith, sy'n ei bwmpio o gwmpas y corff drwy'r aorta.",
        ],
      },
      { type: "p", text: "Mae wal y fentrigl chwith yn llawer mwy trwchus na'r un dde. Mae'n rhaid i'r fentrigl chwith bwmpio gwaed o gwmpas y corff cyfan ar bwysedd uwch, tra bod yn rhaid i'r dde gyrraedd yr ysgyfaint cyfagos yn unig." },
      { type: "p", text: "Mae gan gyhyr y galon ei gyflenwad gwaed ei hun o'r rhydwelïau coronaidd. Mae grŵp o gelloedd yn wal yr atriwm dde yn gweithredu fel rheolydd calon naturiol ac yn rheoli cyfradd curiad y galon wrth orffwys. Os nad yw hwn yn gweithio'n iawn, gellir gosod rheolydd calon artiffisial i roi signalau trydanol rheolaidd i'r galon." },
      { type: "h", text: "Pibellau gwaed" },
      {
        type: "list",
        items: [
          "Mae rhydwelïau yn cario gwaed i ffwrdd o'r galon ar bwysedd uchel. Mae ganddyn nhw waliau trwchus, elastig, cyhyrog a lwmen cul (y gofod y tu mewn).",
          "Mae gwythiennau yn cario gwaed yn ôl i'r galon ar bwysedd isel. Mae ganddyn nhw waliau teneuach a lwmen ehangach, a falfiau sy'n atal ôl-lif.",
          "Pibellau bach iawn yw capilarïau sy'n cysylltu rhydwelïau a gwythiennau ac yn rhedeg yn agos at bob cell. Mae eu waliau un gell o drwch, felly gall sylweddau fynd drwodd yn gyflym.",
        ],
      },
      { type: "callout", tone: "warning", text: "Dydy rhydwelïau ddim bob amser yn cario gwaed ocsigenedig, a dydy gwythiennau ddim bob amser yn cario gwaed dadocsigenedig. Mae'r rhydweli ysgyfeiniol yn cario gwaed dadocsigenedig ac mae'r wythïen ysgyfeiniol yn cario gwaed ocsigenedig. Diffiniwch nhw yn ôl cyfeiriad o'i gymharu â'r galon." },
      {
        type: "terms",
        items: [
          { id: "atrium", term: "Atriwm", def: "Siambr uchaf y galon sy'n derbyn gwaed." },
          { id: "ventricle", term: "Fentrigl", def: "Siambr isaf y galon sy'n pwmpio gwaed allan." },
          { id: "artery", term: "Rhydweli", def: "Pibell sy'n cario gwaed i ffwrdd o'r galon ar bwysedd uchel." },
          { id: "vein", term: "Gwythïen", def: "Pibell sy'n cario gwaed tuag at y galon, â falfiau i atal ôl-lif." },
          { id: "capillary", term: "Capilari", def: "Pibell fach iawn â waliau un gell o drwch lle caiff sylweddau eu cyfnewid." },
          { id: "pacemaker", term: "Rheolydd calon", def: "Grŵp o gelloedd yn yr atriwm dde sy'n rheoli cyfradd curiad y galon wrth orffwys." },
        ],
      },
    ],
  },
};

export const blood: Lesson = {
  id: "bio-blood",
  subjectId: "biology",
  topicId: "bio-organisation",
  minutes: 8,
  specRefs: [{ qualificationId: AQA, ref: "4.2.2.4" }],
  quiz: ["bio-c65", "bio-c66", "bio-c67"],
  cyStatus: "draft",
  title: { en: "Blood", cy: "Gwaed" },
  summary: {
    en: "Plasma, red and white blood cells and platelets, and how each is built for its job.",
    cy: "Plasma, celloedd gwaed coch a gwyn a phlatennau, a sut mae pob un wedi'i adeiladu ar gyfer ei swydd.",
  },
  body: {
    en: [
      { type: "p", text: "Blood is a tissue. It is a liquid with different kinds of cell carried in it." },
      { type: "h", text: "Plasma" },
      { type: "p", text: "Plasma is the pale yellow liquid part of blood. It carries many substances around the body: carbon dioxide from the organs to the lungs, urea from the liver to the kidneys, hormones, and digested food from the small intestine to the cells." },
      { type: "h", text: "Red blood cells" },
      { type: "p", text: "Red blood cells carry oxygen from the lungs to every cell in the body. They are shaped as biconcave discs, which gives a large surface area for taking in oxygen. They have no nucleus, so there is more room for haemoglobin, the red protein. In the lungs haemoglobin binds to oxygen to form oxyhaemoglobin. In the tissues it releases the oxygen again." },
      { type: "h", text: "White blood cells" },
      { type: "p", text: "White blood cells defend the body against pathogens. They have a nucleus. Some, called phagocytes, engulf and digest pathogens. Others, called lymphocytes, make antibodies. You will meet both again in the lessons on infection and immunity." },
      { type: "h", text: "Platelets" },
      { type: "p", text: "Platelets are small fragments of cells with no nucleus. They help the blood to clot at a wound. The clot forms a scab that stops blood loss and keeps microorganisms out." },
      { type: "callout", tone: "exam", text: "Link every feature to its job: 'no nucleus, so more space for haemoglobin, so it can carry more oxygen'. A feature on its own gets no mark." },
      {
        type: "terms",
        items: [
          { id: "plasma", term: "Plasma", def: "The liquid part of blood that carries dissolved substances around the body." },
          { id: "haemoglobin", term: "Haemoglobin", def: "A red protein in red blood cells that binds to oxygen." },
          { id: "oxyhaemoglobin", term: "Oxyhaemoglobin", def: "Haemoglobin combined with oxygen." },
          { id: "phagocyte", term: "Phagocyte", def: "A white blood cell that engulfs and digests pathogens." },
          { id: "platelet", term: "Platelet", def: "A small fragment of a cell that helps blood to clot." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Meinwe yw gwaed. Hylif ydyw â gwahanol fathau o gell yn cael eu cario ynddo." },
      { type: "h", text: "Plasma" },
      { type: "p", text: "Plasma yw rhan hylifol felen golau gwaed. Mae'n cario llawer o sylweddau o gwmpas y corff: carbon deuocsid o'r organau i'r ysgyfaint, wrea o'r afu i'r arennau, hormonau, a bwyd wedi'i dreulio o'r coluddyn bach i'r celloedd." },
      { type: "h", text: "Celloedd gwaed coch" },
      { type: "p", text: "Mae celloedd gwaed coch yn cario ocsigen o'r ysgyfaint i bob cell yn y corff. Mae ganddyn nhw siâp disgiau dwygeuol, sy'n rhoi arwynebedd arwyneb mawr i dderbyn ocsigen. Does ganddyn nhw ddim cnewyllyn, felly mae mwy o le i haemoglobin, y protein coch. Yn yr ysgyfaint mae haemoglobin yn rhwymo wrth ocsigen i ffurfio ocsihaemoglobin. Yn y meinweoedd mae'n rhyddhau'r ocsigen eto." },
      { type: "h", text: "Celloedd gwaed gwyn" },
      { type: "p", text: "Mae celloedd gwaed gwyn yn amddiffyn y corff rhag pathogenau. Mae ganddyn nhw gnewyllyn. Mae rhai, o'r enw ffagocytau, yn amlyncu ac yn treulio pathogenau. Mae eraill, o'r enw lymffocytau, yn gwneud gwrthgyrff. Byddwch yn cwrdd â'r ddau eto yn y gwersi ar haint ac imiwnedd." },
      { type: "h", text: "Platennau" },
      { type: "p", text: "Darnau bach o gelloedd heb gnewyllyn yw platennau. Maen nhw'n helpu'r gwaed i geulo wrth glwyf. Mae'r clot yn ffurfio cramen sy'n atal colli gwaed ac yn cadw micro-organebau allan." },
      { type: "callout", tone: "exam", text: "Cysylltwch bob nodwedd â'i swydd: 'dim cnewyllyn, felly mwy o le i haemoglobin, felly gall gario mwy o ocsigen'. Nid yw nodwedd ar ei phen ei hun yn ennill marc." },
      {
        type: "terms",
        items: [
          { id: "plasma", term: "Plasma", def: "Rhan hylifol gwaed sy'n cario sylweddau toddedig o gwmpas y corff." },
          { id: "haemoglobin", term: "Haemoglobin", def: "Protein coch mewn celloedd gwaed coch sy'n rhwymo wrth ocsigen." },
          { id: "oxyhaemoglobin", term: "Ocsihaemoglobin", def: "Haemoglobin wedi'i gyfuno ag ocsigen." },
          { id: "phagocyte", term: "Ffagocyt", def: "Cell waed wen sy'n amlyncu ac yn treulio pathogenau." },
          { id: "platelet", term: "Platen", def: "Darn bach o gell sy'n helpu gwaed i geulo." },
        ],
      },
    ],
  },
};

export const heartDisease: Lesson = {
  id: "bio-heart-disease",
  subjectId: "biology",
  topicId: "bio-organisation",
  minutes: 12,
  specRefs: [
    { qualificationId: AQA, ref: "4.2.2.5" },
    { qualificationId: AQA, ref: "4.2.2.6" },
    { qualificationId: AQA, ref: "4.2.2.7" },
    { qualificationId: AQA, ref: "4.2.2.8" },
  ],
  quiz: ["bio-c70", "bio-c71", "bio-c72"],
  cyStatus: "draft",
  title: { en: "Coronary heart disease, risk factors and cancer", cy: "Clefyd coronaidd y galon, ffactorau risg a chanser" },
  summary: {
    en: "Non-communicable diseases, how coronary heart disease is treated, and how cancer starts and spreads.",
    cy: "Clefydau anheintus, sut mae clefyd coronaidd y galon yn cael ei drin, a sut mae canser yn dechrau ac yn lledaenu.",
  },
  body: {
    en: [
      { type: "p", text: "A non-communicable disease is one that can't be passed from one person to another. Coronary heart disease and most cancers are examples." },
      { type: "h", text: "Coronary heart disease" },
      { type: "p", text: "In coronary heart disease, layers of fatty material build up inside the coronary arteries. This narrows them and reduces the blood flow to the heart muscle. The muscle gets less oxygen, which can cause pain or a heart attack." },
      {
        type: "list",
        items: [
          "Stents are tubes put inside a narrowed coronary artery to keep it open. They work straight away, but the person still has the underlying problem.",
          "Statins are drugs that reduce the blood cholesterol level, which slows the build-up of fatty material. They have to be taken for a long time, and some people get side effects such as muscle pain.",
          "If the heart's valves leak or don't open fully, a faulty valve can be replaced with a mechanical or a biological one.",
          "In heart failure a donor heart can be transplanted. Artificial hearts can keep a patient alive while they wait, but they carry risks of blood clots and infection.",
        ],
      },
      { type: "h", text: "Risk factors" },
      { type: "p", text: "A risk factor is something that increases the chance of getting a disease. It doesn't guarantee that you will get it. Many diseases have several risk factors working together:" },
      {
        type: "list",
        items: [
          "Smoking, a diet high in saturated fat, and lack of exercise raise the risk of coronary heart disease.",
          "Obesity raises the risk of type 2 diabetes.",
          "Alcohol can damage the liver and brain, and a pregnant woman who drinks risks harming her unborn baby.",
          "Carcinogens, including ionising radiation such as X-rays and UV light, can cause cancer.",
        ],
      },
      { type: "h", text: "Cancer" },
      { type: "p", text: "Cancer is the result of changes in cells that lead to uncontrolled growth and division. The cells form a lump called a tumour." },
      {
        type: "list",
        items: [
          "A benign tumour grows in one place and doesn't spread to other parts of the body. It is usually not dangerous.",
          "A malignant tumour is cancer. Its cells invade neighbouring tissues and can spread in the blood to other parts of the body, where they form secondary tumours.",
        ],
      },
      { type: "p", text: "Some risk factors for cancer are inherited, some are lifestyle choices such as smoking and obesity, and some are things in the environment, such as UV light or a viral infection." },
      { type: "callout", tone: "exam", text: "'Benign' and 'malignant' are about whether cells spread. A benign tumour can still be removed if it presses on something." },
      {
        type: "terms",
        items: [
          { id: "non-communicable", term: "Non-communicable disease", def: "A disease that can't be passed from one person to another." },
          { id: "stent", term: "Stent", def: "A tube inserted into an artery to keep it open." },
          { id: "statin", term: "Statin", def: "A drug that reduces the level of cholesterol in the blood." },
          { id: "risk-factor", term: "Risk factor", def: "Something that increases the chance of getting a disease." },
          { id: "tumour", term: "Tumour", def: "A lump of cells that have grown and divided in an uncontrolled way." },
          { id: "malignant", term: "Malignant", def: "Describes a tumour that invades other tissues and can spread; this is cancer." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Clefyd anheintus yw un na ellir ei basio o un person i'r llall. Mae clefyd coronaidd y galon a'r rhan fwyaf o ganserau yn enghreifftiau." },
      { type: "h", text: "Clefyd coronaidd y galon" },
      { type: "p", text: "Mewn clefyd coronaidd y galon, mae haenau o ddeunydd brasterog yn cronni y tu mewn i'r rhydwelïau coronaidd. Mae hyn yn eu culhau ac yn lleihau llif y gwaed i gyhyr y galon. Mae'r cyhyr yn cael llai o ocsigen, a all achosi poen neu drawiad ar y galon." },
      {
        type: "list",
        items: [
          "Tiwbiau a roddir y tu mewn i rydweli goronaidd gul i'w chadw ar agor yw stentiau. Maen nhw'n gweithio ar unwaith, ond mae gan y person y broblem sylfaenol o hyd.",
          "Cyffuriau sy'n lleihau lefel y colesterol yn y gwaed yw statinau, sy'n arafu cronni deunydd brasterog. Mae'n rhaid eu cymryd am amser hir, ac mae rhai pobl yn cael sgil-effeithiau fel poen yn y cyhyrau.",
          "Os yw falfiau'r galon yn gollwng neu ddim yn agor yn llawn, gellir disodli falf ddiffygiol ag un fecanyddol neu fiolegol.",
          "Mewn methiant y galon gellir trawsblannu calon rhoddwr. Gall calonnau artiffisial gadw claf yn fyw tra byddan nhw'n aros, ond mae risgiau o geuladau gwaed a haint.",
        ],
      },
      { type: "h", text: "Ffactorau risg" },
      { type: "p", text: "Ffactor risg yw rhywbeth sy'n cynyddu'r siawns o gael clefyd. Dydy e ddim yn gwarantu y byddwch chi'n ei gael. Mae gan lawer o glefydau sawl ffactor risg yn gweithio gyda'i gilydd:" },
      {
        type: "list",
        items: [
          "Mae ysmygu, diet sy'n uchel mewn braster dirlawn, a diffyg ymarfer corff yn codi'r risg o glefyd coronaidd y galon.",
          "Mae gordewdra yn codi'r risg o ddiabetes math 2.",
          "Gall alcohol niweidio'r afu a'r ymennydd, ac mae menyw feichiog sy'n yfed yn peryglu niweidio ei babi heb ei eni.",
          "Gall carsinogenau, gan gynnwys ymbelydredd ïoneiddio fel pelydrau X a golau UV, achosi canser.",
        ],
      },
      { type: "h", text: "Canser" },
      { type: "p", text: "Canser yw canlyniad newidiadau mewn celloedd sy'n arwain at dwf a rhaniad heb ei reoli. Mae'r celloedd yn ffurfio lwmp o'r enw tiwmor." },
      {
        type: "list",
        items: [
          "Mae tiwmor diniwed yn tyfu mewn un lle ac nid yw'n lledaenu i rannau eraill o'r corff. Fel arfer nid yw'n beryglus.",
          "Canser yw tiwmor malaen. Mae ei gelloedd yn goresgyn meinweoedd cyfagos a gallan nhw ledaenu yn y gwaed i rannau eraill o'r corff, lle maen nhw'n ffurfio tiwmorau eilaidd.",
        ],
      },
      { type: "p", text: "Mae rhai ffactorau risg ar gyfer canser yn cael eu hetifeddu, mae rhai yn ddewisiadau ffordd o fyw fel ysmygu a gordewdra, ac mae rhai yn bethau yn yr amgylchedd, fel golau UV neu haint firol." },
      { type: "callout", tone: "exam", text: "Mae 'diniwed' a 'malaen' yn ymwneud ag a yw celloedd yn lledaenu. Gellir tynnu tiwmor diniwed o hyd os yw'n gwasgu ar rywbeth." },
      {
        type: "terms",
        items: [
          { id: "non-communicable", term: "Clefyd anheintus", def: "Clefyd na ellir ei basio o un person i'r llall." },
          { id: "stent", term: "Stent", def: "Tiwb a roddir mewn rhydweli i'w chadw ar agor." },
          { id: "statin", term: "Statin", def: "Cyffur sy'n lleihau lefel y colesterol yn y gwaed." },
          { id: "risk-factor", term: "Ffactor risg", def: "Rhywbeth sy'n cynyddu'r siawns o gael clefyd." },
          { id: "tumour", term: "Tiwmor", def: "Lwmp o gelloedd sydd wedi tyfu a rhannu mewn ffordd heb ei rheoli." },
          { id: "malignant", term: "Malaen", def: "Yn disgrifio tiwmor sy'n goresgyn meinweoedd eraill ac yn gallu lledaenu; canser yw hwn." },
        ],
      },
    ],
  },
};
