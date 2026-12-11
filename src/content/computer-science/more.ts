import type { Lesson, Question, Topic } from "@/lib/content/types";
import { opts, t } from "../helpers";

// More AQA GCSE Computer Science (8525). Practice questions are written for TUTOR, not taken
// from official papers. Welsh text is a draft awaiting teacher review.

const AQA = "aqa-gcse-computer-science";
const base = { subjectId: "computer-science", cyStatus: "draft" as const };

const thinking: Lesson = {
  ...base,
  id: "cs-computational-thinking",
  topicId: "cs-algorithms",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "3.1" }],
  quiz: ["cs-13", "cs-14", "cs-15"],
  title: { en: "Computational thinking and trace tables", cy: "Meddwl cyfrifiadurol a thablau olrhain" },
  summary: {
    en: "Abstraction, decomposition and algorithmic thinking, plus flowcharts, pseudocode and tracing an algorithm.",
    cy: "Tynnu haniaeth, dadelfennu a meddwl algorithmig, ynghyd â siartiau llif, ffug-god ac olrhain algorithm.",
  },
  body: {
    en: [
      { type: "p", text: "Computational thinking is a set of methods for solving problems in a way that a computer can follow." },
      { type: "list", items: ["Abstraction: removing unnecessary detail so you focus on what matters. A tube map leaves out the real distances between stations.", "Decomposition: breaking a big problem into smaller parts that are easier to solve.", "Algorithmic thinking: working out the exact steps to solve each part, in the right order."] },
      { type: "h", text: "Showing an algorithm" },
      { type: "p", text: "An algorithm can be written as a flowchart or as pseudocode. In a flowchart, an oval is the start or end, a parallelogram is an input or output, a rectangle is a process, and a diamond is a decision with two exits, usually Yes and No." },
      { type: "p", text: "Pseudocode looks like a program but is not tied to one language. It has to be clear enough that someone could turn it into real code." },
      { type: "h", text: "Trace tables" },
      { type: "p", text: "A trace table records the value of each variable as an algorithm runs, one step at a time. It helps you find errors and see what an algorithm does." },
      { type: "example", title: "total ← 0, then FOR i ← 1 TO 4: total ← total + i. What is the output?", steps: ["i = 1: total = 0 + 1 = 1.", "i = 2: total = 1 + 2 = 3.", "i = 3: total = 3 + 3 = 6.", "i = 4: total = 6 + 4 = 10."], answer: "10" },
      { type: "callout", tone: "tip", text: "Write one column for each variable, and one row each time a value changes. Do not do the steps in your head." },
      {
        type: "terms",
        items: [
          { id: "abstraction", term: "Abstraction", def: "Removing unnecessary detail to focus on what is important." },
          { id: "decomposition", term: "Decomposition", def: "Breaking a problem down into smaller, manageable parts." },
          { id: "pseudocode", term: "Pseudocode", def: "A way of writing an algorithm that looks like code but isn't tied to a language." },
          { id: "trace-table", term: "Trace table", def: "A table that records variable values as an algorithm runs." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Set o ddulliau yw meddwl cyfrifiadurol i ddatrys problemau mewn ffordd y gall cyfrifiadur ei dilyn." },
      { type: "list", items: ["Tynnu haniaeth: cael gwared ar fanylion diangen fel eich bod yn canolbwyntio ar yr hyn sy'n bwysig. Mae map tiwb yn gadael allan y pellteroedd go iawn rhwng gorsafoedd.", "Dadelfennu: torri problem fawr yn rhannau llai sy'n haws eu datrys.", "Meddwl algorithmig: gweithio allan y camau union i ddatrys pob rhan, yn y drefn gywir."] },
      { type: "h", text: "Dangos algorithm" },
      { type: "p", text: "Gellir ysgrifennu algorithm fel siart llif neu fel ffug-god. Mewn siart llif, hirgrwn yw'r dechrau neu'r diwedd, paralelogram yw mewnbwn neu allbwn, petryal yw proses, a diemwnt yw penderfyniad â dau allanfa, Ie a Na fel arfer." },
      { type: "p", text: "Mae ffug-god yn edrych fel rhaglen ond nid yw wedi'i rwymo wrth un iaith. Rhaid iddo fod yn ddigon clir i rywun allu ei droi'n god go iawn." },
      { type: "h", text: "Tablau olrhain" },
      { type: "p", text: "Mae tabl olrhain yn cofnodi gwerth pob newidyn wrth i algorithm redeg, un cam ar y tro. Mae'n helpu i ddod o hyd i wallau a gweld beth mae algorithm yn ei wneud." },
      { type: "example", title: "total ← 0, yna FOR i ← 1 TO 4: total ← total + i. Beth yw'r allbwn?", steps: ["i = 1: total = 0 + 1 = 1.", "i = 2: total = 1 + 2 = 3.", "i = 3: total = 3 + 3 = 6.", "i = 4: total = 6 + 4 = 10."], answer: "10" },
      { type: "callout", tone: "tip", text: "Ysgrifennwch un golofn ar gyfer pob newidyn, ac un rhes bob tro y mae gwerth yn newid. Peidiwch â gwneud y camau yn eich pen." },
      {
        type: "terms",
        items: [
          { id: "abstraction", term: "Tynnu haniaeth", def: "Cael gwared ar fanylion diangen i ganolbwyntio ar yr hyn sy'n bwysig." },
          { id: "decomposition", term: "Dadelfennu", def: "Torri problem i lawr yn rhannau llai, hylaw." },
          { id: "pseudocode", term: "Ffug-god", def: "Ffordd o ysgrifennu algorithm sy'n edrych fel cod ond heb ei rwymo wrth iaith." },
          { id: "trace-table", term: "Tabl olrhain", def: "Tabl sy'n cofnodi gwerthoedd newidynnau wrth i algorithm redeg." },
        ],
      },
    ],
  },
};

const programming: Lesson = {
  ...base,
  id: "cs-programming",
  topicId: "cs-programming",
  minutes: 14,
  specRefs: [{ qualificationId: AQA, ref: "3.2" }],
  quiz: ["cs-16", "cs-17", "cs-18"],
  title: { en: "Programming fundamentals", cy: "Hanfodion rhaglennu" },
  summary: {
    en: "Variables, data types, selection, iteration, arrays and the arithmetic operators DIV and MOD.",
    cy: "Newidynnau, mathau o ddata, dewis, ailadrodd, araeau a'r gweithredyddion rhifyddol DIV a MOD.",
  },
  body: {
    en: [
      { type: "h", text: "Variables and constants" },
      { type: "p", text: "A variable is a named place in memory that stores a value, and the value can change while the program runs. A constant also has a name, but its value is fixed and cannot change." },
      { type: "h", text: "Data types" },
      { type: "list", items: ["Integer: a whole number, such as 42.", "Real (or float): a number with a decimal part, such as 3.14.", "Boolean: True or False.", "Character: a single letter, digit or symbol.", "String: a sequence of characters, such as a name."] },
      { type: "h", text: "The three building blocks" },
      { type: "list", items: ["Sequence: instructions run one after another, in order.", "Selection: the program chooses a path based on a condition, using IF, ELSE IF and ELSE.", "Iteration: the program repeats instructions, using a FOR loop (a set number of times) or a WHILE loop (until a condition is no longer true)."] },
      { type: "example", title: "A selection", steps: ["IF score >= 50 THEN", "    OUTPUT 'Pass'", "ELSE", "    OUTPUT 'Fail'", "ENDIF"], answer: "Outputs Pass when score is 50 or more, otherwise Fail" },
      { type: "h", text: "Arrays" },
      { type: "p", text: "An array stores a fixed number of items of the same data type under one name. You find each item by its index, and in many languages the first index is 0." },
      { type: "h", text: "Arithmetic operators" },
      { type: "list", items: ["+, −, *, / for add, subtract, multiply and divide.", "DIV gives the whole-number part of a division: 17 DIV 5 = 3.", "MOD gives the remainder: 17 MOD 5 = 2.", "MOD is useful for checking even or odd. n MOD 2 is 0 for an even number."] },
      { type: "callout", tone: "warning", text: "A common mistake is using = to test whether two values are equal when a language expects ==. In AQA pseudocode, = is used for comparisons and ← for assignment." },
      {
        type: "terms",
        items: [
          { id: "variable", term: "Variable", def: "A named memory location whose value can change." },
          { id: "iteration", term: "Iteration", def: "Repeating a set of instructions." },
          { id: "array", term: "Array", def: "A data structure that stores several items of the same type under one name." },
          { id: "mod", term: "MOD", def: "An operator that gives the remainder of a division." },
        ],
      },
    ],
    cy: [
      { type: "h", text: "Newidynnau a chysonion" },
      { type: "p", text: "Lle a enwir yn y cof sy'n storio gwerth yw newidyn, a gall y gwerth newid tra bydd y rhaglen yn rhedeg. Mae gan gysonyn enw hefyd, ond mae ei werth wedi'i bennu ac ni all newid." },
      { type: "h", text: "Mathau o ddata" },
      { type: "list", items: ["Cyfanrif: rhif cyfan, fel 42.", "Real (neu arnawf): rhif â rhan ddegol, fel 3.14.", "Boole: True neu False.", "Nod: un llythyren, digid neu symbol.", "Llinyn: dilyniant o nodau, fel enw."] },
      { type: "h", text: "Y tri bloc adeiladu" },
      { type: "list", items: ["Dilyniant: mae cyfarwyddiadau'n rhedeg un ar ôl y llall, mewn trefn.", "Dewis: mae'r rhaglen yn dewis llwybr yn seiliedig ar amod, gan ddefnyddio IF, ELSE IF ac ELSE.", "Ailadrodd: mae'r rhaglen yn ailadrodd cyfarwyddiadau, gan ddefnyddio dolen FOR (nifer penodol o weithiau) neu ddolen WHILE (nes nad yw amod yn wir mwyach)."] },
      { type: "example", title: "Dewis", steps: ["IF score >= 50 THEN", "    OUTPUT 'Pass'", "ELSE", "    OUTPUT 'Fail'", "ENDIF"], answer: "Yn allbynnu Pass pan fydd score yn 50 neu fwy, fel arall Fail" },
      { type: "h", text: "Araeau" },
      { type: "p", text: "Mae arae yn storio nifer penodol o eitemau o'r un math o ddata o dan un enw. Rydych chi'n dod o hyd i bob eitem drwy ei mynegai, ac mewn llawer o ieithoedd 0 yw'r mynegai cyntaf." },
      { type: "h", text: "Gweithredyddion rhifyddol" },
      { type: "list", items: ["+, −, *, / ar gyfer adio, tynnu, lluosi a rhannu.", "Mae DIV yn rhoi rhan gyfan rhaniad: 17 DIV 5 = 3.", "Mae MOD yn rhoi'r gweddill: 17 MOD 5 = 2.", "Mae MOD yn ddefnyddiol i wirio eilrif neu odrif. Mae n MOD 2 yn 0 ar gyfer eilrif."] },
      { type: "callout", tone: "warning", text: "Camgymeriad cyffredin yw defnyddio = i brofi a yw dau werth yn hafal pan fydd iaith yn disgwyl ==. Mewn ffug-god AQA, defnyddir = ar gyfer cymariaethau a ← ar gyfer aseinio." },
      {
        type: "terms",
        items: [
          { id: "variable", term: "Newidyn", def: "Lleoliad cof a enwir y gall ei werth newid." },
          { id: "iteration", term: "Ailadrodd", def: "Ailadrodd set o gyfarwyddiadau." },
          { id: "array", term: "Arae", def: "Strwythur data sy'n storio sawl eitem o'r un math o dan un enw." },
          { id: "mod", term: "MOD", def: "Gweithredydd sy'n rhoi gweddill rhaniad." },
        ],
      },
    ],
  },
};

const cpu: Lesson = {
  ...base,
  id: "cs-cpu",
  topicId: "cs-systems",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "3.4" }],
  quiz: ["cs-19", "cs-20", "cs-21"],
  title: { en: "The CPU and the fetch-decode-execute cycle", cy: "Y CPU a'r cylch nôl-datgodio-gweithredu" },
  summary: {
    en: "What the parts of a CPU do, how instructions are processed, and what affects performance.",
    cy: "Beth mae rhannau CPU yn ei wneud, sut caiff cyfarwyddiadau eu prosesu, a beth sy'n effeithio ar berfformiad.",
  },
  body: {
    en: [
      { type: "p", text: "The central processing unit (CPU) carries out the instructions of a program. Instructions and data are stored in main memory, and the CPU fetches them one at a time. This is the von Neumann architecture, where programs and data share the same memory." },
      { type: "h", text: "Parts of the CPU" },
      { type: "list", items: ["Arithmetic logic unit (ALU): does calculations and logical comparisons.", "Control unit (CU): directs the other parts and decodes instructions.", "Registers: tiny, very fast storage inside the CPU, such as the program counter (address of the next instruction).", "Cache: small, fast memory close to the CPU that holds data it uses often."] },
      { type: "h", text: "Fetch-decode-execute" },
      { type: "list", ordered: true, items: ["Fetch: the instruction at the address in the program counter is copied from memory into the CPU.", "Decode: the control unit works out what the instruction means.", "Execute: the instruction is carried out, such as the ALU adding two numbers."] },
      { type: "p", text: "The cycle repeats billions of times per second." },
      { type: "h", text: "What affects performance" },
      { type: "list", items: ["Clock speed: the number of cycles per second, in hertz. A higher clock speed means more instructions each second.", "Number of cores: each core can process instructions at the same time, but the program has to be written to use them.", "Cache size: a bigger cache means the CPU waits less for data from slower main memory."] },
      { type: "callout", tone: "exam", text: "Do not say a faster clock speed makes the computer 'work harder'. Say it can carry out more fetch-decode-execute cycles each second." },
      {
        type: "terms",
        items: [
          { id: "alu", term: "ALU", def: "The part of the CPU that does arithmetic and logic." },
          { id: "register", term: "Register", def: "A very small, very fast memory location inside the CPU." },
          { id: "cache", term: "Cache", def: "Fast memory close to the CPU that stores frequently used data." },
          { id: "clock-speed", term: "Clock speed", def: "The number of cycles the CPU carries out each second." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae'r uned brosesu ganolog (CPU) yn cyflawni cyfarwyddiadau rhaglen. Caiff cyfarwyddiadau a data eu storio yn y prif gof, ac mae'r CPU yn eu nôl un ar y tro. Dyma bensaernïaeth von Neumann, lle mae rhaglenni a data yn rhannu'r un cof." },
      { type: "h", text: "Rhannau'r CPU" },
      { type: "list", items: ["Uned rhesymeg rifyddol (ALU): yn gwneud cyfrifiadau a chymariaethau rhesymegol.", "Uned reoli (CU): yn cyfeirio'r rhannau eraill ac yn datgodio cyfarwyddiadau.", "Cofrestri: storfa fach iawn, gyflym iawn y tu mewn i'r CPU, fel y cownter rhaglen (cyfeiriad y cyfarwyddyd nesaf).", "Storfa dymor byr (cache): cof bach, cyflym ger y CPU sy'n dal data mae'n ei ddefnyddio'n aml."] },
      { type: "h", text: "Nôl-datgodio-gweithredu" },
      { type: "list", ordered: true, items: ["Nôl: caiff y cyfarwyddyd yn y cyfeiriad yn y cownter rhaglen ei gopïo o'r cof i'r CPU.", "Datgodio: mae'r uned reoli yn gweithio allan beth mae'r cyfarwyddyd yn ei olygu.", "Gweithredu: caiff y cyfarwyddyd ei gyflawni, fel yr ALU yn adio dau rif."] },
      { type: "p", text: "Mae'r cylch yn ailadrodd biliynau o weithiau yr eiliad." },
      { type: "h", text: "Beth sy'n effeithio ar berfformiad" },
      { type: "list", items: ["Cyflymder cloc: nifer y cylchoedd yr eiliad, mewn hertz. Mae cyflymder cloc uwch yn golygu mwy o gyfarwyddiadau bob eiliad.", "Nifer y creiddiau: gall pob craidd brosesu cyfarwyddiadau ar yr un pryd, ond rhaid ysgrifennu'r rhaglen i'w defnyddio.", "Maint y storfa dymor byr: mae storfa fwy yn golygu bod y CPU yn aros llai am ddata o'r prif gof arafach."] },
      { type: "callout", tone: "exam", text: "Peidiwch â dweud bod cyflymder cloc cyflymach yn gwneud i'r cyfrifiadur 'weithio'n galetach'. Dywedwch y gall gyflawni mwy o gylchoedd nôl-datgodio-gweithredu bob eiliad." },
      {
        type: "terms",
        items: [
          { id: "alu", term: "ALU", def: "Y rhan o'r CPU sy'n gwneud rhifyddeg a rhesymeg." },
          { id: "register", term: "Cofrestr", def: "Lleoliad cof bach iawn, cyflym iawn y tu mewn i'r CPU." },
          { id: "cache", term: "Storfa dymor byr (cache)", def: "Cof cyflym ger y CPU sy'n storio data a ddefnyddir yn aml." },
          { id: "clock-speed", term: "Cyflymder cloc", def: "Nifer y cylchoedd mae'r CPU yn eu cyflawni bob eiliad." },
        ],
      },
    ],
  },
};

const memory: Lesson = {
  ...base,
  id: "cs-memory-storage",
  topicId: "cs-systems",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "3.4" }],
  quiz: ["cs-22", "cs-23", "cs-24"],
  title: { en: "Memory and storage", cy: "Cof a storio" },
  summary: {
    en: "RAM and ROM, secondary storage types, storage units and cloud storage.",
    cy: "RAM a ROM, mathau o storfa eilaidd, unedau storio a storio cwmwl.",
  },
  body: {
    en: [
      { type: "h", text: "Main memory" },
      { type: "list", items: ["RAM (random access memory) stores the programs and data currently in use. It is volatile, so its contents are lost when the power is off. It can be read and written to.", "ROM (read-only memory) is non-volatile, so it keeps its contents without power. It holds the start-up instructions (the bootloader) and is not normally changed."] },
      { type: "p", text: "When RAM is full, the computer can use part of secondary storage as virtual memory, which is much slower, so performance drops." },
      { type: "h", text: "Secondary storage" },
      { type: "p", text: "Secondary storage keeps data permanently, even when the power is off. It is needed because RAM is volatile." },
      { type: "list", items: ["Magnetic (hard disk drive): large capacity and low cost per gigabyte, but has moving parts, so it is slower, noisier and easier to damage.", "Solid state (SSD, flash): no moving parts, so it is fast, quiet and durable, but it costs more per gigabyte.", "Optical (CD, DVD, Blu-ray): cheap and portable, but low capacity and easily scratched."] },
      { type: "h", text: "Units of storage" },
      { type: "p", text: "A bit is a single 0 or 1. A nibble is 4 bits, and a byte is 8 bits. In this course, 1 kilobyte (KB) = 1000 bytes, 1 megabyte (MB) = 1000 KB, 1 gigabyte (GB) = 1000 MB, and 1 terabyte (TB) = 1000 GB." },
      { type: "example", title: "Convert 2 GB to MB", steps: ["1 GB = 1000 MB.", "2 × 1000 = 2000."], answer: "2000 MB" },
      { type: "h", text: "Cloud storage" },
      { type: "p", text: "Cloud storage keeps data on remote servers that you reach over the internet. You can use it from any device, and the provider handles backups. But you need an internet connection, there may be a cost, and you depend on the provider's security." },
      { type: "callout", tone: "tip", text: "To judge a storage device, compare capacity, speed, portability, durability and cost." },
      {
        type: "terms",
        items: [
          { id: "volatile", term: "Volatile", def: "Loses its contents when the power is switched off." },
          { id: "secondary-storage", term: "Secondary storage", def: "Non-volatile storage for keeping programs and data long term." },
          { id: "virtual-memory", term: "Virtual memory", def: "Part of secondary storage used as RAM when RAM is full." },
          { id: "ssd", term: "Solid state drive", def: "Storage with no moving parts that keeps data in flash memory." },
        ],
      },
    ],
    cy: [
      { type: "h", text: "Prif gof" },
      { type: "list", items: ["Mae RAM (cof mynediad ar hap) yn storio'r rhaglenni a'r data sy'n cael eu defnyddio ar hyn o bryd. Mae'n anwadal, felly caiff ei gynnwys ei golli pan fydd y pŵer i ffwrdd. Gellir ei ddarllen ac ysgrifennu ato.", "Mae ROM (cof darllen yn unig) yn ddi-wadal, felly mae'n cadw ei gynnwys heb bŵer. Mae'n dal y cyfarwyddiadau cychwyn (y llwythwr cychwyn) ac fel arfer nid yw'n cael ei newid."] },
      { type: "p", text: "Pan fydd RAM yn llawn, gall y cyfrifiadur ddefnyddio rhan o'r storfa eilaidd fel cof rhithwir, sy'n llawer arafach, felly mae perfformiad yn gostwng." },
      { type: "h", text: "Storfa eilaidd" },
      { type: "p", text: "Mae storfa eilaidd yn cadw data'n barhaol, hyd yn oed pan fydd y pŵer i ffwrdd. Mae ei hangen oherwydd bod RAM yn anwadal." },
      { type: "list", items: ["Magnetig (gyriant disg caled): capasiti mawr a chost isel fesul gigabeit, ond mae ganddo rannau symudol, felly mae'n arafach, yn swnllyd ac yn haws ei niweidio.", "Cyflwr solet (SSD, fflach): dim rhannau symudol, felly mae'n gyflym, yn dawel ac yn wydn, ond mae'n costio mwy fesul gigabeit.", "Optegol (CD, DVD, Blu-ray): rhad a hawdd ei gario, ond capasiti isel ac yn hawdd ei grafu."] },
      { type: "h", text: "Unedau storio" },
      { type: "p", text: "Did yw un 0 neu 1. Mae nibl yn 4 did, ac mae beit yn 8 did. Yn y cwrs hwn, 1 cilobeit (KB) = 1000 beit, 1 megabeit (MB) = 1000 KB, 1 gigabeit (GB) = 1000 MB, ac 1 terabeit (TB) = 1000 GB." },
      { type: "example", title: "Trosi 2 GB yn MB", steps: ["1 GB = 1000 MB.", "2 × 1000 = 2000."], answer: "2000 MB" },
      { type: "h", text: "Storio cwmwl" },
      { type: "p", text: "Mae storio cwmwl yn cadw data ar weinyddion pell y byddwch chi'n eu cyrraedd dros y rhyngrwyd. Gallwch ei ddefnyddio o unrhyw ddyfais, ac mae'r darparwr yn trin copïau wrth gefn. Ond mae angen cysylltiad rhyngrwyd arnoch, gall fod cost, ac rydych chi'n dibynnu ar ddiogelwch y darparwr." },
      { type: "callout", tone: "tip", text: "I farnu dyfais storio, cymharwch gapasiti, cyflymder, hygludedd, gwydnwch a chost." },
      {
        type: "terms",
        items: [
          { id: "volatile", term: "Anwadal", def: "Yn colli ei gynnwys pan gaiff y pŵer ei ddiffodd." },
          { id: "secondary-storage", term: "Storfa eilaidd", def: "Storfa ddi-wadal ar gyfer cadw rhaglenni a data yn y tymor hir." },
          { id: "virtual-memory", term: "Cof rhithwir", def: "Rhan o'r storfa eilaidd a ddefnyddir fel RAM pan fydd RAM yn llawn." },
          { id: "ssd", term: "Gyriant cyflwr solet", def: "Storfa heb rannau symudol sy'n cadw data mewn cof fflach." },
        ],
      },
    ],
  },
};

const networks: Lesson = {
  ...base,
  id: "cs-networks",
  topicId: "cs-networks",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: "3.5" }],
  quiz: ["cs-25", "cs-26", "cs-27"],
  title: { en: "Computer networks and protocols", cy: "Rhwydweithiau cyfrifiadurol a phrotocolau" },
  summary: {
    en: "LANs and WANs, topologies, network hardware, IP and MAC addresses, and common protocols.",
    cy: "LANau a WANau, topolegau, caledwedd rhwydwaith, cyfeiriadau IP a MAC, a phrotocolau cyffredin.",
  },
  body: {
    en: [
      { type: "p", text: "A network is a group of connected computers and devices that can share data and resources." },
      { type: "list", items: ["A LAN (local area network) covers a small area such as a school or home. The owner owns the equipment.", "A WAN (wide area network) covers a large area, such as a country. The internet is the biggest WAN. Its infrastructure is usually leased from telecommunications companies."] },
      { type: "h", text: "Hardware" },
      { type: "list", items: ["Router: connects networks together, such as your LAN to the internet, and directs packets.", "Switch: connects devices on a LAN and sends data only to the device that needs it.", "Wireless access point (WAP): lets wireless devices join a wired network.", "Network interface card (NIC): lets a device connect to a network."] },
      { type: "h", text: "Topologies" },
      { type: "list", items: ["Star: every device connects to a central switch. If one cable fails, only that device is affected, and it is easy to add devices. If the switch fails, the whole network goes down.", "Bus: all devices share one main cable. It is cheap, but if the main cable fails the whole network fails, and performance drops with heavy traffic."] },
      { type: "h", text: "Addresses and packets" },
      { type: "p", text: "Every device has a MAC address, a unique number fixed by the manufacturer. A device on a network also has an IP address, which can change and tells other devices where to send data. Data is split into packets, which each carry the source and destination addresses and a packet number. They may take different routes and are put back in order at the destination." },
      { type: "h", text: "Protocols" },
      { type: "p", text: "A protocol is a set of rules for how devices communicate." },
      { type: "list", items: ["HTTP and HTTPS: send web pages. HTTPS is encrypted.", "FTP: transfers files.", "SMTP: sends email. IMAP: gets email and keeps it on the server.", "TCP/IP: the main protocols of the internet. TCP splits data into packets and reassembles it. IP handles addressing and routing."] },
      { type: "callout", tone: "exam", text: "A protocol question wants the job, not just the name. HTTPS: sends web pages securely by encrypting them." },
      {
        type: "terms",
        items: [
          { id: "lan", term: "LAN", def: "A network that covers a small geographical area." },
          { id: "wan", term: "WAN", def: "A network that covers a large geographical area." },
          { id: "protocol", term: "Protocol", def: "A set of rules that devices follow to communicate." },
          { id: "packet", term: "Packet", def: "A small unit of data sent across a network, with source and destination addresses." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae rhwydwaith yn grŵp o gyfrifiaduron a dyfeisiau cysylltiedig sy'n gallu rhannu data ac adnoddau." },
      { type: "list", items: ["Mae LAN (rhwydwaith ardal leol) yn cwmpasu ardal fach fel ysgol neu gartref. Mae'r perchennog yn berchen ar yr offer.", "Mae WAN (rhwydwaith ardal eang) yn cwmpasu ardal fawr, fel gwlad. Y rhyngrwyd yw'r WAN mwyaf. Fel arfer caiff ei seilwaith ei brydlesu gan gwmnïau telathrebu."] },
      { type: "h", text: "Caledwedd" },
      { type: "list", items: ["Llwybrydd: yn cysylltu rhwydweithiau â'i gilydd, fel eich LAN â'r rhyngrwyd, ac yn cyfeirio pecynnau.", "Switsh: yn cysylltu dyfeisiau ar LAN ac yn anfon data yn unig i'r ddyfais sydd ei angen.", "Pwynt mynediad diwifr (WAP): yn gadael i ddyfeisiau diwifr ymuno â rhwydwaith gwifrog.", "Cerdyn rhyngwyneb rhwydwaith (NIC): yn gadael i ddyfais gysylltu â rhwydwaith."] },
      { type: "h", text: "Topolegau" },
      { type: "list", items: ["Seren: mae pob dyfais yn cysylltu â switsh canolog. Os bydd un cebl yn methu, dim ond y ddyfais honno sy'n cael ei heffeithio, ac mae'n hawdd ychwanegu dyfeisiau. Os bydd y switsh yn methu, mae'r rhwydwaith cyfan yn mynd i lawr.", "Bws: mae pob dyfais yn rhannu un prif gebl. Mae'n rhad, ond os bydd y prif gebl yn methu mae'r rhwydwaith cyfan yn methu, ac mae perfformiad yn gostwng gyda thraffig trwm."] },
      { type: "h", text: "Cyfeiriadau a phecynnau" },
      { type: "p", text: "Mae gan bob dyfais gyfeiriad MAC, rhif unigryw a osodir gan y gwneuthurwr. Mae gan ddyfais ar rwydwaith gyfeiriad IP hefyd, a all newid ac sy'n dweud wrth ddyfeisiau eraill ble i anfon data. Caiff data ei hollti'n becynnau, sy'n cario'r cyfeiriadau ffynhonnell a chyrchfan a rhif pecyn. Gallan nhw gymryd llwybrau gwahanol a chânt eu rhoi yn ôl mewn trefn yn y cyrchfan." },
      { type: "h", text: "Protocolau" },
      { type: "p", text: "Set o reolau ar gyfer sut mae dyfeisiau'n cyfathrebu yw protocol." },
      { type: "list", items: ["HTTP a HTTPS: yn anfon tudalennau gwe. Mae HTTPS wedi'i amgryptio.", "FTP: yn trosglwyddo ffeiliau.", "SMTP: yn anfon e-bost. IMAP: yn cael e-bost ac yn ei gadw ar y gweinydd.", "TCP/IP: prif brotocolau'r rhyngrwyd. Mae TCP yn hollti data'n becynnau ac yn ei ail-gydosod. Mae IP yn trin cyfeirio a llwybro."] },
      { type: "callout", tone: "exam", text: "Mae cwestiwn protocol eisiau'r swydd, nid yr enw yn unig. HTTPS: yn anfon tudalennau gwe yn ddiogel drwy eu hamgryptio." },
      {
        type: "terms",
        items: [
          { id: "lan", term: "LAN", def: "Rhwydwaith sy'n cwmpasu ardal ddaearyddol fach." },
          { id: "wan", term: "WAN", def: "Rhwydwaith sy'n cwmpasu ardal ddaearyddol fawr." },
          { id: "protocol", term: "Protocol", def: "Set o reolau mae dyfeisiau'n eu dilyn i gyfathrebu." },
          { id: "packet", term: "Pecyn", def: "Uned fach o ddata a anfonir ar draws rhwydwaith, â chyfeiriadau ffynhonnell a chyrchfan." },
        ],
      },
    ],
  },
};

const security: Lesson = {
  ...base,
  id: "cs-security",
  topicId: "cs-security",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "3.6" }],
  quiz: ["cs-28", "cs-29", "cs-30"],
  title: { en: "Cyber security", cy: "Seiberddiogelwch" },
  summary: {
    en: "Common threats to networks and data, and the methods used to protect against them.",
    cy: "Bygythiadau cyffredin i rwydweithiau a data, a'r dulliau a ddefnyddir i amddiffyn rhagddyn nhw.",
  },
  body: {
    en: [
      { type: "p", text: "Cyber security is about protecting networks, computers and data from attack, damage and unauthorised access." },
      { type: "h", text: "Threats" },
      { type: "list", items: ["Malware: malicious software such as viruses, worms, trojans, ransomware and spyware.", "Social engineering: tricking people into giving away information. Phishing uses fake emails or messages that look genuine to steal passwords or payment details. Blagging is inventing a story to persuade someone to hand over data.", "Brute-force attack: trying every possible password until one works.", "Denial of service (DoS): flooding a server with requests so real users can't use it.", "SQL injection: typing database commands into a form field to read or change data.", "Weak or default passwords, and out-of-date software, which leave a way in."] },
      { type: "h", text: "Protection" },
      { type: "list", items: ["Strong passwords, and two-factor authentication, which needs a second proof such as a code on a phone.", "Anti-malware software and regular updates.", "A firewall: examines incoming and outgoing network traffic and blocks anything that breaks its rules.", "Encryption: scrambles data so it can't be read without a key, protecting it in transit and in storage.", "Access levels: users can only see the data they need.", "Penetration testing: authorised people try to break into a system to find weaknesses before criminals do.", "Training staff to spot phishing and other social engineering."] },
      { type: "callout", tone: "tip", text: "Match the protection to the threat. A firewall helps against unauthorised network access. Staff training helps against phishing, which a firewall will not stop." },
      {
        type: "terms",
        items: [
          { id: "malware", term: "Malware", def: "Software designed to harm a computer or steal data." },
          { id: "phishing", term: "Phishing", def: "Sending fake messages that appear genuine to trick people into revealing information." },
          { id: "firewall", term: "Firewall", def: "A system that filters network traffic using a set of rules." },
          { id: "encryption", term: "Encryption", def: "Scrambling data so it can only be read with the right key." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae seiberddiogelwch yn ymwneud ag amddiffyn rhwydweithiau, cyfrifiaduron a data rhag ymosodiad, difrod a mynediad anawdurdodedig." },
      { type: "h", text: "Bygythiadau" },
      { type: "list", items: ["Meddalwedd faleisus: meddalwedd faleisus fel firysau, mwydod, trojans, nwyddau pridwerth a meddalwedd ysbïo.", "Peirianneg gymdeithasol: twyllo pobl i ddatgelu gwybodaeth. Mae gwe-rwydo yn defnyddio negeseuon e-bost neu negeseuon ffug sy'n edrych yn real i ddwyn cyfrineiriau neu fanylion talu. Blagio yw dyfeisio stori i berswadio rhywun i drosglwyddo data.", "Ymosodiad grym ysgarol: rhoi cynnig ar bob cyfrinair posibl nes bod un yn gweithio.", "Gwrthod gwasanaeth (DoS): gorlifo gweinydd â cheisiadau fel na all defnyddwyr go iawn ei ddefnyddio.", "Chwistrelliad SQL: teipio gorchmynion cronfa ddata i faes ffurflen i ddarllen neu newid data.", "Cyfrineiriau gwan neu ddiofyn, a meddalwedd hen, sy'n gadael ffordd i mewn."] },
      { type: "h", text: "Amddiffyn" },
      { type: "list", items: ["Cyfrineiriau cryf, a dilysu dau ffactor, sydd angen ail brawf fel cod ar ffôn.", "Meddalwedd gwrth-faleiswedd a diweddariadau rheolaidd.", "Mur gwarchod: yn archwilio traffig rhwydwaith sy'n dod i mewn ac yn mynd allan ac yn rhwystro unrhyw beth sy'n torri ei reolau.", "Amgryptio: yn sgramblo data fel na ellir ei ddarllen heb allwedd, gan ei ddiogelu wrth ei drosglwyddo ac wrth ei storio.", "Lefelau mynediad: dim ond y data sydd ei angen arnyn nhw y gall defnyddwyr ei weld.", "Profi treiddiad: mae pobl awdurdodedig yn ceisio torri i mewn i system i ddod o hyd i wendidau cyn i droseddwyr wneud.", "Hyfforddi staff i adnabod gwe-rwydo a mathau eraill o beirianneg gymdeithasol."] },
      { type: "callout", tone: "tip", text: "Cyfatebwch yr amddiffyniad â'r bygythiad. Mae mur gwarchod yn helpu yn erbyn mynediad rhwydwaith anawdurdodedig. Mae hyfforddi staff yn helpu yn erbyn gwe-rwydo, na fydd mur gwarchod yn ei atal." },
      {
        type: "terms",
        items: [
          { id: "malware", term: "Meddalwedd faleisus", def: "Meddalwedd sydd wedi'i dylunio i niweidio cyfrifiadur neu ddwyn data." },
          { id: "phishing", term: "Gwe-rwydo", def: "Anfon negeseuon ffug sy'n ymddangos yn real i dwyllo pobl i ddatgelu gwybodaeth." },
          { id: "firewall", term: "Mur gwarchod", def: "System sy'n hidlo traffig rhwydwaith gan ddefnyddio set o reolau." },
          { id: "encryption", term: "Amgryptio", def: "Sgramblo data fel mai dim ond gyda'r allwedd gywir y gellir ei ddarllen." },
        ],
      },
    ],
  },
};

const impact: Lesson = {
  ...base,
  id: "cs-impact",
  topicId: "cs-impact",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "3.8" }],
  quiz: ["cs-31", "cs-32", "cs-33"],
  title: { en: "Ethical, legal and environmental impacts", cy: "Effeithiau moesegol, cyfreithiol ac amgylcheddol" },
  summary: {
    en: "Key laws, privacy, open source and proprietary software, and the environmental cost of technology.",
    cy: "Deddfau allweddol, preifatrwydd, meddalwedd ffynhonnell agored a pherchnogol, a chost amgylcheddol technoleg.",
  },
  body: {
    en: [
      { type: "p", text: "Technology brings benefits, but it also raises questions about fairness, privacy, the law and the environment. In an exam, show you can weigh up both sides." },
      { type: "h", text: "The law" },
      { type: "list", items: ["Data Protection Act 2018 (which applies the UK GDPR): protects personal data. Organisations must use data fairly and lawfully, keep it accurate and secure, and not keep it longer than they need. People have rights to see and correct their data.", "Computer Misuse Act 1990: makes it illegal to access a computer without permission, to access it to commit another crime, and to change data without permission, including spreading malware.", "Copyright, Designs and Patents Act 1988: protects creators of software, music, film and text, so you can't copy or share it without permission."] },
      { type: "h", text: "Licences" },
      { type: "list", items: ["Open source software: the source code is available to view, change and share. It is often free and improved by a community, but support may be limited.", "Proprietary software: the source code is kept secret and you can only use it under a licence. It usually has professional support, but it costs money and you can't change it."] },
      { type: "h", text: "Ethical and cultural issues" },
      { type: "list", items: ["Privacy: tracking, surveillance and data collection can invade people's privacy.", "Digital divide: some people lack the devices or the internet to take part.", "Automated decisions and AI: they may reflect bias in the data, and it can be unclear who is responsible for a mistake."] },
      { type: "h", text: "Environmental impact" },
      { type: "p", text: "Making devices uses rare materials and energy. Data centres use a lot of electricity. Old devices become electronic waste, which can release toxic substances if it is not recycled. On the positive side, technology can reduce travel (video calls) and help monitor the environment." },
      { type: "callout", tone: "exam", text: "'Evaluate' questions need a judgement. After the benefits and drawbacks, state which side is stronger and why." },
      {
        type: "terms",
        items: [
          { id: "personal-data", term: "Personal data", def: "Information that identifies a living person." },
          { id: "open-source", term: "Open source", def: "Software whose source code anyone can view, change and share." },
          { id: "digital-divide", term: "Digital divide", def: "The gap between people who have access to technology and those who don't." },
          { id: "e-waste", term: "E-waste", def: "Discarded electronic devices." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae technoleg yn dod â manteision, ond mae hefyd yn codi cwestiynau am degwch, preifatrwydd, y gyfraith a'r amgylchedd. Mewn arholiad, dangoswch y gallwch bwyso a mesur y ddwy ochr." },
      { type: "h", text: "Y gyfraith" },
      { type: "list", items: ["Deddf Diogelu Data 2018 (sy'n gweithredu GDPR y DU): yn diogelu data personol. Rhaid i sefydliadau ddefnyddio data'n deg ac yn gyfreithlon, ei gadw'n gywir ac yn ddiogel, a pheidio â'i gadw'n hirach nag sydd ei angen. Mae gan bobl hawliau i weld a chywiro eu data.", "Deddf Camddefnyddio Cyfrifiaduron 1990: yn gwneud mynediad i gyfrifiadur heb ganiatâd yn anghyfreithlon, a mynediad iddo i gyflawni trosedd arall, a newid data heb ganiatâd, gan gynnwys lledaenu meddalwedd faleisus.", "Deddf Hawlfraint, Dyluniadau a Phatentau 1988: yn diogelu crewyr meddalwedd, cerddoriaeth, ffilm a thestun, felly ni allwch ei gopïo na'i rannu heb ganiatâd."] },
      { type: "h", text: "Trwyddedau" },
      { type: "list", items: ["Meddalwedd ffynhonnell agored: mae'r cod ffynhonnell ar gael i'w weld, ei newid a'i rannu. Mae'n aml yn rhad ac am ddim ac yn cael ei wella gan gymuned, ond gall cymorth fod yn gyfyngedig.", "Meddalwedd berchnogol: caiff y cod ffynhonnell ei gadw'n gyfrinachol a gallwch ei ddefnyddio dim ond o dan drwydded. Fel arfer mae ganddi gymorth proffesiynol, ond mae'n costio arian ac ni allwch ei newid."] },
      { type: "h", text: "Materion moesegol a diwylliannol" },
      { type: "list", items: ["Preifatrwydd: gall tracio, gwyliadwriaeth a chasglu data dresmasu ar breifatrwydd pobl.", "Y rhaniad digidol: nid oes gan rai pobl y dyfeisiau na'r rhyngrwyd i gymryd rhan.", "Penderfyniadau awtomataidd a deallusrwydd artiffisial: gallan nhw adlewyrchu tuedd yn y data, a gall fod yn aneglur pwy sy'n gyfrifol am gamgymeriad."] },
      { type: "h", text: "Effaith amgylcheddol" },
      { type: "p", text: "Mae gwneud dyfeisiau yn defnyddio defnyddiau prin ac egni. Mae canolfannau data yn defnyddio llawer o drydan. Mae hen ddyfeisiau yn dod yn wastraff electronig, a all ryddhau sylweddau gwenwynig os na chaiff ei ailgylchu. Ar yr ochr gadarnhaol, gall technoleg leihau teithio (galwadau fideo) a helpu i fonitro'r amgylchedd." },
      { type: "callout", tone: "exam", text: "Mae cwestiynau 'gwerthuswch' angen barn. Ar ôl y manteision a'r anfanteision, nodwch pa ochr sy'n gryfach a pham." },
      {
        type: "terms",
        items: [
          { id: "personal-data", term: "Data personol", def: "Gwybodaeth sy'n adnabod person byw." },
          { id: "open-source", term: "Ffynhonnell agored", def: "Meddalwedd y gall unrhyw un weld, newid a rhannu ei chod ffynhonnell." },
          { id: "digital-divide", term: "Y rhaniad digidol", def: "Y bwlch rhwng pobl sydd â mynediad at dechnoleg a'r rhai nad oes ganddyn nhw." },
          { id: "e-waste", term: "Gwastraff electronig", def: "Dyfeisiau electronig a daflwyd." },
        ],
      },
    ],
  },
};

export const computerScienceMoreLessons = [thinking, programming, cpu, memory, networks, security, impact];

const topic = (id: string, en: string, cy: string, specNote: string, lessons: string[]): Topic => ({ id, subjectId: "computer-science", title: { en, cy }, specNote, lessons, planned: [] });
export const computerScienceMoreTopics: Topic[] = [
  topic("cs-programming", "Programming", "Rhaglennu", "AQA 3.2", ["cs-programming"]),
  topic("cs-systems", "Computer systems", "Systemau cyfrifiadurol", "AQA 3.4", ["cs-cpu", "cs-memory-storage"]),
  topic("cs-networks", "Networks", "Rhwydweithiau", "AQA 3.5", ["cs-networks"]),
  topic("cs-security", "Cyber security", "Seiberddiogelwch", "AQA 3.6", ["cs-security"]),
  topic("cs-impact", "Impacts of technology", "Effeithiau technoleg", "AQA 3.8", ["cs-impact"]),
];

export const computerScienceMoreQuestions: Question[] = [
  {
    id: "cs-13", topicId: "cs-algorithms", kind: "mcq", marks: 1,
    prompt: t("What is it called when you break a problem down into smaller parts?", "Beth yw'r enw pan fyddwch chi'n torri problem i lawr yn rhannau llai?"),
    options: opts(["a", "Decomposition", "Dadelfennu"], ["b", "Abstraction", "Tynnu haniaeth"], ["c", "Iteration", "Ailadrodd"], ["d", "Encryption", "Amgryptio"]),
    answer: "a",
    explanation: t("Abstraction removes detail. Decomposition splits a problem up.", "Mae tynnu haniaeth yn cael gwared ar fanylion. Mae dadelfennu yn hollti problem."),
  },
  {
    id: "cs-14", topicId: "cs-algorithms", kind: "mcq", marks: 1,
    prompt: t("Which flowchart symbol is used for a decision?", "Pa symbol siart llif a ddefnyddir ar gyfer penderfyniad?"),
    options: opts(["a", "Diamond", "Diemwnt"], ["b", "Rectangle", "Petryal"], ["c", "Oval", "Hirgrwn"], ["d", "Parallelogram", "Paralelogram"]),
    answer: "a",
    explanation: t("A diamond has two exits, such as Yes and No. A rectangle is a process, an oval is start or end, and a parallelogram is input or output.", "Mae gan ddiemwnt ddau allanfa, fel Ie a Na. Proses yw petryal, dechrau neu ddiwedd yw hirgrwn, a mewnbwn neu allbwn yw paralelogram."),
  },
  {
    id: "cs-15", topicId: "cs-algorithms", kind: "numeric", marks: 2,
    prompt: t("total ← 0. FOR i ← 1 TO 4: total ← total + i. What does total equal at the end?", "total ← 0. FOR i ← 1 TO 4: total ← total + i. Beth mae total yn ei hafalu ar y diwedd?"),
    answer: 10, tolerance: 0,
    explanation: t("1 + 2 + 3 + 4 = 10.", "1 + 2 + 3 + 4 = 10."),
  },
  {
    id: "cs-16", topicId: "cs-programming", kind: "mcq", marks: 1,
    prompt: t("Which data type is best for storing the value 3.14?", "Pa fath o ddata sydd orau ar gyfer storio'r gwerth 3.14?"),
    options: opts(["a", "Real", "Real"], ["b", "Integer", "Cyfanrif"], ["c", "Boolean", "Boole"], ["d", "Character", "Nod"]),
    answer: "a",
    explanation: t("A number with a decimal part is a real (float). An integer is a whole number.", "Rhif â rhan ddegol yw real (arnawf). Rhif cyfan yw cyfanrif."),
  },
  {
    id: "cs-17", topicId: "cs-programming", kind: "numeric", marks: 1,
    prompt: t("What is 17 MOD 5?", "Beth yw 17 MOD 5?"),
    answer: 2, tolerance: 0,
    explanation: t("17 ÷ 5 = 3 remainder 2, and MOD gives the remainder.", "17 ÷ 5 = 3 gweddill 2, ac mae MOD yn rhoi'r gweddill."),
  },
  {
    id: "cs-18", topicId: "cs-programming", kind: "numeric", marks: 1,
    prompt: t("What is 17 DIV 5?", "Beth yw 17 DIV 5?"),
    answer: 3, tolerance: 0,
    explanation: t("DIV gives the whole-number part of the division: 3.", "Mae DIV yn rhoi rhan gyfan y rhaniad: 3."),
  },
  {
    id: "cs-19", topicId: "cs-systems", kind: "mcq", marks: 1,
    prompt: t("Which part of the CPU carries out calculations and logical comparisons?", "Pa ran o'r CPU sy'n cyflawni cyfrifiadau a chymariaethau rhesymegol?"),
    options: opts(["a", "The ALU", "Yr ALU"], ["b", "The control unit", "Yr uned reoli"], ["c", "Cache", "Storfa dymor byr"], ["d", "The program counter", "Y cownter rhaglen"]),
    answer: "a",
    explanation: t("ALU stands for arithmetic logic unit.", "Ystyr ALU yw uned rhesymeg rifyddol."),
  },
  {
    id: "cs-20", topicId: "cs-systems", kind: "order", marks: 3,
    prompt: t("Put the steps of the fetch-decode-execute cycle in order.", "Rhowch gamau'r cylch nôl-datgodio-gweithredu yn eu trefn."),
    items: opts(
      ["fetch", "Fetch the instruction from memory", "Nôl y cyfarwyddyd o'r cof"],
      ["decode", "Decode the instruction", "Datgodio'r cyfarwyddyd"],
      ["execute", "Execute the instruction", "Gweithredu'r cyfarwyddyd"],
    ),
    explanation: t("Fetch, then decode, then execute.", "Nôl, yna datgodio, yna gweithredu."),
  },
  {
    id: "cs-21", topicId: "cs-systems", kind: "mcq", marks: 1,
    prompt: t("Which change would let a CPU carry out more instructions each second?", "Pa newid fyddai'n gadael i CPU gyflawni mwy o gyfarwyddiadau bob eiliad?"),
    options: opts(["a", "A higher clock speed", "Cyflymder cloc uwch"], ["b", "Less cache", "Llai o storfa dymor byr"], ["c", "A smaller hard drive", "Gyriant caled llai"], ["d", "A slower RAM chip", "Sglodyn RAM arafach"]),
    answer: "a",
    explanation: t("A higher clock speed means more cycles per second.", "Mae cyflymder cloc uwch yn golygu mwy o gylchoedd yr eiliad."),
  },
  {
    id: "cs-22", topicId: "cs-systems", kind: "mcq", marks: 1,
    prompt: t("Which type of memory loses its contents when the power is switched off?", "Pa fath o gof sy'n colli ei gynnwys pan gaiff y pŵer ei ddiffodd?"),
    options: opts(["a", "RAM", "RAM"], ["b", "ROM", "ROM"], ["c", "An SSD", "SSD"], ["d", "A hard disk", "Disg galed"]),
    answer: "a",
    explanation: t("RAM is volatile. ROM, SSDs and hard disks keep their contents.", "Mae RAM yn anwadal. Mae ROM, SSDau a disgiau caled yn cadw eu cynnwys."),
  },
  {
    id: "cs-23", topicId: "cs-systems", kind: "numeric", marks: 1,
    prompt: t("Using 1 GB = 1000 MB, how many megabytes are there in 2 GB?", "Gan ddefnyddio 1 GB = 1000 MB, faint o fegabeitiau sydd mewn 2 GB?"),
    answer: 2000, tolerance: 0,
    explanation: t("2 × 1000 = 2000.", "2 × 1000 = 2000."),
  },
  {
    id: "cs-24", topicId: "cs-systems", kind: "mcq", marks: 1,
    prompt: t("Which type of secondary storage has no moving parts?", "Pa fath o storfa eilaidd sydd heb rannau symudol?"),
    options: opts(["a", "Solid state", "Cyflwr solet"], ["b", "Magnetic", "Magnetig"], ["c", "Optical", "Optegol"], ["d", "Floppy disk", "Disg hyblyg"]),
    answer: "a",
    explanation: t("Solid state drives store data in flash memory, so they are fast and durable.", "Mae gyriannau cyflwr solet yn storio data mewn cof fflach, felly maen nhw'n gyflym ac yn wydn."),
  },
  {
    id: "cs-25", topicId: "cs-networks", kind: "mcq", marks: 1,
    prompt: t("Which protocol is used to send web pages securely?", "Pa brotocol a ddefnyddir i anfon tudalennau gwe yn ddiogel?"),
    options: opts(["a", "HTTPS", "HTTPS"], ["b", "FTP", "FTP"], ["c", "SMTP", "SMTP"], ["d", "HTTP", "HTTP"]),
    answer: "a",
    explanation: t("HTTPS is HTTP with encryption. SMTP is for email and FTP is for files.", "HTTP wedi'i amgryptio yw HTTPS. Mae SMTP ar gyfer e-bost ac mae FTP ar gyfer ffeiliau."),
  },
  {
    id: "cs-26", topicId: "cs-networks", kind: "mcq", marks: 1,
    prompt: t("Which device connects a home network to the internet?", "Pa ddyfais sy'n cysylltu rhwydwaith cartref â'r rhyngrwyd?"),
    options: opts(["a", "A router", "Llwybrydd"], ["b", "A printer", "Argraffydd"], ["c", "A monitor", "Monitor"], ["d", "A scanner", "Sganiwr"]),
    answer: "a",
    explanation: t("A router joins networks together and directs packets.", "Mae llwybrydd yn cysylltu rhwydweithiau â'i gilydd ac yn cyfeirio pecynnau."),
  },
  {
    id: "cs-27", topicId: "cs-networks", kind: "mcq", marks: 1,
    prompt: t("What is an advantage of a star network over a bus network?", "Beth yw mantais rhwydwaith seren dros rwydwaith bws?"),
    options: opts(
      ["a", "If one cable fails, only that device is affected", "Os bydd un cebl yn methu, dim ond y ddyfais honno sy'n cael ei heffeithio"],
      ["b", "It needs no switch", "Does dim angen switsh"],
      ["c", "It always costs less", "Mae bob amser yn costio llai"],
      ["d", "It uses only one cable", "Mae'n defnyddio un cebl yn unig"],
    ),
    answer: "a",
    explanation: t("Each device has its own cable to the switch. The downside is that if the switch fails, the whole network goes down.", "Mae gan bob dyfais ei chebl ei hun i'r switsh. Yr anfantais yw, os bydd y switsh yn methu, bod y rhwydwaith cyfan yn mynd i lawr."),
  },
  {
    id: "cs-28", topicId: "cs-security", kind: "mcq", marks: 1,
    prompt: t("What is phishing?", "Beth yw gwe-rwydo?"),
    options: opts(
      ["a", "Fake messages that trick people into giving away information", "Negeseuon ffug sy'n twyllo pobl i ddatgelu gwybodaeth"],
      ["b", "Trying every possible password", "Rhoi cynnig ar bob cyfrinair posibl"],
      ["c", "Flooding a server with requests", "Gorlifo gweinydd â cheisiadau"],
      ["d", "Scrambling data with a key", "Sgramblo data ag allwedd"],
    ),
    answer: "a",
    explanation: t("B is a brute-force attack, C is denial of service and D is encryption.", "Ymosodiad grym ysgarol yw B, gwrthod gwasanaeth yw C ac amgryptio yw D."),
  },
  {
    id: "cs-29", topicId: "cs-security", kind: "multi", marks: 3,
    prompt: t("Which three would help protect a network?", "Pa dri fyddai'n helpu i amddiffyn rhwydwaith?"),
    options: opts(
      ["a", "A firewall", "Mur gwarchod"],
      ["b", "Strong passwords", "Cyfrineiriau cryf"],
      ["c", "Encrypting data", "Amgryptio data"],
      ["d", "Leaving default passwords unchanged", "Gadael cyfrineiriau diofyn heb eu newid"],
      ["e", "Never updating software", "Peidio byth â diweddaru meddalwedd"],
    ),
    answers: ["a", "b", "c"],
    explanation: t("D and E leave a way in for attackers.", "Mae D ac E yn gadael ffordd i mewn i ymosodwyr."),
  },
  {
    id: "cs-30", topicId: "cs-security", kind: "written", marks: 2,
    prompt: t("Describe what a brute-force attack is.", "Disgrifiwch beth yw ymosodiad grym ysgarol."),
    markScheme: {
      en: ["An attacker tries many or every possible password or combination (1).", "They keep trying until one works and they gain access (1)."],
      cy: ["Mae ymosodwr yn rhoi cynnig ar lawer o gyfrineiriau neu gyfuniadau posibl, neu bob un (1).", "Maen nhw'n dal ati nes bod un yn gweithio ac maen nhw'n cael mynediad (1)."],
    },
    modelAnswer: t("A brute-force attack tries every possible password or combination, usually with software, until it finds the right one and gains access.", "Mae ymosodiad grym ysgarol yn rhoi cynnig ar bob cyfrinair neu gyfuniad posibl, fel arfer gyda meddalwedd, nes iddo ddod o hyd i'r un cywir a chael mynediad."),
    explanation: t("Longer, more complex passwords make this attack take much longer.", "Mae cyfrineiriau hirach, mwy cymhleth yn gwneud i'r ymosodiad hwn gymryd llawer yn hirach."),
  },
  {
    id: "cs-31", topicId: "cs-impact", kind: "mcq", marks: 1,
    prompt: t("Which law makes it illegal to access a computer without permission?", "Pa ddeddf sy'n gwneud mynediad i gyfrifiadur heb ganiatâd yn anghyfreithlon?"),
    options: opts(["a", "Computer Misuse Act 1990", "Deddf Camddefnyddio Cyfrifiaduron 1990"], ["b", "Data Protection Act 2018", "Deddf Diogelu Data 2018"], ["c", "Copyright, Designs and Patents Act 1988", "Deddf Hawlfraint, Dyluniadau a Phatentau 1988"], ["d", "Equality Act 2010", "Deddf Cydraddoldeb 2010"]),
    answer: "a",
    explanation: t("The Data Protection Act covers personal data and the Copyright Act protects creators' work.", "Mae'r Ddeddf Diogelu Data yn ymdrin â data personol ac mae'r Ddeddf Hawlfraint yn diogelu gwaith crewyr."),
  },
  {
    id: "cs-32", topicId: "cs-impact", kind: "mcq", marks: 1,
    prompt: t("Under the Data Protection Act 2018, organisations must not do which of these?", "O dan Ddeddf Diogelu Data 2018, rhaid i sefydliadau beidio â gwneud pa un o'r rhain?"),
    options: opts(
      ["a", "Keep personal data longer than they need to", "Cadw data personol yn hirach nag sydd angen iddyn nhw"],
      ["b", "Keep data accurate", "Cadw data'n gywir"],
      ["c", "Keep data secure", "Cadw data'n ddiogel"],
      ["d", "Use data fairly and lawfully", "Defnyddio data'n deg ac yn gyfreithlon"],
    ),
    answer: "a",
    explanation: t("Data should be kept no longer than necessary. The other three are requirements.", "Dylid cadw data dim yn hirach nag sy'n angenrheidiol. Gofynion yw'r tri arall."),
  },
  {
    id: "cs-33", topicId: "cs-impact", kind: "mcq", marks: 1,
    prompt: t("What is open source software?", "Beth yw meddalwedd ffynhonnell agored?"),
    options: opts(
      ["a", "Software whose source code anyone can view, change and share", "Meddalwedd y gall unrhyw un weld, newid a rhannu ei chod ffynhonnell"],
      ["b", "Software that is always illegal to copy", "Meddalwedd sydd bob amser yn anghyfreithlon i'w chopïo"],
      ["c", "Software with no licence", "Meddalwedd heb drwydded"],
      ["d", "Software that only runs online", "Meddalwedd sy'n rhedeg ar-lein yn unig"],
    ),
    answer: "a",
    explanation: t("Open source software is usually shared under a licence that allows changes.", "Fel arfer caiff meddalwedd ffynhonnell agored ei rhannu o dan drwydded sy'n caniatáu newidiadau."),
  },
];
