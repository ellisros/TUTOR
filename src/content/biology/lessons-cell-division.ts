import type { Lesson } from "@/lib/content/types";

// AQA GCSE Biology (8461) section 4.1.2. Welsh text is a draft awaiting teacher review.

const AQA = "aqa-gcse-biology";

export const mitosis: Lesson = {
  id: "bio-mitosis",
  subjectId: "biology",
  topicId: "bio-cell-biology",
  minutes: 10,
  specRefs: [
    { qualificationId: AQA, ref: "4.1.2.1" },
    { qualificationId: AQA, ref: "4.1.2.2" },
  ],
  quiz: ["bio-c35", "bio-c36", "bio-c37"],
  cyStatus: "draft",
  title: { en: "Chromosomes, mitosis and the cell cycle", cy: "Cromosomau, mitosis a'r gylchred gell" },
  summary: {
    en: "How a cell copies its DNA and divides into two identical cells, and why the body needs this.",
    cy: "Sut mae cell yn copïo ei DNA ac yn rhannu'n ddwy gell unfath, a pham mae'r corff angen hyn.",
  },
  body: {
    en: [
      { type: "h", text: "Chromosomes and genes" },
      { type: "p", text: "The nucleus of a eukaryotic cell contains the genetic material, arranged as chromosomes. A chromosome is a long molecule of DNA, and it carries many genes. A gene is a short section of DNA that codes for a particular protein." },
      { type: "p", text: "In body cells the chromosomes come in pairs. Human body cells have 23 pairs, which is 46 chromosomes in total." },
      { type: "h", text: "The cell cycle" },
      { type: "p", text: "Cells divide in a series of stages called the cell cycle. Over one cycle the genetic material is doubled and then shared out into two identical cells." },
      {
        type: "list",
        ordered: true,
        items: [
          "Growth: the cell grows and makes more of its sub-cellular structures, such as ribosomes and mitochondria. Its DNA replicates, making two copies of each chromosome.",
          "Mitosis: one set of chromosomes is pulled to each end of the cell, and the nucleus divides.",
          "Division of the cytoplasm: the cytoplasm and cell membrane divide, forming two daughter cells.",
        ],
      },
      { type: "p", text: "The two daughter cells are genetically identical to the parent cell and to each other. Each has a full set of chromosomes, so a human cell that has 46 chromosomes divides into two cells that each have 46." },
      { type: "h", text: "Why mitosis matters" },
      { type: "p", text: "Multicellular organisms use mitosis to grow and develop from a single fertilised egg. They also use it to repair damaged tissue and replace worn-out cells. Some organisms use mitosis for asexual reproduction, producing offspring that are genetically identical to the parent." },
      {
        type: "example",
        title: "Counting cells after several divisions",
        steps: [
          "One cell divides by mitosis. Each daughter cell divides again, and so on.",
          "After 4 rounds of division the number of cells is 2⁴.",
          "2⁴ = 2 × 2 × 2 × 2 = 16.",
        ],
        answer: "16 cells",
      },
      { type: "callout", tone: "warning", text: "DNA has to replicate before mitosis begins. If it didn't, each daughter cell would get only half the genetic information it needs." },
      { type: "callout", tone: "exam", text: "Learn the order of events and use the exact phrase 'genetically identical'. 'The same' is less precise and may not earn the mark." },
      {
        type: "terms",
        items: [
          { id: "chromosome", term: "Chromosome", def: "A long molecule of DNA, found in the nucleus, that carries many genes." },
          { id: "gene", term: "Gene", def: "A short section of DNA that codes for a particular protein." },
          { id: "cell-cycle", term: "Cell cycle", def: "The series of stages a cell goes through as it grows, copies its DNA and divides." },
          { id: "mitosis", term: "Mitosis", def: "Cell division in which one set of chromosomes goes to each end of the cell and the nucleus divides, producing genetically identical cells." },
          { id: "daughter-cell", term: "Daughter cell", def: "One of the cells produced when a parent cell divides." },
        ],
      },
    ],
    cy: [
      { type: "h", text: "Cromosomau a genynnau" },
      { type: "p", text: "Mae cnewyllyn cell ewcaryotig yn cynnwys y defnydd genetig, wedi'i drefnu fel cromosomau. Moleciwl hir o DNA yw cromosom, ac mae'n cario llawer o enynnau. Rhan fer o DNA sy'n codio ar gyfer protein penodol yw genyn." },
      { type: "p", text: "Mewn celloedd y corff mae'r cromosomau'n dod mewn parau. Mae gan gelloedd corff dynol 23 pâr, sef 46 cromosom i gyd." },
      { type: "h", text: "Cylchred y gell" },
      { type: "p", text: "Mae celloedd yn rhannu mewn cyfres o gamau o'r enw cylchred y gell. Dros un gylchred mae'r defnydd genetig yn cael ei ddyblu ac yna'n cael ei rannu rhwng dwy gell unfath." },
      {
        type: "list",
        ordered: true,
        items: [
          "Tyfu: mae'r gell yn tyfu ac yn gwneud mwy o'i hadeileddau isgellog, fel ribosomau a mitocondria. Mae ei DNA yn dyblygu, gan wneud dau gopi o bob cromosom.",
          "Mitosis: mae un set o gromosomau'n cael ei thynnu i bob pen i'r gell, ac mae'r cnewyllyn yn rhannu.",
          "Rhannu'r cytoplasm: mae'r cytoplasm a'r gellbilen yn rhannu, gan ffurfio dwy gell ferch.",
        ],
      },
      { type: "p", text: "Mae'r ddwy gell ferch yn enetig unfath â'r gell riant ac â'i gilydd. Mae gan bob un set lawn o gromosomau, felly mae cell ddynol â 46 cromosom yn rhannu'n ddwy gell sydd â 46 yr un." },
      { type: "h", text: "Pam mae mitosis yn bwysig" },
      { type: "p", text: "Mae organebau amlgellog yn defnyddio mitosis i dyfu ac i ddatblygu o un wy wedi'i ffrwythloni. Maen nhw hefyd yn ei ddefnyddio i atgyweirio meinwe sydd wedi'i niweidio ac i ailosod celloedd sydd wedi treulio. Mae rhai organebau'n defnyddio mitosis ar gyfer atgenhedlu anrhywiol, gan gynhyrchu epil sy'n enetig unfath â'r rhiant." },
      {
        type: "example",
        title: "Cyfrif celloedd ar ôl sawl rhaniad",
        steps: [
          "Mae un gell yn rhannu drwy fitosis. Mae pob cell ferch yn rhannu eto, ac yn y blaen.",
          "Ar ôl 4 rownd o raniad, nifer y celloedd yw 2⁴.",
          "2⁴ = 2 × 2 × 2 × 2 = 16.",
        ],
        answer: "16 cell",
      },
      { type: "callout", tone: "warning", text: "Rhaid i DNA ddyblygu cyn i fitosis ddechrau. Heb hynny, dim ond hanner y wybodaeth enetig sydd ei hangen y byddai pob cell ferch yn ei chael." },
      { type: "callout", tone: "exam", text: "Dysgwch drefn y digwyddiadau a defnyddiwch yr union ymadrodd 'yn enetig unfath'. Mae 'yr un peth' yn llai manwl gywir ac efallai na fydd yn ennill y marc." },
      {
        type: "terms",
        items: [
          { id: "chromosome", term: "Cromosom", def: "Moleciwl hir o DNA, a geir yn y cnewyllyn, sy'n cario llawer o enynnau." },
          { id: "gene", term: "Genyn", def: "Rhan fer o DNA sy'n codio ar gyfer protein penodol." },
          { id: "cell-cycle", term: "Cylchred y gell", def: "Y gyfres o gamau mae cell yn mynd drwyddyn nhw wrth iddi dyfu, copïo ei DNA a rhannu." },
          { id: "mitosis", term: "Mitosis", def: "Rhaniad celloedd lle mae un set o gromosomau'n mynd i bob pen i'r gell ac mae'r cnewyllyn yn rhannu, gan gynhyrchu celloedd sy'n enetig unfath." },
          { id: "daughter-cell", term: "Cell ferch", def: "Un o'r celloedd sy'n cael eu cynhyrchu pan fydd cell riant yn rhannu." },
        ],
      },
    ],
  },
};

