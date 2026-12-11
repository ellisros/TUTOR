import type { Block } from "@/lib/content/types";
import type { L } from "@/lib/i18n/config";

// Plainer versions of the same lessons: shorter sentences, everyday words, same facts.
// Welsh text is a draft awaiting teacher review.

export const simpleCellB: Record<string, L<Block[]>> = {
  "bio-microscopy": {
    en: [
      { type: "p", text: "Most cells are too small to see with your eyes alone. Light microscopes showed scientists that living things are made of cells. Electron microscopes came later and showed far more detail inside the cell." },
      { type: "h", text: "Magnification and resolution" },
      { type: "p", text: "Magnification is how many times bigger the image is than the real thing. Resolution is how well you can tell two close-together points apart. With poor resolution, a bigger image is just a bigger blur." },
      { type: "p", text: "Electron microscopes have much higher magnification and resolution. They let scientists see ribosomes and the inside of mitochondria for the first time." },
      {
        type: "list",
        items: [
          "Light microscope: magnifies up to about ×2000. It can show living cells. It is cheap and easy to move.",
          "Electron microscope: magnifies up to about ×2 000 000. The specimen must be dead and kept in a vacuum. The microscope is big and costly.",
        ],
      },
      { type: "h", text: "Calculating magnification" },
      { type: "equation", text: "magnification = size of image ÷ size of real object" },
      { type: "p", text: "Put both sizes in the same unit before you divide. Magnification has no unit, but you write it with a × sign, such as ×400." },
      {
        type: "example",
        title: "Finding the magnification",
        steps: [
          "A drawing of a cell is 20 mm wide. The real cell is 50 µm wide.",
          "Change 20 mm to micrometres: 20 × 1000 = 20 000 µm.",
          "Divide: 20 000 ÷ 50 = 400.",
        ],
        answer: "×400",
      },
      { type: "p", text: "You can rearrange the equation to find the real size: real size = image size ÷ magnification." },
      {
        type: "example",
        title: "Finding the real size",
        steps: [
          "A mitochondrion is 15 mm long in a picture taken at ×10 000.",
          "Real size = 15 ÷ 10 000 = 0.0015 mm.",
          "Change to micrometres: 0.0015 × 1000 = 1.5 µm.",
        ],
        answer: "1.5 µm, which is 1.5 × 10⁻³ mm in standard form.",
      },
      { type: "callout", tone: "tip", text: "Draw a triangle with I (image) on top and A (actual size) and M (magnification) underneath. Cover the one you want to find and the triangle shows the sum." },
      { type: "callout", tone: "warning", text: "Most mistakes come from mixing units. Change mm to µm (× 1000) before you divide, then check that the answer is a sensible size." },
      {
        type: "terms",
        items: [
          { id: "magnification", term: "Magnification", def: "How many times bigger the image is than the real thing: image size ÷ real size." },
          { id: "resolution", term: "Resolution", def: "How well you can tell two close points apart." },
          { id: "light-microscope", term: "Light microscope", def: "Uses light and lenses. Up to about ×2000. Can show living cells." },
          { id: "electron-microscope", term: "Electron microscope", def: "Uses a beam of electrons. Much more detail. Shows ribosomes and the inside of mitochondria." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae'r rhan fwyaf o gelloedd yn rhy fach i'w gweld â'ch llygaid yn unig. Dangosodd microsgopau golau i wyddonwyr fod pethau byw wedi'u gwneud o gelloedd. Daeth microsgopau electron yn nes ymlaen a dangos llawer mwy o fanylion y tu mewn i'r gell." },
      { type: "h", text: "Chwyddhad a datrysiad" },
      { type: "p", text: "Chwyddhad yw faint o weithiau mae'r ddelwedd yn fwy na'r peth go iawn. Datrysiad yw pa mor dda y gallwch chi wahaniaethu rhwng dau bwynt sy'n agos at ei gilydd. Gyda datrysiad gwael, dim ond aneglurder mwy yw delwedd fwy." },
      { type: "p", text: "Mae gan ficrosgopau electron chwyddhad a datrysiad llawer uwch. Maen nhw'n gadael i wyddonwyr weld ribosomau a thu mewn mitocondria am y tro cyntaf." },
      {
        type: "list",
        items: [
          "Microsgop golau: yn chwyddo hyd at tua ×2000. Gall ddangos celloedd byw. Mae'n rhad ac yn hawdd ei symud.",
          "Microsgop electron: yn chwyddo hyd at tua ×2 000 000. Rhaid i'r sbesimen fod yn farw a'i gadw mewn gwactod. Mae'r microsgop yn fawr ac yn ddrud.",
        ],
      },
      { type: "h", text: "Cyfrifo chwyddhad" },
      { type: "equation", text: "chwyddhad = maint y ddelwedd ÷ maint y gwrthrych go iawn" },
      { type: "p", text: "Rhowch y ddau faint yn yr un uned cyn rhannu. Does gan chwyddhad ddim uned, ond rydych chi'n ei ysgrifennu ag arwydd ×, fel ×400." },
      {
        type: "example",
        title: "Dod o hyd i'r chwyddhad",
        steps: [
          "Mae llun o gell yn 20 mm o led. Mae'r gell go iawn yn 50 µm o led.",
          "Newidiwch 20 mm yn ficrometrau: 20 × 1000 = 20 000 µm.",
          "Rhannwch: 20 000 ÷ 50 = 400.",
        ],
        answer: "×400",
      },
      { type: "p", text: "Gallwch aildrefnu'r hafaliad i ddod o hyd i'r maint go iawn: maint go iawn = maint y ddelwedd ÷ chwyddhad." },
      {
        type: "example",
        title: "Dod o hyd i'r maint go iawn",
        steps: [
          "Mae mitocondrion yn 15 mm o hyd mewn llun a dynnwyd ar ×10 000.",
          "Maint go iawn = 15 ÷ 10 000 = 0.0015 mm.",
          "Newidiwch yn ficrometrau: 0.0015 × 1000 = 1.5 µm.",
        ],
        answer: "1.5 µm, sef 1.5 × 10⁻³ mm ar ffurf safonol.",
      },
      { type: "callout", tone: "tip", text: "Lluniwch driongl gyda I (delwedd) ar y top ac A (maint gwirioneddol) ac M (chwyddhad) oddi tano. Gorchuddiwch yr un rydych chi eisiau dod o hyd iddo a bydd y triongl yn dangos y swm." },
      { type: "callout", tone: "warning", text: "Daw'r rhan fwyaf o gamgymeriadau o gymysgu unedau. Newidiwch mm yn µm (× 1000) cyn rhannu, yna gwiriwch fod yr ateb yn faint synhwyrol." },
      {
        type: "terms",
        items: [
          { id: "magnification", term: "Chwyddhad", def: "Faint o weithiau mae'r ddelwedd yn fwy na'r peth go iawn: maint y ddelwedd ÷ maint go iawn." },
          { id: "resolution", term: "Datrysiad", def: "Pa mor dda y gallwch wahaniaethu rhwng dau bwynt agos." },
          { id: "light-microscope", term: "Microsgop golau", def: "Yn defnyddio golau a lensys. Hyd at tua ×2000. Gall ddangos celloedd byw." },
          { id: "electron-microscope", term: "Microsgop electron", def: "Yn defnyddio pelydryn o electronau. Llawer mwy o fanylion. Yn dangos ribosomau a thu mewn mitocondria." },
        ],
      },
    ],
  },

  "bio-active-transport": {
    en: [
      { type: "p", text: "Active transport moves substances from a weak (dilute) solution to a strong (concentrated) one. That is against the concentration gradient, the opposite of diffusion. So it needs energy from respiration." },
      { type: "p", text: "Carrier proteins in the cell membrane pick up particles on one side and let them go on the other. Cells that do a lot of active transport have lots of mitochondria to supply the energy." },
      { type: "h", text: "Examples" },
      {
        type: "list",
        items: [
          "Root hair cells take in mineral ions from the soil. There are usually more ions inside the cell than in the soil, so diffusion would push them out. Active transport pulls them in instead. Plants need these ions to grow well.",
          "In the small intestine, sugar is taken into the blood by active transport when the gut has less sugar than the blood. The cells then use the sugar for respiration.",
        ],
      },
      { type: "h", text: "The three processes side by side" },
      {
        type: "list",
        items: [
          "Diffusion: particles move down a concentration gradient. No energy needed.",
          "Osmosis: water moves from a dilute solution to a concentrated one through a partially permeable membrane. No energy needed.",
          "Active transport: substances move against a concentration gradient. Energy needed.",
        ],
      },
      { type: "callout", tone: "exam", text: "If a substance moves from a low concentration to a high one, it is active transport. Check the direction of movement first." },
      {
        type: "terms",
        items: [
          { id: "active-transport", term: "Active transport", def: "Moving substances against the concentration gradient, using energy from respiration." },
          { id: "carrier-protein", term: "Carrier protein", def: "A protein in the cell membrane that carries particles across during active transport." },
          { id: "root-hair-cell", term: "Root hair cell", def: "A root cell with a long thin extension. It gives a big surface area for taking in water and ions." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae cludiant actif yn symud sylweddau o hydoddiant gwan (gwanedig) i un cryf (crynodedig). Mae hynny yn erbyn y graddiant crynodiad, i'r gwrthwyneb i dryledu. Felly mae angen egni o resbiradaeth arno." },
      { type: "p", text: "Mae proteinau cludo yn y gellbilen yn codi gronynnau ar un ochr ac yn eu gollwng ar yr ochr arall. Mae gan gelloedd sy'n gwneud llawer o gludiant actif lawer o fitocondria i gyflenwi'r egni." },
      { type: "h", text: "Enghreifftiau" },
      {
        type: "list",
        items: [
          "Mae celloedd gwreiddflewyn yn cymryd ïonau mwynol o'r pridd i mewn. Fel arfer mae mwy o ïonau y tu mewn i'r gell nag yn y pridd, felly byddai tryledu yn eu gwthio allan. Mae cludiant actif yn eu tynnu i mewn yn lle hynny. Mae planhigion angen yr ïonau hyn i dyfu'n dda.",
          "Yn y coluddyn bach, mae siwgr yn cael ei gymryd i'r gwaed drwy gludiant actif pan fydd llai o siwgr yn y perfedd nag yn y gwaed. Yna mae'r celloedd yn defnyddio'r siwgr ar gyfer resbiradaeth.",
        ],
      },
      { type: "h", text: "Y tair proses ochr yn ochr" },
      {
        type: "list",
        items: [
          "Tryledu: gronynnau'n symud i lawr graddiant crynodiad. Does dim angen egni.",
          "Osmosis: dŵr yn symud o hydoddiant gwanedig i un crynodedig drwy bilen led-athraidd. Does dim angen egni.",
          "Cludiant actif: sylweddau'n symud yn erbyn graddiant crynodiad. Mae angen egni.",
        ],
      },
      { type: "callout", tone: "exam", text: "Os bydd sylwedd yn symud o grynodiad isel i un uchel, cludiant actif yw hynny. Gwiriwch gyfeiriad y symudiad yn gyntaf." },
      {
        type: "terms",
        items: [
          { id: "active-transport", term: "Cludiant actif", def: "Symud sylweddau yn erbyn y graddiant crynodiad, gan ddefnyddio egni o resbiradaeth." },
          { id: "carrier-protein", term: "Protein cludo", def: "Protein yn y gellbilen sy'n cario gronynnau ar draws yn ystod cludiant actif." },
          { id: "root-hair-cell", term: "Cell wreiddflewyn", def: "Cell wreiddyn ag estyniad hir, tenau. Mae'n rhoi arwynebedd arwyneb mawr i dderbyn dŵr ac ïonau." },
        ],
      },
    ],
  },

  "bio-specialisation": {
    en: [
      { type: "p", text: "An embryo starts as a ball of identical cells. An adult body has hundreds of kinds of cell, such as nerve cells and blood cells. The process that makes this happen is called differentiation." },
      { type: "p", text: "When a cell differentiates, it gains the parts it needs for one job. A cell that has done this is a specialised cell." },
      { type: "callout", tone: "tip", text: "Most animal cells differentiate early, while the animal is growing. In adults it mostly happens to replace or repair cells. Many plant cells can differentiate all through the plant's life." },
      { type: "h", text: "Specialised cells: the shape fits the job" },
      {
        type: "list",
        items: [
          "Sperm cell: carries the father's genes to the egg. It has a streamlined head and a tail for swimming, lots of mitochondria for energy, and an acrosome in the head. The acrosome holds enzymes that dig through the outside of the egg.",
          "Nerve cell: carries electrical signals. It has a long axon to reach far, and branched ends called dendrites that join to other nerve cells. A synapse is the gap where one nerve cell passes the signal on using chemicals.",
          "Muscle cell: contracts (gets shorter) to make movement. It has protein fibres that shorten, lots of mitochondria for energy, and glycogen stores that supply that energy.",
          "Root hair cell: takes in water and mineral ions from the soil. Its long root hair gives it a big surface area.",
          "Xylem cell: carries water and mineral ions up from the roots. Xylem cells are hollow tubes joined end to end, with rings of lignin for strength. They are dead when mature.",
          "Phloem cell: carries sugar around the plant. It has sieve plates (end walls with holes) so the contents can flow through. Companion cells beside it have lots of mitochondria and give the energy to move sugars in and out.",
        ],
      },
      { type: "callout", tone: "exam", text: "Link each feature to its job using \"so\" or \"because\": \"Muscle cells have lots of mitochondria so they can release the energy for contraction.\" Naming the feature alone doesn't get the mark." },
      { type: "callout", tone: "warning", text: "Specialised cells keep all their DNA. A nerve cell and a muscle cell are different because different genes are switched on, not because genes were lost." },
      {
        type: "terms",
        items: [
          { id: "differentiation", term: "Differentiation", def: "When a cell changes to become specialised for a job." },
          { id: "specialised-cell", term: "Specialised cell", def: "A cell whose parts are suited to one job." },
          { id: "acrosome", term: "Acrosome", def: "Part of the sperm head with enzymes that break through the egg's outer layer." },
          { id: "axon", term: "Axon", def: "The long fibre of a nerve cell that carries the signal." },
          { id: "synapse", term: "Synapse", def: "The gap where a nerve cell passes a signal on using chemicals." },
          { id: "lignin", term: "Lignin", def: "A strong substance that makes rings in xylem cells to support them." },
          { id: "sieve-plate", term: "Sieve plate", def: "An end wall with holes between phloem cells. Sugars flow through it." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Pelen o gelloedd unfath yw embryo ar y dechrau. Mae gan gorff oedolyn gannoedd o fathau o gell, fel celloedd nerfol a chelloedd gwaed. Gwahaniaethu yw enw'r broses sy'n gwneud i hyn ddigwydd." },
      { type: "p", text: "Pan fydd cell yn gwahaniaethu, mae'n cael y rhannau sydd eu hangen arni ar gyfer un swydd. Cell arbenigol yw cell sydd wedi gwneud hyn." },
      { type: "callout", tone: "tip", text: "Mae'r rhan fwyaf o gelloedd anifeiliaid yn gwahaniaethu'n gynnar, tra bod yr anifail yn tyfu. Mewn oedolion mae'n digwydd gan amlaf i ailosod neu atgyweirio celloedd. Gall llawer o gelloedd planhigion wahaniaethu drwy gydol oes y planhigyn." },
      { type: "h", text: "Celloedd arbenigol: mae'r siâp yn gweddu i'r swydd" },
      {
        type: "list",
        items: [
          "Cell sberm: yn cario genynnau'r tad i'r wy. Mae ganddi ben llyfn a chynffon i nofio, llawer o fitocondria ar gyfer egni, ac acrosom yn y pen. Mae'r acrosom yn dal ensymau sy'n cloddio drwy du allan yr wy.",
          "Cell nerfol: yn cario signalau trydanol. Mae ganddi acson hir i gyrraedd yn bell, a phennau canghennog o'r enw dendritau sy'n ymuno â chelloedd nerfol eraill. Synaps yw'r bwlch lle mae un gell nerfol yn pasio'r signal ymlaen gan ddefnyddio cemegau.",
          "Cell gyhyr: yn cyfangu (yn mynd yn fyrrach) i wneud symudiad. Mae ganddi ffibrau protein sy'n byrhau, llawer o fitocondria ar gyfer egni, a storfeydd glycogen sy'n cyflenwi'r egni hwnnw.",
          "Cell wreiddflewyn: yn cymryd dŵr ac ïonau mwynol o'r pridd. Mae ei gwreiddflewyn hir yn rhoi arwynebedd arwyneb mawr iddi.",
          "Cell sylem: yn cario dŵr ac ïonau mwynol i fyny o'r gwreiddiau. Tiwbiau gwag wedi'u cysylltu pen wrth ben yw celloedd sylem, â modrwyau o lignin i roi cryfder. Maen nhw'n farw pan fyddan nhw'n aeddfed.",
          "Cell ffloem: yn cario siwgr o gwmpas y planhigyn. Mae ganddi blatiau hidlo (waliau terfynol â thyllau) fel y gall y cynnwys lifo drwodd. Mae gan gelloedd cydymaith wrth ei hymyl lawer o fitocondria ac maen nhw'n rhoi'r egni i symud siwgrau i mewn ac allan.",
        ],
      },
      { type: "callout", tone: "exam", text: "Cysylltwch bob nodwedd â'i swydd gan ddefnyddio \"fel\" neu \"oherwydd\": \"Mae gan gelloedd cyhyr lawer o fitocondria fel y gallan nhw ryddhau'r egni ar gyfer cyfangu.\" Dydy enwi'r nodwedd yn unig ddim yn cael y marc." },
      { type: "callout", tone: "warning", text: "Mae celloedd arbenigol yn cadw eu DNA i gyd. Mae cell nerfol a chell gyhyr yn wahanol oherwydd bod genynnau gwahanol wedi'u troi ymlaen, nid oherwydd bod genynnau wedi'u colli." },
      {
        type: "terms",
        items: [
          { id: "differentiation", term: "Gwahaniaethu", def: "Pan fydd cell yn newid i ddod yn arbenigol ar gyfer swydd." },
          { id: "specialised-cell", term: "Cell arbenigol", def: "Cell y mae ei rhannau'n gweddu i un swydd." },
          { id: "acrosome", term: "Acrosom", def: "Rhan o ben y sberm ag ensymau sy'n torri drwy haen allanol yr wy." },
          { id: "axon", term: "Acson", def: "Ffibr hir cell nerfol sy'n cario'r signal." },
          { id: "synapse", term: "Synaps", def: "Y bwlch lle mae cell nerfol yn pasio signal ymlaen gan ddefnyddio cemegau." },
          { id: "lignin", term: "Lignin", def: "Sylwedd cryf sy'n gwneud modrwyau mewn celloedd sylem i'w cynnal." },
          { id: "sieve-plate", term: "Plât hidlo", def: "Wal derfynol â thyllau rhwng celloedd ffloem. Mae siwgrau'n llifo drwyddi." },
        ],
      },
    ],
  },

  "bio-culturing": {
    en: [
      { type: "p", text: "Bacteria multiply by binary fission. One cell splits into two, the two split into four, and so on. With enough food and a warm place, a bacterium can split about every 20 minutes." },
      { type: "p", text: "Scientists grow (culture) bacteria to study them and to test things that kill them. They grow them in a liquid broth, or on a jelly called agar in a dish. Each colony on the agar is a visible clump of bacteria that grew from one cell." },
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
      { type: "p", text: "A culture must hold only the bacteria you put in. Germs from the air, equipment or your hands would spoil it, and some could be harmful. These steps keep it pure:" },
      {
        type: "list",
        ordered: true,
        items: [
          "Sterilise the dishes and agar first to kill any germs on them.",
          "Pass the inoculating loop through a flame to sterilise it. Let it cool before you use it.",
          "Tape the lid on with a few strips. Don't seal it all the way round, so air can still get in but germs stay out.",
          "Store the dish upside down so drops of water don't fall onto the culture.",
          "Keep it at about 25 °C in school. At 37 °C, harmful bacteria that live in the body could grow well.",
        ],
      },
      { type: "h", text: "Required practical: antibiotics and antiseptics" },
      { type: "p", text: "Spread bacteria over an agar plate. Put paper discs soaked in different antibiotics or antiseptics on it. After a few days, a clear ring called a zone of inhibition appears around a disc where the chemical killed the bacteria. A bigger clear zone means a stronger chemical. A disc soaked in sterile water is the control. It shows that the clear zones really come from the chemicals." },
      { type: "equation", text: "area of clear zone = π × r²" },
      {
        type: "example",
        title: "Area of a clear zone",
        steps: [
          "The clear zone is 14 mm across (its diameter).",
          "Radius = 14 ÷ 2 = 7 mm.",
          "Area = π × 7² = 3.14 × 49 = 153.9 mm².",
        ],
        answer: "About 154 mm²",
      },
      { type: "callout", tone: "warning", text: "Use the radius in πr², not the diameter. Halve the diameter first. If you forget, your answer is 4 times too big." },
      {
        type: "terms",
        items: [
          { id: "binary-fission", term: "Binary fission", def: "How bacteria reproduce: one cell splits into two." },
          { id: "agar", term: "Agar", def: "A jelly with nutrients in it, used to grow microorganisms in a dish." },
          { id: "aseptic", term: "Aseptic technique", def: "Working in ways that stop unwanted germs getting into a culture." },
          { id: "colony", term: "Colony", def: "A visible clump of bacteria that grew from one cell." },
          { id: "zone-of-inhibition", term: "Zone of inhibition", def: "The clear area around a disc where bacteria were killed or stopped from growing." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae bacteria yn lluosi drwy ymholltiad deuaidd. Mae un gell yn hollti'n ddwy, mae'r ddwy yn hollti'n bedair, ac yn y blaen. Gyda digon o fwyd a lle cynnes, gall bacteriwm hollti tua bob 20 munud." },
      { type: "p", text: "Mae gwyddonwyr yn tyfu (meithrin) bacteria i'w hastudio ac i brofi pethau sy'n eu lladd. Maen nhw'n eu tyfu mewn cawl hylif, neu ar jeli o'r enw agar mewn dysgl. Mae pob cytref ar yr agar yn glwstwr gweladwy o facteria a dyfodd o un gell." },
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
      { type: "p", text: "Mae'n rhaid i feithriniad ddal dim ond y bacteria rydych chi wedi'u rhoi i mewn. Byddai germau o'r aer, o offer neu o'ch dwylo yn ei ddifetha, a gallai rhai fod yn niweidiol. Mae'r camau hyn yn ei gadw'n bur:" },
      {
        type: "list",
        ordered: true,
        items: [
          "Diheintiwch y dysglau a'r agar yn gyntaf i ladd unrhyw germau arnyn nhw.",
          "Pasiwch y ddolen frechu drwy fflam i'w diheintio. Gadewch iddi oeri cyn ei defnyddio.",
          "Gludiwch y caead â sawl stribed o dâp. Peidiwch â'i selio'n llwyr o'i gwmpas, fel y gall aer fynd i mewn o hyd ond bod germau'n cael eu cadw allan.",
          "Storiwch y ddysgl wyneb i waered fel nad yw diferion dŵr yn disgyn ar y meithriniad.",
          "Cadwch hi ar tua 25 °C yn yr ysgol. Ar 37 °C, gallai bacteria niweidiol sy'n byw yn y corff dyfu'n dda.",
        ],
      },
      { type: "h", text: "Arbrawf gofynnol: gwrthfiotigau ac antiseptigau" },
      { type: "p", text: "Taenwch facteria dros blât agar. Rhowch ddisgiau papur wedi'u socian mewn gwahanol wrthfiotigau neu antiseptigau arno. Ar ôl ychydig ddyddiau, mae cylch clir o'r enw parth atal yn ymddangos o gwmpas disg lle lladdodd y cemegyn y bacteria. Mae parth clir mwy yn golygu cemegyn cryfach. Y rheolydd yw disg wedi'i socian mewn dŵr di-haint. Mae'n dangos bod y parthau clir yn dod o'r cemegau mewn gwirionedd." },
      { type: "equation", text: "arwynebedd y parth clir = π × r²" },
      {
        type: "example",
        title: "Arwynebedd parth clir",
        steps: [
          "Mae'r parth clir yn 14 mm ar ei draws (ei ddiamedr).",
          "Radiws = 14 ÷ 2 = 7 mm.",
          "Arwynebedd = π × 7² = 3.14 × 49 = 153.9 mm².",
        ],
        answer: "Tua 154 mm²",
      },
      { type: "callout", tone: "warning", text: "Defnyddiwch y radiws yn πr², nid y diamedr. Haneruwch y diamedr yn gyntaf. Os anghofiwch chi, bydd eich ateb 4 gwaith yn rhy fawr." },
      {
        type: "terms",
        items: [
          { id: "binary-fission", term: "Ymholltiad deuaidd", def: "Sut mae bacteria'n atgynhyrchu: mae un gell yn hollti'n ddwy." },
          { id: "agar", term: "Agar", def: "Jeli â maetholion ynddo, a ddefnyddir i dyfu micro-organebau mewn dysgl." },
          { id: "aseptic", term: "Techneg aseptig", def: "Gweithio mewn ffyrdd sy'n atal germau diangen rhag mynd i mewn i feithriniad." },
          { id: "colony", term: "Cytref", def: "Clwstwr gweladwy o facteria a dyfodd o un gell." },
          { id: "zone-of-inhibition", term: "Parth atal", def: "Yr ardal glir o gwmpas disg lle cafodd bacteria eu lladd neu eu hatal rhag tyfu." },
        ],
      },
    ],
  },

  "bio-mitosis": {
    en: [
      { type: "h", text: "Chromosomes and genes" },
      { type: "p", text: "The nucleus holds the cell's DNA in pieces called chromosomes. A chromosome is a long molecule of DNA. It carries many genes. A gene is a short section of DNA with the instructions for one protein." },
      { type: "p", text: "In body cells, chromosomes come in pairs. A human body cell has 23 pairs, which is 46 chromosomes." },
      { type: "h", text: "The cell cycle" },
      { type: "p", text: "Cells divide in stages called the cell cycle. In one cycle the DNA is copied and then shared out between two new cells." },
      {
        type: "list",
        ordered: true,
        items: [
          "Growth: the cell grows and makes more of its parts, such as ribosomes and mitochondria. Its DNA is copied, so there are two copies of each chromosome.",
          "Mitosis: one set of chromosomes is pulled to each end of the cell, and the nucleus divides.",
          "The cytoplasm and cell membrane divide. Now there are two daughter cells.",
        ],
      },
      { type: "p", text: "The two daughter cells are genetically identical to the parent cell and to each other. A human cell with 46 chromosomes makes two cells with 46 each." },
      { type: "h", text: "Why mitosis matters" },
      { type: "p", text: "Living things use mitosis to grow from one fertilised egg, and to repair damage and replace old cells. Some organisms use it to reproduce without a partner. The offspring are genetically identical to the parent." },
      {
        type: "example",
        title: "Counting cells after several divisions",
        steps: [
          "One cell divides by mitosis. Each new cell divides again, and so on.",
          "After 4 rounds the number of cells is 2⁴.",
          "2⁴ = 2 × 2 × 2 × 2 = 16.",
        ],
        answer: "16 cells",
      },
      { type: "callout", tone: "warning", text: "DNA must be copied before mitosis starts. If it wasn't, each new cell would only get half the DNA it needs." },
      { type: "callout", tone: "exam", text: "Learn the order of the stages and use the words \"genetically identical\". \"The same\" is less exact and may not earn the mark." },
      {
        type: "terms",
        items: [
          { id: "chromosome", term: "Chromosome", def: "A long molecule of DNA in the nucleus. It carries many genes." },
          { id: "gene", term: "Gene", def: "A short section of DNA with the instructions for one protein." },
          { id: "cell-cycle", term: "Cell cycle", def: "The stages a cell goes through as it grows, copies its DNA and divides." },
          { id: "mitosis", term: "Mitosis", def: "Cell division that makes two genetically identical cells." },
          { id: "daughter-cell", term: "Daughter cell", def: "One of the new cells made when a parent cell divides." },
        ],
      },
    ],
    cy: [
      { type: "h", text: "Cromosomau a genynnau" },
      { type: "p", text: "Mae'r cnewyllyn yn dal DNA'r gell mewn darnau o'r enw cromosomau. Moleciwl hir o DNA yw cromosom. Mae'n cario llawer o enynnau. Rhan fer o DNA â'r cyfarwyddiadau ar gyfer un protein yw genyn." },
      { type: "p", text: "Mewn celloedd corff, mae cromosomau'n dod mewn parau. Mae gan gell gorff ddynol 23 pâr, sef 46 cromosom." },
      { type: "h", text: "Cylchred y gell" },
      { type: "p", text: "Mae celloedd yn rhannu mewn camau o'r enw cylchred y gell. Mewn un gylchred mae'r DNA yn cael ei gopïo ac yna'n cael ei rannu rhwng dwy gell newydd." },
      {
        type: "list",
        ordered: true,
        items: [
          "Tyfu: mae'r gell yn tyfu ac yn gwneud mwy o'i rhannau, fel ribosomau a mitocondria. Caiff ei DNA ei gopïo, felly mae dau gopi o bob cromosom.",
          "Mitosis: mae un set o gromosomau'n cael ei thynnu i bob pen i'r gell, ac mae'r cnewyllyn yn rhannu.",
          "Mae'r cytoplasm a'r gellbilen yn rhannu. Nawr mae dwy gell ferch.",
        ],
      },
      { type: "p", text: "Mae'r ddwy gell ferch yn enetig unfath â'r gell riant ac â'i gilydd. Mae cell ddynol â 46 cromosom yn gwneud dwy gell â 46 yr un." },
      { type: "h", text: "Pam mae mitosis yn bwysig" },
      { type: "p", text: "Mae pethau byw yn defnyddio mitosis i dyfu o un wy wedi'i ffrwythloni, ac i atgyweirio difrod ac ailosod hen gelloedd. Mae rhai organebau'n ei ddefnyddio i atgenhedlu heb bartner. Mae'r epil yn enetig unfath â'r rhiant." },
      {
        type: "example",
        title: "Cyfrif celloedd ar ôl sawl rhaniad",
        steps: [
          "Mae un gell yn rhannu drwy fitosis. Mae pob cell newydd yn rhannu eto, ac yn y blaen.",
          "Ar ôl 4 rownd, nifer y celloedd yw 2⁴.",
          "2⁴ = 2 × 2 × 2 × 2 = 16.",
        ],
        answer: "16 cell",
      },
      { type: "callout", tone: "warning", text: "Rhaid copïo DNA cyn i fitosis ddechrau. Heb hynny, dim ond hanner y DNA sydd ei angen y byddai pob cell newydd yn ei gael." },
      { type: "callout", tone: "exam", text: "Dysgwch drefn y camau a defnyddiwch y geiriau \"yn enetig unfath\". Mae \"yr un peth\" yn llai manwl gywir ac efallai na fydd yn ennill y marc." },
      {
        type: "terms",
        items: [
          { id: "chromosome", term: "Cromosom", def: "Moleciwl hir o DNA yn y cnewyllyn. Mae'n cario llawer o enynnau." },
          { id: "gene", term: "Genyn", def: "Rhan fer o DNA â'r cyfarwyddiadau ar gyfer un protein." },
          { id: "cell-cycle", term: "Cylchred y gell", def: "Y camau mae cell yn mynd drwyddyn nhw wrth iddi dyfu, copïo ei DNA a rhannu." },
          { id: "mitosis", term: "Mitosis", def: "Rhaniad celloedd sy'n gwneud dwy gell sy'n enetig unfath." },
          { id: "daughter-cell", term: "Cell ferch", def: "Un o'r celloedd newydd a wneir pan fydd cell riant yn rhannu." },
        ],
      },
    ],
  },

  "bio-stem-cells": {
    en: [
      { type: "p", text: "A stem cell has not yet become a specialised cell. It can divide to make more of itself, and it can also turn into other types of cell." },
      { type: "h", text: "Where stem cells are found" },
      {
        type: "list",
        items: [
          "Embryonic stem cells: from very early human embryos. They can turn into almost any type of cell.",
          "Adult stem cells: found in places such as bone marrow. They can make several types of cell, including blood cells, but fewer than embryonic ones.",
          "Meristems: growing regions at the tips of plant roots and shoots. Their cells can turn into any plant cell, all through the plant's life.",
        ],
      },
      { type: "h", text: "Uses in medicine" },
      { type: "p", text: "Embryonic stem cells can be grown in a lab and encouraged to become specialised cells. These could replace damaged cells in people with diabetes or paralysis from a spinal injury. Bone marrow transplants already use adult stem cells, for example to treat blood cancers." },
      { type: "p", text: "In therapeutic cloning, an embryo is made with the same genes as the patient. Stem cells from it are not rejected by the patient's immune system, because the body sees them as its own." },
      { type: "h", text: "Risks and objections" },
      {
        type: "list",
        items: [
          "Stem cells grown in a lab might carry a virus. It could pass to the patient and make them ill.",
          "Some people object to using embryos, because getting the stem cells destroys the embryo. Some see an embryo as a possible human life. Some have religious reasons.",
          "Other people say the embryos would be thrown away anyway, and that curing serious disease matters more.",
        ],
      },
      { type: "h", text: "Stem cells in plants" },
      { type: "p", text: "Meristem tissue can be used to make clones of a plant quickly and cheaply. This protects rare plants from dying out. It also gives lots of identical crop plants that have a useful feature, such as resistance to disease." },
      { type: "callout", tone: "exam", text: "\"Evaluate\" and \"discuss\" questions want both sides. Give at least one benefit and one concern. Leave your own opinion out unless the question asks for it." },
      {
        type: "terms",
        items: [
          { id: "stem-cell", term: "Stem cell", def: "A cell that can divide to make more of itself and can turn into other types of cell." },
          { id: "embryonic", term: "Embryonic stem cell", def: "A stem cell from an early embryo. It can become almost any type of cell." },
          { id: "adult", term: "Adult stem cell", def: "A stem cell in an adult's body, such as in bone marrow. It can make several types of cell." },
          { id: "meristem", term: "Meristem", def: "Plant tissue at the tips of roots and shoots made of stem cells." },
          { id: "therapeutic-cloning", term: "Therapeutic cloning", def: "Making an embryo with the patient's own genes so stem cells from it won't be rejected." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Dydy bôn-gell ddim wedi dod yn gell arbenigol eto. Gall rannu i wneud mwy ohoni ei hun, a gall hefyd droi'n fathau eraill o gell." },
      { type: "h", text: "Ble mae bôn-gelloedd i'w cael" },
      {
        type: "list",
        items: [
          "Bôn-gelloedd embryonig: o embryonau dynol cynnar iawn. Gallan nhw droi'n bron unrhyw fath o gell.",
          "Bôn-gelloedd oedolyn: i'w cael mewn mannau fel mêr esgyrn. Gallan nhw wneud sawl math o gell, gan gynnwys celloedd gwaed, ond llai na rhai embryonig.",
          "Meristemau: rhannau tyfu ym mhennau gwreiddiau ac egin planhigion. Gall eu celloedd droi'n unrhyw gell planhigyn, drwy gydol oes y planhigyn.",
        ],
      },
      { type: "h", text: "Defnyddiau mewn meddygaeth" },
      { type: "p", text: "Gellir tyfu bôn-gelloedd embryonig mewn labordy a'u hannog i ddod yn gelloedd arbenigol. Gallai'r rhain ddisodli celloedd sydd wedi'u difrodi mewn pobl â diabetes neu barlys o anaf i'r asgwrn cefn. Mae trawsblaniadau mêr esgyrn eisoes yn defnyddio bôn-gelloedd oedolyn, er enghraifft i drin canserau'r gwaed." },
      { type: "p", text: "Wrth glonio therapiwtig, mae embryo'n cael ei wneud â'r un genynnau â'r claf. Dydy system imiwnedd y claf ddim yn gwrthod bôn-gelloedd ohono, oherwydd bod y corff yn eu gweld fel ei rai ei hun." },
      { type: "h", text: "Risgiau a gwrthwynebiadau" },
      {
        type: "list",
        items: [
          "Gallai bôn-gelloedd a dyfir mewn labordy gario firws. Gallai basio i'r claf a'i wneud yn sâl.",
          "Mae rhai pobl yn gwrthwynebu defnyddio embryonau, oherwydd bod cael y bôn-gelloedd yn dinistrio'r embryo. Mae rhai'n gweld embryo fel bywyd dynol posibl. Mae gan rai resymau crefyddol.",
          "Mae pobl eraill yn dweud y byddai'r embryonau'n cael eu taflu beth bynnag, a bod gwella clefyd difrifol yn bwysicach.",
        ],
      },
      { type: "h", text: "Bôn-gelloedd mewn planhigion" },
      { type: "p", text: "Gellir defnyddio meinwe meristem i wneud clonau o blanhigyn yn gyflym ac yn rhad. Mae hyn yn diogelu planhigion prin rhag diflannu. Mae hefyd yn rhoi llawer o gnydau unfath sydd â nodwedd ddefnyddiol, fel ymwrthedd i glefydau." },
      { type: "callout", tone: "exam", text: "Mae cwestiynau \"gwerthuswch\" a \"trafodwch\" eisiau'r ddwy ochr. Rhowch o leiaf un budd ac un pryder. Cadwch eich barn eich hun allan oni bai bod y cwestiwn yn gofyn amdani." },
      {
        type: "terms",
        items: [
          { id: "stem-cell", term: "Bôn-gell", def: "Cell sy'n gallu rhannu i wneud mwy ohoni ei hun ac sy'n gallu troi'n fathau eraill o gell." },
          { id: "embryonic", term: "Bôn-gell embryonig", def: "Bôn-gell o embryo cynnar. Gall ddod yn bron unrhyw fath o gell." },
          { id: "adult", term: "Bôn-gell oedolyn", def: "Bôn-gell yng nghorff oedolyn, fel mewn mêr esgyrn. Gall wneud sawl math o gell." },
          { id: "meristem", term: "Meristem", def: "Meinwe planhigyn ym mhennau gwreiddiau ac egin wedi'i gwneud o fôn-gelloedd." },
          { id: "therapeutic-cloning", term: "Clonio therapiwtig", def: "Gwneud embryo â genynnau'r claf ei hun fel na fydd bôn-gelloedd ohono yn cael eu gwrthod." },
        ],
      },
    ],
  },
};
