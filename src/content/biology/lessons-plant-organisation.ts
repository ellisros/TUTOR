import type { Lesson } from "@/lib/content/types";

// AQA GCSE Biology (8461) section 4.2.3. Welsh text is a draft awaiting teacher review.

const AQA = "aqa-gcse-biology";

export const plantOrganisation: Lesson = {
  id: "bio-plant-organisation",
  subjectId: "biology",
  topicId: "bio-organisation",
  minutes: 14,
  specRefs: [
    { qualificationId: AQA, ref: "4.2.3.1" },
    { qualificationId: AQA, ref: "4.2.3.2" },
  ],
  quiz: ["bio-c75", "bio-c76", "bio-c77"],
  cyStatus: "draft",
  title: { en: "Plant tissues, transpiration and translocation", cy: "Meinweoedd planhigion, trydarthiad a thrawsleoli" },
  summary: {
    en: "The tissues of a leaf, how water travels from roots to leaves, and how sugars are moved around the plant.",
    cy: "Meinweoedd deilen, sut mae dŵr yn teithio o'r gwreiddiau i'r dail, a sut mae siwgrau'n cael eu symud o gwmpas y planhigyn.",
  },
  body: {
    en: [
      { type: "p", text: "Plants are organised in the same way as animals. Cells form tissues, tissues form organs, and organs form systems. The main plant organs are the stems, roots and leaves, and together they form a system that transports substances into and around the plant." },
      { type: "h", text: "Plant tissues" },
      {
        type: "list",
        items: [
          "Epidermal tissue covers the surfaces of the plant. In leaves it is covered by a waxy layer that reduces water loss.",
          "Palisade mesophyll is packed with chloroplasts and carries out most of the photosynthesis.",
          "Spongy mesophyll has air spaces that let gases such as carbon dioxide diffuse through the leaf.",
          "Xylem carries water and mineral ions from the roots up to the leaves.",
          "Phloem carries dissolved sugars up and down the plant.",
          "Meristem tissue at the tips of shoots and roots can differentiate into many cell types, so the plant keeps growing.",
        ],
      },
      { type: "h", text: "Transpiration" },
      { type: "p", text: "Transpiration is the loss of water vapour from the leaves. Water evaporates from the surface of cells inside the leaf and diffuses out through tiny holes called stomata. This pulls more water up the xylem from the roots, and it is called the transpiration stream. It brings water for photosynthesis and keeps the plant supported and cooled." },
      { type: "p", text: "Guard cells surround each stoma. When they are full of water they swell and curve, and the stoma opens. When they lose water they become flaccid and the stoma closes. Stomata are usually open in light, so carbon dioxide can enter for photosynthesis, and they close in the dark or when the plant is short of water. If a plant loses water faster than its roots take it up, its cells lose turgor pressure and become flaccid, and the plant wilts." },
      { type: "h", text: "What changes the rate of transpiration" },
      {
        type: "list",
        items: [
          "Higher temperature: faster evaporation and diffusion.",
          "Lower humidity: the steeper concentration gradient makes water vapour leave faster.",
          "More air movement: wind carries water vapour away from the leaf and keeps the gradient steep.",
          "Higher light intensity: more stomata are open, so more water escapes.",
        ],
      },
      { type: "callout", tone: "warning", text: "Higher humidity slows transpiration, because the air outside the leaf already holds a lot of water vapour. Students often get this the wrong way round." },
      { type: "h", text: "Translocation" },
      { type: "p", text: "Translocation is the movement of dissolved sugars, mainly sucrose, from the leaves where they are made to the rest of the plant. The sugars are used for respiration and growth, or stored. Phloem tissue carries them, and they can move up or down the plant, to wherever they are needed." },
      { type: "callout", tone: "exam", text: "Know the difference. Xylem carries water up in one direction, from roots to leaves. Phloem carries sugars in both directions." },
      {
        type: "terms",
        items: [
          { id: "transpiration", term: "Transpiration", def: "Loss of water vapour from a plant, mainly through the stomata of the leaves." },
          { id: "stomata", term: "Stomata", def: "Tiny holes in the leaf surface that let gases in and water vapour out." },
          { id: "guard-cell", term: "Guard cell", def: "One of a pair of cells that open and close a stoma." },
          { id: "xylem-tissue", term: "Xylem", def: "Tissue that carries water and mineral ions up from the roots." },
          { id: "phloem-tissue", term: "Phloem", def: "Tissue that carries dissolved sugars around the plant." },
          { id: "translocation", term: "Translocation", def: "The movement of dissolved sugars from the leaves to the rest of the plant." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Mae planhigion wedi'u trefnu yn yr un ffordd ag anifeiliaid. Mae celloedd yn ffurfio meinweoedd, mae meinweoedd yn ffurfio organau, ac mae organau'n ffurfio systemau. Prif organau planhigion yw'r coesynnau, y gwreiddiau a'r dail, ac maen nhw gyda'i gilydd yn ffurfio system sy'n cludo sylweddau i mewn i'r planhigyn ac o'i gwmpas." },
      { type: "h", text: "Meinweoedd planhigion" },
      {
        type: "list",
        items: [
          "Mae meinwe epidermaidd yn gorchuddio arwynebau'r planhigyn. Mewn dail mae wedi'i orchuddio â haen gwyraidd sy'n lleihau colli dŵr.",
          "Mae mesoffyl palis yn llawn cloroplastau ac yn gwneud y rhan fwyaf o'r ffotosynthesis.",
          "Mae gan fesoffyl sbwngaidd fylchau aer sy'n gadael i nwyon fel carbon deuocsid drylifo drwy'r ddeilen.",
          "Mae sylem yn cario dŵr ac ïonau mwynol o'r gwreiddiau i fyny i'r dail.",
          "Mae ffloem yn cario siwgrau toddedig i fyny ac i lawr y planhigyn.",
          "Gall meinwe meristem ym mhennau egin a gwreiddiau wahaniaethu'n llawer o fathau o gell, felly mae'r planhigyn yn parhau i dyfu.",
        ],
      },
      { type: "h", text: "Trydarthiad" },
      { type: "p", text: "Trydarthiad yw colli anwedd dŵr o'r dail. Mae dŵr yn anweddu o arwyneb celloedd y tu mewn i'r ddeilen ac yn tryledu allan drwy dyllau bach o'r enw stomata. Mae hyn yn tynnu mwy o ddŵr i fyny'r sylem o'r gwreiddiau, a'r enw arno yw'r llif trydarthiad. Mae'n dod â dŵr ar gyfer ffotosynthesis ac yn cynnal ac yn oeri'r planhigyn." },
      { type: "p", text: "Mae celloedd gwarchod yn amgylchynu pob stoma. Pan fyddan nhw'n llawn dŵr maen nhw'n chwyddo ac yn crymu, ac mae'r stoma yn agor. Pan fyddan nhw'n colli dŵr maen nhw'n mynd yn llipa ac mae'r stoma yn cau. Fel arfer mae stomata ar agor mewn golau, fel y gall carbon deuocsid fynd i mewn ar gyfer ffotosynthesis, ac maen nhw'n cau yn y tywyllwch neu pan fydd y planhigyn yn brin o ddŵr. Os bydd planhigyn yn colli dŵr yn gyflymach nag y mae ei wreiddiau'n ei godi, mae ei gelloedd yn colli pwysau chwydd ac yn mynd yn llipa, ac mae'r planhigyn yn gwywo." },
      { type: "h", text: "Beth sy'n newid cyfradd trydarthiad" },
      {
        type: "list",
        items: [
          "Tymheredd uwch: anweddiad a thryledu cyflymach.",
          "Lleithder is: mae'r graddiant crynodiad mwy serth yn gwneud i anwedd dŵr adael yn gyflymach.",
          "Mwy o symudiad aer: mae gwynt yn cario anwedd dŵr i ffwrdd o'r ddeilen ac yn cadw'r graddiant yn serth.",
          "Dwyster golau uwch: mae mwy o stomata ar agor, felly mae mwy o ddŵr yn dianc.",
        ],
      },
      { type: "callout", tone: "warning", text: "Mae lleithder uwch yn arafu trydarthiad, oherwydd bod yr aer y tu allan i'r ddeilen eisoes yn dal llawer o anwedd dŵr. Mae myfyrwyr yn aml yn cael hyn y ffordd anghywir." },
      { type: "h", text: "Trawsleoli" },
      { type: "p", text: "Trawsleoli yw symud siwgrau toddedig, swcros yn bennaf, o'r dail lle maen nhw'n cael eu gwneud i weddill y planhigyn. Defnyddir y siwgrau ar gyfer resbiradaeth a thwf, neu cânt eu storio. Meinwe ffloem sy'n eu cario, a gallan nhw symud i fyny neu i lawr y planhigyn, i ble bynnag mae eu hangen." },
      { type: "callout", tone: "exam", text: "Gwybod y gwahaniaeth. Mae sylem yn cario dŵr i fyny i un cyfeiriad, o'r gwreiddiau i'r dail. Mae ffloem yn cario siwgrau i'r ddau gyfeiriad." },
      {
        type: "terms",
        items: [
          { id: "transpiration", term: "Trydarthiad", def: "Colli anwedd dŵr o blanhigyn, yn bennaf drwy stomata'r dail." },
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