export const stemCells: Lesson = {
  id: "bio-stem-cells",
  subjectId: "biology",
  topicId: "bio-cell-biology",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: "4.1.2.3" }],
  quiz: ["bio-c40", "bio-c41", "bio-c42"],
  cyStatus: "draft",
  title: { en: "Stem cells", cy: "Bôn-gelloedd" },
  summary: {
    en: "What stem cells are, where they are found, and the benefits, risks and ethical questions of using them in medicine.",
    cy: "Beth yw bôn-gelloedd, ble maen nhw i'w cael, a manteision, risgiau a chwestiynau moesegol eu defnyddio mewn meddygaeth.",
  },
  body: {
    en: [
      { type: "p", text: "A stem cell is an undifferentiated cell. It can divide to make more cells of the same type, and it can also differentiate to become other, specialised kinds of cell." },
      { type: "h", text: "Where stem cells are found" },
      {
        type: "list",
        items: [
          "Embryonic stem cells: taken from early human embryos. They can differentiate into almost any type of cell.",
          "Adult stem cells: found in places such as bone marrow. They can form many types of cell, including blood cells, but fewer than embryonic stem cells.",
          "Meristems: regions at the tips of roots and shoots in plants. Meristem cells can differentiate into any type of plant cell, and they keep doing so throughout the plant's life.",
        ],
      },
      { type: "h", text: "Uses in medicine" },
      { type: "p", text: "Stem cells from human embryos can be grown in the laboratory and stimulated to differentiate into specialised cells. These could be used to replace damaged cells in people with conditions such as diabetes or paralysis caused by spinal injury. Bone marrow transplants are an established use of adult stem cells, for example in treating blood cancers." },
      { type: "p", text: "In therapeutic cloning, an embryo is made with the same genes as the patient. Stem cells taken from it are not rejected by the patient's immune system, because the body recognises them as its own." },
      { type: "h", text: "Risks and objections" },
      {
        type: "list",
        items: [
          "Stem cells grown in the lab may carry a virus, which could be passed on to the patient and make them ill.",
          "Some people object to using embryos, because making stem cells from them destroys the embryo. Some feel an embryo is a potential human life, and some have religious reasons.",
          "Other people argue that the embryos used would otherwise be thrown away, and that the potential to cure serious disease outweighs the objection.",
        ],
      },
      { type: "h", text: "Stem cells in plants" },
      { type: "p", text: "Meristem tissue can be used to produce clones of a plant quickly and cheaply. This is used to protect rare species from extinction, and to grow large numbers of identical crop plants that have a useful feature such as disease resistance." },
      { type: "callout", tone: "exam", text: "'Evaluate' and 'discuss' questions want both sides. State at least one benefit and one concern, and keep your own opinion out of it unless the question asks for it." },
      {
        type: "terms",
        items: [
          { id: "stem-cell", term: "Stem cell", def: "An undifferentiated cell that can divide to make more cells of the same type and can differentiate into other cell types." },
          { id: "embryonic", term: "Embryonic stem cell", def: "A stem cell from an early embryo that can become almost any type of cell." },
          { id: "adult", term: "Adult stem cell", def: "A stem cell found in the body of an adult, for example in bone marrow, that can form several types of cell." },
          { id: "meristem", term: "Meristem", def: "Plant tissue at the tips of roots and shoots made of stem cells that can differentiate into any plant cell." },
          { id: "therapeutic-cloning", term: "Therapeutic cloning", def: "Making an embryo with the same genes as a patient so that stem cells from it will not be rejected." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Cell ddigyfnewid yw bôn-gell. Gall rannu i wneud mwy o gelloedd o'r un math, a gall hefyd wahaniaethu i ddod yn fathau eraill o gell arbenigol." },
      { type: "h", text: "Ble mae bôn-gelloedd i'w cael" },
      {
        type: "list",
        items: [
          "Bôn-gelloedd embryonig: wedi'u cymryd o embryonau dynol cynnar. Gallan nhw wahaniaethu i bron unrhyw fath o gell.",
          "Bôn-gelloedd oedolyn: i'w cael mewn mannau fel mêr esgyrn. Gallan nhw ffurfio llawer o fathau o gell, gan gynnwys celloedd gwaed, ond llai na bôn-gelloedd embryonig.",
          "Meristemau: rhanbarthau ym mhennau gwreiddiau ac egin mewn planhigion. Gall celloedd meristem wahaniaethu i unrhyw fath o gell planhigyn, ac maen nhw'n parhau i wneud hynny drwy gydol oes y planhigyn.",
        ],
      },
      { type: "h", text: "Defnyddiau mewn meddygaeth" },
      { type: "p", text: "Gellir tyfu bôn-gelloedd o embryonau dynol yn y labordy a'u hysgogi i wahaniaethu'n gelloedd arbenigol. Gellid defnyddio'r rhain i ddisodli celloedd sydd wedi'u difrodi mewn pobl â chyflyrau fel diabetes neu barlys a achosir gan anaf i'r asgwrn cefn. Mae trawsblaniadau mêr esgyrn yn ddefnydd sefydledig o fôn-gelloedd oedolyn, er enghraifft wrth drin canserau'r gwaed." },
      { type: "p", text: "Wrth glonio therapiwtig, mae embryo'n cael ei wneud â'r un genynnau â'r claf. Dydy system imiwnedd y claf ddim yn gwrthod bôn-gelloedd a gymerir ohono, oherwydd bod y corff yn eu hadnabod fel ei rai ei hun." },
      { type: "h", text: "Risgiau a gwrthwynebiadau" },
      {
        type: "list",
        items: [
          "Gall bôn-gelloedd a dyfir yn y labordy gario firws, y gellid ei drosglwyddo i'r claf a'i wneud yn sâl.",
          "Mae rhai pobl yn gwrthwynebu defnyddio embryonau, oherwydd bod gwneud bôn-gelloedd ohonyn nhw yn dinistrio'r embryo. Mae rhai'n teimlo bod embryo yn fywyd dynol posibl, ac mae gan rai resymau crefyddol.",
          "Mae pobl eraill yn dadlau y byddai'r embryonau a ddefnyddir yn cael eu taflu fel arall, a bod y potensial i wella clefyd difrifol yn drech na'r gwrthwynebiad.",
        ],
      },
      { type: "h", text: "Bôn-gelloedd mewn planhigion" },
      { type: "p", text: "Gellir defnyddio meinwe meristem i gynhyrchu clonau o blanhigyn yn gyflym ac yn rhad. Defnyddir hyn i ddiogelu rhywogaethau prin rhag diflannu, ac i dyfu nifer fawr o gnydau unfath sydd â nodwedd ddefnyddiol fel ymwrthedd i glefydau." },
      { type: "callout", tone: "exam", text: "Mae cwestiynau 'gwerthuswch' a 'trafodwch' eisiau'r ddwy ochr. Nodwch o leiaf un budd ac un pryder, a chadwch eich barn eich hun allan ohono oni bai bod y cwestiwn yn gofyn amdani." },
      {
        type: "terms",
        items: [
          { id: "stem-cell", term: "Bôn-gell", def: "Cell ddigyfnewid sy'n gallu rhannu i wneud mwy o gelloedd o'r un math ac sy'n gallu gwahaniaethu'n fathau eraill o gell." },
          { id: "embryonic", term: "Bôn-gell embryonig", def: "Bôn-gell o embryo cynnar sy'n gallu dod yn bron unrhyw fath o gell." },
          { id: "adult", term: "Bôn-gell oedolyn", def: "Bôn-gell a geir yng nghorff oedolyn, er enghraifft mewn mêr esgyrn, sy'n gallu ffurfio sawl math o gell." },
          { id: "meristem", term: "Meristem", def: "Meinwe planhigyn ym mhennau gwreiddiau ac egin wedi'i gwneud o fôn-gelloedd sy'n gallu gwahaniaethu'n unrhyw gell planhigyn." },
          { id: "therapeutic-cloning", term: "Clonio therapiwtig", def: "Gwneud embryo â'r un genynnau â chlaf fel na fydd bôn-gelloedd ohono yn cael eu gwrthod." },
        ],
      },
    ],
  },
};
