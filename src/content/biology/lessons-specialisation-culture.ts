import type { Lesson } from "@/lib/content/types";

// AQA GCSE Biology (8461) sections 4.1.1.3, 4.1.1.4 and 4.1.1.6. Welsh text is a draft awaiting teacher review.

const AQA = "aqa-gcse-biology";

export const specialisation: Lesson = {
  id: "bio-specialisation",
  subjectId: "biology",
  topicId: "bio-cell-biology",
  minutes: 12,
  specRefs: [
    { qualificationId: AQA, ref: "4.1.1.3" },
    { qualificationId: AQA, ref: "4.1.1.4" },
  ],
  quiz: ["bio-c25", "bio-c26", "bio-c27"],
  cyStatus: "draft",
  title: { en: "Cell differentiation and specialisation", cy: "Gwahaniaethu ac arbenigo celloedd" },
  summary: {
    en: "How cells change to do a particular job, and how the structure of six specialised cells fits what they do.",
    cy: "Sut mae celloedd yn newid i wneud swydd benodol, a sut mae adeiledd chwe chell arbenigol yn gweddu i'w swyddogaeth.",
  },
  body: {
    en: [
      { type: "p", text: "An embryo starts as a ball of identical cells. By the time it is an adult, the body has hundreds of different kinds, from nerve cells to blood cells. The process that makes this happen is called differentiation." },
      { type: "p", text: "As a cell differentiates, it gains the sub-cellular structures it needs for one particular job. A cell that has done this is a specialised cell." },
      { type: "callout", tone: "tip", text: "In most animals, cells differentiate early, while the organism is developing. In an adult animal, differentiation mostly happens to replace or repair cells. Many plant cells keep the ability to differentiate throughout the plant's life." },
      { type: "h", text: "Specialised cells: structure fits function" },
      {
        type: "list",
        items: [
          "Sperm cell: carries the father's genes to the egg. It has a streamlined head and a tail to swim, many mitochondria in the middle section to release energy for the tail, and an acrosome in the head that holds enzymes to digest through the outer layer of the egg.",
          "Nerve cell: carries electrical impulses around the body. A long axon carries the impulse over a distance. Branched endings called dendrites connect to other nerve cells, and synapses pass the signal on using chemicals.",
          "Muscle cell: contracts to produce movement. It contains protein fibres that shorten, many mitochondria to release the energy needed for contraction, and stores of glycogen to supply that energy.",
          "Root hair cell: absorbs water and mineral ions from the soil. Its long extension, the root hair, gives it a large surface area.",
          "Xylem cell: carries water and mineral ions from the roots to the leaves. Xylem cells are hollow tubes, joined end to end with no end walls, and strengthened with rings of lignin. They are dead when mature.",
          "Phloem cell: carries dissolved sugars up and down the plant. Phloem cells have sieve plates, which are end walls with holes in them, so the contents can flow through. Companion cells next to them have many mitochondria and release the energy needed to move sugars in and out.",
        ],
      },
      { type: "callout", tone: "exam", text: "A good answer links the structure to the function with the word 'so' or 'because': \"Muscle cells have many mitochondria so that they can release the energy needed for contraction.\" Naming the structure alone doesn't earn the mark." },
      { type: "callout", tone: "warning", text: "Specialised cells don't give up their DNA. Every body cell has the same genes. A nerve cell and a muscle cell differ because different genes are switched on, not because genes were lost." },
      {
        type: "terms",
        items: [
          { id: "differentiation", term: "Differentiation", def: "The process by which a cell changes to become specialised for its job." },
          { id: "specialised-cell", term: "Specialised cell", def: "A cell with a structure that suits it to one particular function." },
          { id: "acrosome", term: "Acrosome", def: "Part of the head of a sperm cell holding enzymes that digest the outer layer of the egg." },
          { id: "axon", term: "Axon", def: "The long fibre of a nerve cell that carries the electrical impulse." },
          { id: "synapse", term: "Synapse", def: "A junction where one nerve cell passes a signal to the next using chemicals." },
          { id: "lignin", term: "Lignin", def: "A strong substance that forms rings in xylem cells and supports them." },
          { id: "sieve-plate", term: "Sieve plate", def: "An end wall with holes in it between phloem cells, letting sugars flow through." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Pelen o gelloedd unfath yw embryo ar y dechrau. Erbyn i'r organeb fod yn oedolyn, mae gan y corff gannoedd o fathau gwahanol, o gelloedd nerfol i gelloedd gwaed. Gwahaniaethu yw enw'r broses sy'n gwneud i hyn ddigwydd." },
      { type: "p", text: "Wrth i gell wahaniaethu, mae'n cael yr adeileddau isgellog sydd eu hangen arni ar gyfer un swydd benodol. Cell arbenigol yw cell sydd wedi gwneud hyn." },
      { type: "callout", tone: "tip", text: "Yn y rhan fwyaf o anifeiliaid, mae celloedd yn gwahaniaethu'n gynnar, tra bod yr organeb yn datblygu. Mewn anifail llawn dwf, mae gwahaniaethu'n digwydd gan amlaf i ailosod neu atgyweirio celloedd. Mae llawer o gelloedd planhigion yn cadw'r gallu i wahaniaethu drwy gydol oes y planhigyn." },
      { type: "h", text: "Celloedd arbenigol: adeiledd yn gweddu i swyddogaeth" },
      {
        type: "list",
        items: [
          "Cell sberm: yn cario genynnau'r tad i'r wy. Mae ganddi ben llyfn a chynffon i nofio, llawer o fitocondria yn y rhan ganol i ryddhau egni ar gyfer y gynffon, ac acrosom yn y pen sy'n dal ensymau i dreulio drwy haen allanol yr wy.",
          "Cell nerfol: yn cario ysgogiadau trydanol o gwmpas y corff. Mae acson hir yn cario'r ysgogiad dros bellter. Mae pennau canghennog o'r enw dendritau yn cysylltu â chelloedd nerfol eraill, ac mae synapsau yn pasio'r signal ymlaen gan ddefnyddio cemegau.",
          "Cell gyhyr: yn cyfangu i greu symudiad. Mae'n cynnwys ffibrau protein sy'n byrhau, llawer o fitocondria i ryddhau'r egni sydd ei angen ar gyfer cyfangu, a storfeydd o glycogen i gyflenwi'r egni hwnnw.",
          "Cell wreiddflewyn: yn amsugno dŵr ac ïonau mwynol o'r pridd. Mae ei hestyniad hir, y gwreiddflewyn, yn rhoi arwynebedd arwyneb mawr iddi.",
          "Cell sylem: yn cario dŵr ac ïonau mwynol o'r gwreiddiau i'r dail. Tiwbiau gwag yw celloedd sylem, wedi'u cysylltu pen wrth ben heb waliau terfynol, ac wedi'u cryfhau â modrwyau o lignin. Maen nhw'n farw pan fyddan nhw'n aeddfed.",
          "Cell ffloem: yn cario siwgrau toddedig i fyny ac i lawr y planhigyn. Mae gan gelloedd ffloem blatiau hidlo, sef waliau terfynol â thyllau ynddyn nhw, fel y gall y cynnwys lifo drwodd. Mae gan gelloedd cydymaith wrth eu hymyl lawer o fitocondria ac maen nhw'n rhyddhau'r egni sydd ei angen i symud siwgrau i mewn ac allan.",
        ],
      },
      { type: "callout", tone: "exam", text: "Mae ateb da yn cysylltu'r adeiledd â'r swyddogaeth gyda'r gair 'fel' neu 'oherwydd': \"Mae gan gelloedd cyhyr lawer o fitocondria fel y gallan nhw ryddhau'r egni sydd ei angen ar gyfer cyfangu.\" Dydy enwi'r adeiledd yn unig ddim yn ennill y marc." },
      { type: "callout", tone: "warning", text: "Dydy celloedd arbenigol ddim yn colli eu DNA. Mae'r un genynnau gan bob cell yn y corff. Mae cell nerfol a chell gyhyr yn wahanol oherwydd bod genynnau gwahanol wedi'u troi ymlaen, nid oherwydd bod genynnau wedi'u colli." },
      {
        type: "terms",
        items: [
          { id: "differentiation", term: "Gwahaniaethu", def: "Y broses lle mae cell yn newid i ddod yn arbenigol ar gyfer ei swydd." },
          { id: "specialised-cell", term: "Cell arbenigol", def: "Cell ag adeiledd sy'n ei gweddu i un swyddogaeth benodol." },
          { id: "acrosome", term: "Acrosom", def: "Rhan o ben cell sberm sy'n dal ensymau sy'n treulio haen allanol yr wy." },
          { id: "axon", term: "Acson", def: "Ffibr hir cell nerfol sy'n cario'r ysgogiad trydanol." },
          { id: "synapse", term: "Synaps", def: "Cyffordd lle mae un gell nerfol yn pasio signal i'r nesaf gan ddefnyddio cemegau." },
          { id: "lignin", term: "Lignin", def: "Sylwedd cryf sy'n ffurfio modrwyau mewn celloedd sylem ac yn eu cynnal." },
          { id: "sieve-plate", term: "Plât hidlo", def: "Wal derfynol â thyllau ynddi rhwng celloedd ffloem, sy'n gadael i siwgrau lifo drwodd." },
        ],
      },
    ],
  },
};

export const culturingMicroorganisms: Lesson = {
  id: "bio-culturing",
  subjectId: "biology",
  topicId: "bio-cell-biology",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: "4.1.1.6" }],
  quiz: ["bio-c30", "bio-c31", "bio-c32"],
  cyStatus: "draft",
  title: { en: "Culturing microorganisms", cy: "Meithrin micro-organebau" },
  summary: {
    en: "Growing bacteria safely in the lab, the required practical on antibiotics and antiseptics, and the calculations that go with it.",
    cy: "Tyfu bacteria'n ddiogel yn y labordy, yr arbrawf gofynnol ar wrthfiotigau ac antiseptigau, a'r cyfrifiadau sy'n mynd gydag ef.",
  },
  body: {
    en: [
      { type: "p", text: "Bacteria multiply by binary fission: one cell divides into two, those two divide into four, and so on. With enough nutrients and a warm temperature, a bacterium can divide about once every 20 minutes." },
      { type: "p", text: "Scientists grow, or culture, bacteria to study them and to test things that kill them. Cultures can be grown in a nutrient broth solution, or as colonies on an agar gel plate. Each colony is a visible cluster of bacteria that grew from a single cell." },
      { type: "equation", text: "number of bacteria = starting number × 2ⁿ        (n = number of divisions)" },
      {
        type: "example",
        title: "Growth in two hours",
        steps: [
          "One bacterium divides every 20 minutes.",
          "Two hours is 120 minutes, so n = 120 ÷ 20 = 6 divisions.",
          "Number of bacteria = 1 × 2⁶ = 64.",
        ],
        answer: "64 bacteria",
      },
      { type: "h", text: "Aseptic technique" },
      { type: "p", text: "A culture has to contain only the bacteria you put in. Unwanted microorganisms in the air, on equipment or on your hands would contaminate it, and some could be harmful. These steps keep the culture pure:" },
      {
        type: "list",
        ordered: true,
        items: [
          "Sterilise Petri dishes and culture media before use, to kill any microorganisms already on them.",
          "Pass the inoculating loop through a flame to sterilise it, then let it cool before transferring bacteria.",
          "Tape the lid of the Petri dish on with a few strips, not sealed all the way round, so that microorganisms from the air stay out but oxygen can still get in.",
          "Store the dish upside down so that condensation doesn't drip onto the culture.",
          "Incubate at about 25 °C in school. A higher temperature such as 37 °C would help harmful bacteria that grow at body temperature to multiply.",
        ],
      },
      { type: "h", text: "Required practical: antibiotics and antiseptics" },
      { type: "p", text: "You spread bacteria over an agar plate, then place paper discs soaked in different antibiotics or antiseptics on it. After incubating, a clear area called a zone of inhibition forms around a disc where the chemical has killed the bacteria. The bigger the clear zone, the more effective the chemical. One disc soaked in sterile water acts as a control, so you can tell the clear zones are caused by the chemicals." },
      { type: "equation", text: "area of clear zone = π × r²" },
      {
        type: "example",
        title: "Area of a clear zone",
        steps: [
          "The clear zone around one disc has a diameter of 14 mm.",
          "Radius = 14 ÷ 2 = 7 mm.",
          "Area = π × 7² = 3.14 × 49 = 153.9 mm².",
        ],
        answer: "About 154 mm²",
      },
      { type: "callout", tone: "warning", text: "Use the radius in πr², not the diameter. Halve the diameter first. Forgetting this makes the area four times too large." },
      {
        type: "terms",
        items: [
          { id: "binary-fission", term: "Binary fission", def: "How bacteria reproduce: one cell divides into two identical cells." },
          { id: "agar", term: "Agar", def: "A jelly containing nutrients, set in a Petri dish to grow microorganisms on." },
          { id: "aseptic", term: "Aseptic technique", def: "Working in ways that stop unwanted microorganisms contaminating a culture." },
          { id: "colony", term: "Colony", def: "A visible cluster of bacteria that grew from one original cell." },
          { id: "zone-of-inhibition", term: "Zone of inhibition", def: "The clear area around a disc where bacteria have been killed or stopped from growing." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae bacteria yn lluosi drwy ymholltiad deuaidd: mae un gell yn rhannu'n ddwy, mae'r ddwy hynny'n rhannu'n bedair, ac yn y blaen. Gyda digon o faetholion a thymheredd cynnes, gall bacteriwm rannu tua unwaith bob 20 munud." },
      { type: "p", text: "Mae gwyddonwyr yn tyfu, neu'n meithrin, bacteria i'w hastudio ac i brofi pethau sy'n eu lladd. Gellir meithrin diwylliannau mewn hydoddiant cawl maetholion, neu fel cytrefi ar blât gel agar. Mae pob cytref yn glwstwr gweladwy o facteria a dyfodd o un gell." },
      { type: "equation", text: "nifer y bacteria = nifer cychwynnol × 2ⁿ        (n = nifer yr ymholltiadau)" },
      {
        type: "example",
        title: "Twf mewn dwy awr",
        steps: [
          "Mae un bacteriwm yn rhannu bob 20 munud.",
          "Mae dwy awr yn 120 munud, felly n = 120 ÷ 20 = 6 ymholltiad.",
          "Nifer y bacteria = 1 × 2⁶ = 64.",
        ],
        answer: "64 bacteriwm",
      },
      { type: "h", text: "Techneg aseptig" },
      { type: "p", text: "Mae'n rhaid i feithriniad gynnwys dim ond y bacteria rydych chi wedi'u rhoi i mewn. Byddai micro-organebau diangen yn yr aer, ar offer neu ar eich dwylo yn halogi'r meithriniad, a gallai rhai fod yn niweidiol. Mae'r camau hyn yn cadw'r meithriniad yn bur:" },
      {
        type: "list",
        ordered: true,
        items: [
          "Diheintiwch ddysglau Petri a chyfryngau meithrin cyn eu defnyddio, i ladd unrhyw ficro-organebau sydd arnyn nhw'n barod.",
          "Pasiwch y ddolen frechu drwy fflam i'w diheintio, yna gadewch iddi oeri cyn trosglwyddo bacteria.",
          "Gludiwch gaead y ddysgl Petri â sawl stribed o dâp, heb ei selio'n llwyr o'i gwmpas, fel bod micro-organebau o'r aer yn cael eu cadw allan ond bod ocsigen yn gallu mynd i mewn o hyd.",
          "Storiwch y ddysgl wyneb i waered fel nad yw anwedd yn diferu ar y meithriniad.",
          "Deorwch ar tua 25 °C yn yr ysgol. Byddai tymheredd uwch fel 37 °C yn helpu bacteria niweidiol sy'n tyfu ar dymheredd y corff i luosi.",
        ],
      },
      { type: "h", text: "Arbrawf gofynnol: gwrthfiotigau ac antiseptigau" },
      { type: "p", text: "Rydych chi'n taenu bacteria dros blât agar, yna'n gosod disgiau papur wedi'u socian mewn gwahanol wrthfiotigau neu antiseptigau arno. Ar ôl deori, mae ardal glir o'r enw parth atal yn ffurfio o gwmpas disg lle mae'r cemegyn wedi lladd y bacteria. Po fwyaf yw'r parth clir, y mwyaf effeithiol yw'r cemegyn. Mae un ddisg wedi'i socian mewn dŵr di-haint yn gweithredu fel rheolydd, fel y gallwch ddweud mai'r cemegau sy'n achosi'r parthau clir." },
      { type: "equation", text: "arwynebedd y parth clir = π × r²" },
      {
        type: "example",
        title: "Arwynebedd parth clir",
        steps: [
          "Mae diamedr y parth clir o gwmpas un ddisg yn 14 mm.",
          "Radiws = 14 ÷ 2 = 7 mm.",
          "Arwynebedd = π × 7² = 3.14 × 49 = 153.9 mm².",
        ],
        answer: "Tua 154 mm²",
      },
      { type: "callout", tone: "warning", text: "Defnyddiwch y radiws yn πr², nid y diamedr. Haneruwch y diamedr yn gyntaf. Os anghofiwch chi, bydd yr arwynebedd bedair gwaith yn rhy fawr." },
      {
        type: "terms",
        items: [
          { id: "binary-fission", term: "Ymholltiad deuaidd", def: "Sut mae bacteria'n atgynhyrchu: mae un gell yn rhannu'n ddwy gell unfath." },
          { id: "agar", term: "Agar", def: "Jeli sy'n cynnwys maetholion, wedi'i osod mewn dysgl Petri i dyfu micro-organebau arno." },
          { id: "aseptic", term: "Techneg aseptig", def: "Gweithio mewn ffyrdd sy'n atal micro-organebau diangen rhag halogi meithriniad." },
          { id: "colony", term: "Cytref", def: "Clwstwr gweladwy o facteria a dyfodd o un gell wreiddiol." },
          { id: "zone-of-inhibition", term: "Parth atal", def: "Yr ardal glir o gwmpas disg lle mae bacteria wedi'u lladd neu wedi'u hatal rhag tyfu." },
        ],
      },
    ],
  },
};
