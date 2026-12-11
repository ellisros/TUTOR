import type { Lesson, Question, Topic } from "@/lib/content/types";
import { opts, t } from "../helpers";

// More AQA GCSE History (8145). Practice questions are written for TUTOR, not taken from
// official papers. Welsh text is a draft awaiting teacher review.

const AQA = "aqa-gcse-history";
const base = { subjectId: "history", cyStatus: "draft" as const };
const PERIOD = "Conflict and tension, 1918 to 1939";

const weimar: Lesson = {
  ...base,
  id: "hist-weimar",
  topicId: "hist-germany",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: PERIOD }],
  quiz: ["hist-9", "hist-10", "hist-11"],
  title: { en: "The Weimar Republic and its early problems", cy: "Gweriniaeth Weimar a'i phroblemau cynnar" },
  summary: {
    en: "How the Weimar Republic was set up, and why it faced revolt, invasion and hyperinflation by 1923.",
    cy: "Sut cafodd Gweriniaeth Weimar ei sefydlu, a pham y bu'n wynebu gwrthryfel, goresgyniad a gorchwyddiant erbyn 1923.",
  },
  body: {
    en: [
      { type: "p", text: "Germany lost the First World War, and Kaiser Wilhelm II abdicated on 9 November 1918. A new democratic government was set up, called the Weimar Republic after the town where its constitution was drawn up in 1919." },
      { type: "h", text: "The constitution" },
      { type: "list", items: ["Everyone over 20, including women, could vote.", "The Reichstag (parliament) was elected by proportional representation, which gave many small parties seats, so governments were weak coalitions.", "Article 48 let the President rule by decree in an emergency, without the Reichstag."] },
      { type: "h", text: "Early challenges" },
      { type: "list", items: ["Many Germans blamed the new government for signing the Treaty of Versailles. The politicians who signed it were called the 'November criminals'.", "Spartacist uprising (January 1919): a communist revolt in Berlin, put down by the Freikorps, groups of ex-soldiers.", "Kapp Putsch (March 1920): right-wing Freikorps took over Berlin. The government fled, but workers went on a general strike and the putsch collapsed.", "Occupation of the Ruhr (January 1923): Germany missed a reparations payment, so French and Belgian troops occupied the Ruhr, the industrial region. German workers went on strike, and the government printed money to pay them."] },
      { type: "h", text: "Hyperinflation" },
      { type: "p", text: "Printing money made the currency lose value. Prices rose very fast and by late 1923 a loaf of bread cost millions of marks. People on fixed incomes and with savings lost the most, because their savings became worthless. People with debts could pay them off easily." },
      { type: "h", text: "The Munich Putsch" },
      { type: "p", text: "In November 1923, Hitler and the Nazi Party tried to seize power in Munich. The attempt failed and Hitler was arrested. He was sentenced to five years in prison, but served less than a year, during which he wrote Mein Kampf." },
      { type: "callout", tone: "exam", text: "For a causes question, separate causes that came from the Treaty of Versailles from those that came from events in Germany, and judge which did more damage." },
      {
        type: "terms",
        items: [
          { id: "weimar", term: "Weimar Republic", def: "The democratic government of Germany from 1919 to 1933." },
          { id: "hyperinflation", term: "Hyperinflation", def: "Extremely rapid rises in prices, when money quickly loses its value." },
          { id: "freikorps", term: "Freikorps", def: "Groups of ex-soldiers who fought for the government or against it after 1918." },
          { id: "article-48", term: "Article 48", def: "A clause that let the President rule by decree in an emergency." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Collodd yr Almaen y Rhyfel Byd Cyntaf, a daeth y Kaiser Wilhelm II i ben ar 9 Tachwedd 1918. Sefydlwyd llywodraeth ddemocrataidd newydd, a elwid yn Weriniaeth Weimar ar ôl y dref lle lluniwyd ei chyfansoddiad yn 1919." },
      { type: "h", text: "Y cyfansoddiad" },
      { type: "list", items: ["Gallai pawb dros 20, gan gynnwys menywod, bleidleisio.", "Etholwyd y Reichstag (senedd) drwy gynrychiolaeth gyfrannol, a roddodd seddi i lawer o bleidiau bach, felly roedd llywodraethau yn glymbleidiau gwan.", "Roedd Erthygl 48 yn gadael i'r Arlywydd lywodraethu drwy ddeddfwriaeth mewn argyfwng, heb y Reichstag."] },
      { type: "h", text: "Heriau cynnar" },
      { type: "list", items: ["Roedd llawer o Almaenwyr yn beio'r llywodraeth newydd am lofnodi Cytundeb Versailles. Galwyd y gwleidyddion a'i llofnododd yn 'droseddwyr Tachwedd'.", "Gwrthryfel y Spartacistiaid (Ionawr 1919): gwrthryfel comiwnyddol yn Berlin, a roddwyd i lawr gan y Freikorps, grwpiau o gyn-filwyr.", "Putsch Kapp (Mawrth 1920): cymerodd y Freikorps asgell dde reolaeth ar Berlin. Ffodd y llywodraeth, ond aeth gweithwyr ar streic gyffredinol a chwympodd y putsch.", "Meddiannu'r Ruhr (Ionawr 1923): methodd yr Almaen daliad iawndal, felly meddiannodd milwyr Ffrengig a Belgaidd y Ruhr, y rhanbarth diwydiannol. Aeth gweithwyr Almaenig ar streic, ac argraffodd y llywodraeth arian i'w talu."] },
      { type: "h", text: "Gorchwyddiant" },
      { type: "p", text: "Gwnaeth argraffu arian i'r arian cyfred golli gwerth. Cododd prisiau'n gyflym iawn ac erbyn diwedd 1923 roedd torth o fara yn costio miliynau o farciau. Pobl ag incwm penodol a chynilion a gollodd fwyaf, oherwydd bod eu cynilion yn ddiwerth. Gallai pobl â dyledion eu talu'n hawdd." },
      { type: "h", text: "Putsch Munich" },
      { type: "p", text: "Ym Mis Tachwedd 1923, ceisiodd Hitler a'r Blaid Natsïaidd gipio grym ym Munich. Methodd y cais a chafodd Hitler ei arestio. Dedfrydwyd ef i bum mlynedd yn y carchar, ond gwasanaethodd lai na blwyddyn, pan ysgrifennodd Mein Kampf." },
      { type: "callout", tone: "exam", text: "Ar gyfer cwestiwn achosion, gwahanwch achosion a ddaeth o Gytundeb Versailles oddi wrth rai a ddaeth o ddigwyddiadau yn yr Almaen, a barnwch pa rai wnaeth y niwed mwyaf." },
      {
        type: "terms",
        items: [
          { id: "weimar", term: "Gweriniaeth Weimar", def: "Llywodraeth ddemocrataidd yr Almaen o 1919 i 1933." },
          { id: "hyperinflation", term: "Gorchwyddiant", def: "Codiadau prisiau eithriadol o gyflym, pan fydd arian yn colli ei werth yn gyflym." },
          { id: "freikorps", term: "Freikorps", def: "Grwpiau o gyn-filwyr a ymladdodd dros y llywodraeth neu yn ei herbyn ar ôl 1918." },
          { id: "article-48", term: "Erthygl 48", def: "Cymal a oedd yn gadael i'r Arlywydd lywodraethu drwy ddeddfwriaeth mewn argyfwng." },
        ],
      },
    ],
  },
};

const stresemann: Lesson = {
  ...base,
  id: "hist-stresemann",
  topicId: "hist-germany",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: PERIOD }],
  quiz: ["hist-12", "hist-13", "hist-14"],
  title: { en: "Stresemann, recovery and the Locarno agreements", cy: "Stresemann, adferiad a chytundebau Locarno" },
  summary: {
    en: "How Germany recovered economically and returned to international politics between 1923 and 1929.",
    cy: "Sut adferodd yr Almaen yn economaidd a dychwelyd i wleidyddiaeth ryngwladol rhwng 1923 a 1929.",
  },
  body: {
    en: [
      { type: "p", text: "Gustav Stresemann became Chancellor in August 1923 and then Foreign Minister until his death in 1929. He is the main figure of Germany's recovery." },
      { type: "h", text: "Economic recovery" },
      { type: "list", items: ["November 1923: the old, worthless currency was replaced by a new one, the Rentenmark, and money printing was cut back. This ended hyperinflation.", "1924, the Dawes Plan: the USA lent Germany money, which helped rebuild industry. The reparations payments were also rescheduled so Germany could manage them.", "1929, the Young Plan: reparations were reduced and given a longer time to pay."] },
      { type: "p", text: "The recovery depended on American loans. This was a weakness, because it left Germany exposed if the USA stopped lending." },
      { type: "h", text: "Foreign policy" },
      { type: "list", items: ["Locarno Pact (1925): Germany, France and Belgium agreed to accept their joint borders, and Britain and Italy acted as guarantors. It made Germany welcome again in Europe, but Germany did not accept its eastern borders.", "League of Nations (1926): Germany was allowed to join, and given a permanent seat on the Council.", "Kellogg-Briand Pact (1928): many countries, including Germany, agreed not to use war to solve disputes."] },
      { type: "h", text: "Society and culture" },
      { type: "p", text: "In the 'golden years', art, film, theatre and architecture flourished in Berlin. Extremist parties, including the Nazis, won few votes: the Nazis had only 12 seats in 1928. But many Germans, especially on the right, still hated the Republic." },
      { type: "callout", tone: "exam", text: "A strong answer on 'recovery' says why it was fragile: it relied on American loans, and many Germans still opposed the Republic." },
      {
        type: "terms",
        items: [
          { id: "rentenmark", term: "Rentenmark", def: "The new German currency introduced in November 1923 to end hyperinflation." },
          { id: "dawes-plan", term: "Dawes Plan", def: "The 1924 agreement that gave Germany American loans and rescheduled reparations." },
          { id: "locarno", term: "Locarno Pact", def: "The 1925 agreement in which Germany accepted its western borders." },
          { id: "guarantor", term: "Guarantor", def: "A country that promises to enforce an agreement." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Daeth Gustav Stresemann yn Ganghellor ym Mis Awst 1923 ac yna'n Weinidog Tramor tan ei farwolaeth yn 1929. Ef yw prif ffigur adferiad yr Almaen." },
      { type: "h", text: "Adferiad economaidd" },
      { type: "list", items: ["Tachwedd 1923: disodlwyd yr hen arian cyfred diwerth gan un newydd, y Rentenmark, a thorrwyd yn ôl ar argraffu arian. Daeth hyn â gorchwyddiant i ben.", "1924, Cynllun Dawes: benthycodd yr UDA arian i'r Almaen, a helpodd i ailadeiladu diwydiant. Cafodd y taliadau iawndal eu haildrefnu hefyd fel y gallai'r Almaen eu rheoli.", "1929, Cynllun Young: lleihawyd yr iawndal a rhoddwyd mwy o amser i'w dalu."] },
      { type: "p", text: "Roedd yr adferiad yn dibynnu ar fenthyciadau Americanaidd. Roedd hyn yn wendid, oherwydd ei fod yn gadael yr Almaen yn agored pe bai'r UDA yn rhoi'r gorau i fenthyca." },
      { type: "h", text: "Polisi tramor" },
      { type: "list", items: ["Cytundeb Locarno (1925): cytunodd yr Almaen, Ffrainc a Gwlad Belg i dderbyn eu ffiniau a rennir, ac roedd Prydain a'r Eidal yn gwarantu. Gwnaeth yr Almaen yn groesawgar yn Ewrop eto, ond ni dderbyniodd yr Almaen ei ffiniau dwyreiniol.", "Cynghrair y Cenhedloedd (1926): caniatawyd i'r Almaen ymuno, a rhoddwyd sedd barhaol iddi ar y Cyngor.", "Cytundeb Kellogg-Briand (1928): cytunodd llawer o wledydd, gan gynnwys yr Almaen, i beidio â defnyddio rhyfel i ddatrys anghydfodau."] },
      { type: "h", text: "Cymdeithas a diwylliant" },
      { type: "p", text: "Yn y 'blynyddoedd aur', ffynnodd celf, ffilm, theatr a phensaernïaeth yn Berlin. Enillodd pleidiau eithafol, gan gynnwys y Natsïaid, ychydig o bleidleisiau: dim ond 12 sedd oedd gan y Natsïaid yn 1928. Ond roedd llawer o Almaenwyr, yn enwedig ar y dde, yn dal i gasáu'r Weriniaeth." },
      { type: "callout", tone: "exam", text: "Mae ateb cryf ar 'adferiad' yn dweud pam roedd yn fregus: roedd yn dibynnu ar fenthyciadau Americanaidd, ac roedd llawer o Almaenwyr yn dal i wrthwynebu'r Weriniaeth." },
      {
        type: "terms",
        items: [
          { id: "rentenmark", term: "Rentenmark", def: "Yr arian cyfred Almaenig newydd a gyflwynwyd ym Mis Tachwedd 1923 i ddod â gorchwyddiant i ben." },
          { id: "dawes-plan", term: "Cynllun Dawes", def: "Cytundeb 1924 a roddodd fenthyciadau Americanaidd i'r Almaen ac a aildrefnodd iawndal." },
          { id: "locarno", term: "Cytundeb Locarno", def: "Cytundeb 1925 lle derbyniodd yr Almaen ei ffiniau gorllewinol." },
          { id: "guarantor", term: "Gwarantwr", def: "Gwlad sy'n addo gorfodi cytundeb." },
        ],
      },
    ],
  },
};

const hitlerRise: Lesson = {
  ...base,
  id: "hist-hitler-rise",
  topicId: "hist-germany",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: PERIOD }],
  quiz: ["hist-15", "hist-16", "hist-17"],
  title: { en: "The Depression and Hitler's rise to power", cy: "Y Dirwasgiad a chynnydd Hitler i rym" },
  summary: {
    en: "How the Wall Street Crash helped the Nazis, and how Hitler became Chancellor in January 1933.",
    cy: "Sut helpodd Cwymp Wall Street y Natsïaid, a sut daeth Hitler yn Ganghellor ym Mis Ionawr 1933.",
  },
  body: {
    en: [
      { type: "p", text: "After the failed Munich Putsch, Hitler changed tactics. He decided to win power through elections, while keeping the paramilitary SA, a force of street fighters. In the late 1920s this brought few votes." },
      { type: "h", text: "The Wall Street Crash" },
      { type: "p", text: "In October 1929 the American stock market crashed. US banks demanded their loans back from Germany, and German businesses closed. By 1932 about 6 million Germans were unemployed." },
      { type: "h", text: "Why people voted Nazi" },
      { type: "list", items: ["Many people were desperate. The Nazis promised jobs and an end to the 'shame' of Versailles.", "Hitler was a powerful speaker, and Nazi propaganda, led by Joseph Goebbels, used posters, rallies and film.", "The Nazis blamed communists and Jews for Germany's problems, and appealed to nationalists.", "Businessmen and farmers feared communism, and saw the Nazis as a barrier against it.", "The Weimar government seemed unable to cope, and Chancellor Brüning's spending cuts made hardship worse."] },
      { type: "p", text: "The Nazi vote grew from 2.6% in 1928 to 37.3% in July 1932, making the Nazis the largest party in the Reichstag, although they never won a majority in a free election." },
      { type: "h", text: "Becoming Chancellor" },
      { type: "p", text: "No party could form a stable government. Conservative politicians, including Franz von Papen, believed they could control Hitler. They persuaded President Hindenburg to appoint Hitler as Chancellor on 30 January 1933. Only three of the eleven cabinet posts went to Nazis, and von Papen was Vice-Chancellor." },
      { type: "callout", tone: "tip", text: "A balanced answer notes that the Depression created the conditions, but Hitler's own appeal and the actions of other politicians were needed to put him in power." },
      {
        type: "terms",
        items: [
          { id: "wall-street-crash", term: "Wall Street Crash", def: "The collapse of the American stock market in October 1929." },
          { id: "sa", term: "SA", def: "The Nazi paramilitary force known as the Brownshirts, or Stormtroopers." },
          { id: "propaganda", term: "Propaganda", def: "Information used to persuade people, often misleading or one-sided." },
          { id: "chancellor", term: "Chancellor", def: "The head of the German government." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Ar ôl Putsch Munich a fethodd, newidiodd Hitler dacteg. Penderfynodd ennill grym drwy etholiadau, gan gadw'r SA parafilwrol, grym o ymladdwyr stryd. Yn y 1920au hwyr, ychydig o bleidleisiau a ddaeth â hyn." },
      { type: "h", text: "Cwymp Wall Street" },
      { type: "p", text: "Ym Mis Hydref 1929 cwympodd marchnad stoc America. Mynnodd banciau'r UDA eu benthyciadau yn ôl gan yr Almaen, a chaeodd busnesau Almaenig. Erbyn 1932 roedd tua 6 miliwn o Almaenwyr yn ddi-waith." },
      { type: "h", text: "Pam bleidleisiodd pobl dros y Natsïaid" },
      { type: "list", items: ["Roedd llawer o bobl yn anobeithiol. Addawodd y Natsïaid swyddi a diwedd ar 'gywilydd' Versailles.", "Roedd Hitler yn siaradwr pwerus, ac roedd propaganda'r Natsïaid, dan arweiniad Joseph Goebbels, yn defnyddio posteri, rali a ffilm.", "Beiodd y Natsïaid gomiwnyddion ac Iddewon am broblemau'r Almaen, ac apelio at genedlaetholwyr.", "Roedd dynion busnes a ffermwyr yn ofni comiwnyddiaeth, ac yn gweld y Natsïaid fel rhwystr yn ei herbyn.", "Roedd llywodraeth Weimar yn ymddangos yn analluog i ymdopi, ac roedd toriadau gwariant y Canghellor Brüning yn gwneud caledi'n waeth."] },
      { type: "p", text: "Tyfodd pleidlais y Natsïaid o 2.6% yn 1928 i 37.3% ym Mis Gorffennaf 1932, gan wneud y Natsïaid y blaid fwyaf yn y Reichstag, er na wnaethon nhw ennill mwyafrif mewn etholiad rhydd erioed." },
      { type: "h", text: "Dod yn Ganghellor" },
      { type: "p", text: "Ni allai unrhyw blaid ffurfio llywodraeth sefydlog. Credai gwleidyddion ceidwadol, gan gynnwys Franz von Papen, y gallen nhw reoli Hitler. Perswadion nhw'r Arlywydd Hindenburg i benodi Hitler yn Ganghellor ar 30 Ionawr 1933. Dim ond tair o'r un ar ddeg o swyddi'r cabinet a aeth i Natsïaid, ac roedd von Papen yn Is-ganghellor." },
      { type: "callout", tone: "tip", text: "Mae ateb cytbwys yn nodi bod y Dirwasgiad wedi creu'r amodau, ond roedd angen apêl Hitler ei hun a gweithredoedd gwleidyddion eraill i'w roi mewn grym." },
      {
        type: "terms",
        items: [
          { id: "wall-street-crash", term: "Cwymp Wall Street", def: "Cwymp marchnad stoc America ym Mis Hydref 1929." },
          { id: "sa", term: "SA", def: "Grym parafilwrol y Natsïaid a elwir yn Grysau Brown, neu'n Stormfilwyr." },
          { id: "propaganda", term: "Propaganda", def: "Gwybodaeth a ddefnyddir i berswadio pobl, yn aml yn gamarweiniol neu'n unochrog." },
          { id: "chancellor", term: "Canghellor", def: "Pennaeth llywodraeth yr Almaen." },
        ],
      },
    ],
  },
};

const dictatorship: Lesson = {
  ...base,
  id: "hist-nazi-dictatorship",
  topicId: "hist-germany",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: PERIOD }],
  quiz: ["hist-18", "hist-19", "hist-20"],
  title: { en: "Creating a Nazi dictatorship, 1933 to 1934", cy: "Creu unbennaeth Natsïaidd, 1933 i 1934" },
  summary: {
    en: "The Reichstag Fire, the Enabling Act, removing opponents, and Hitler becoming Führer.",
    cy: "Tân y Reichstag, y Ddeddf Alluogi, cael gwared ar wrthwynebwyr, a Hitler yn dod yn Führer.",
  },
  body: {
    en: [
      { type: "p", text: "Hitler became Chancellor in January 1933, but he did not have total power. Within 18 months, he had made himself dictator." },
      { type: "h", text: "The Reichstag Fire" },
      { type: "p", text: "On 27 February 1933 the Reichstag building burned down. A Dutch communist, Marinus van der Lubbe, was arrested. Hitler said it was the start of a communist uprising. He persuaded Hindenburg to sign a decree that suspended civil rights, and thousands of communists were arrested." },
      { type: "h", text: "The Enabling Act" },
      { type: "p", text: "In the March 1933 election the Nazis won 43.9%, still not a majority. Hitler wanted the Enabling Act, which needed a two-thirds majority in the Reichstag, to let him make laws without the Reichstag for four years. The communists were banned or in prison, SA men surrounded the building, and the Centre Party voted in favour. It passed on 23 March 1933." },
      { type: "h", text: "Removing opposition" },
      { type: "list", items: ["Trade unions were banned in May 1933, and replaced with the German Labour Front.", "Other political parties were banned, and by July 1933 Germany was a one-party state.", "The Gestapo (secret police) and the SS spied on and arrested opponents. Early concentration camps, such as Dachau, held political prisoners."] },
      { type: "h", text: "The Night of the Long Knives" },
      { type: "p", text: "The SA, led by Ernst Röhm, had millions of members and wanted to take over the army. The army generals feared this. On 30 June 1934 Hitler had Röhm and other SA leaders murdered by the SS, along with some other opponents. At least 85 people died." },
      { type: "h", text: "Führer" },
      { type: "p", text: "President Hindenburg died on 2 August 1934. Hitler combined the offices of Chancellor and President and called himself Führer (leader). The army swore an oath of loyalty to him personally, so he had control of Germany." },
      { type: "callout", tone: "exam", text: "Put the events in order and show how each one built on the one before. The Reichstag Fire gave the excuse, the Enabling Act gave the power, and the Night of the Long Knives removed a rival." },
      {
        type: "terms",
        items: [
          { id: "enabling-act", term: "Enabling Act", def: "The 1933 law that let Hitler make laws without the Reichstag." },
          { id: "gestapo", term: "Gestapo", def: "The Nazi secret police." },
          { id: "ss", term: "SS", def: "Hitler's elite guard, who ran the police state and the camps." },
          { id: "fuhrer", term: "Führer", def: "Leader. The title Hitler took in 1934." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Daeth Hitler yn Ganghellor ym Mis Ionawr 1933, ond nid oedd ganddo rym llwyr. O fewn 18 mis, roedd wedi gwneud ei hun yn unben." },
      { type: "h", text: "Tân y Reichstag" },
      { type: "p", text: "Ar 27 Chwefror 1933 llosgodd adeilad y Reichstag. Arestiwyd comiwnydd o'r Iseldiroedd, Marinus van der Lubbe. Dywedodd Hitler mai dyma ddechrau gwrthryfel comiwnyddol. Perswadiodd Hindenburg i lofnodi archddyfarniad a ataliodd hawliau sifil, a chafodd miloedd o gomiwnyddion eu harestio." },
      { type: "h", text: "Y Ddeddf Alluogi" },
      { type: "p", text: "Yn etholiad Mawrth 1933 enillodd y Natsïaid 43.9%, dal heb fwyafrif. Roedd Hitler eisiau'r Ddeddf Alluogi, a oedd angen mwyafrif o ddwy ran o dair yn y Reichstag, i adael iddo wneud deddfau heb y Reichstag am bedair blynedd. Cafodd y comiwnyddion eu gwahardd neu eu carcharu, amgylchynodd dynion yr SA yr adeilad, a phleidleisiodd y Blaid Ganol o'i phlaid. Pasiodd ar 23 Mawrth 1933." },
      { type: "h", text: "Cael gwared ar wrthwynebiad" },
      { type: "list", items: ["Gwaharddwyd undebau llafur ym Mis Mai 1933, a'u disodli gan Ffrynt Llafur yr Almaen.", "Gwaharddwyd pleidiau gwleidyddol eraill, ac erbyn Gorffennaf 1933 roedd yr Almaen yn wladwriaeth un blaid.", "Roedd y Gestapo (yr heddlu cudd) a'r SS yn ysbïo ar wrthwynebwyr ac yn eu harestio. Roedd gwersylloedd crynhoi cynnar, fel Dachau, yn dal carcharorion gwleidyddol."] },
      { type: "h", text: "Noson y Cyllyll Hirion" },
      { type: "p", text: "Roedd gan yr SA, dan arweiniad Ernst Röhm, filiynau o aelodau ac roedd eisiau cymryd drosodd y fyddin. Roedd cadfridogion y fyddin yn ofni hyn. Ar 30 Mehefin 1934 gwnaeth Hitler i'r SS lofruddio Röhm ac arweinwyr eraill yr SA, ynghyd â rhai gwrthwynebwyr eraill. Bu farw o leiaf 85 o bobl." },
      { type: "h", text: "Führer" },
      { type: "p", text: "Bu farw'r Arlywydd Hindenburg ar 2 Awst 1934. Cyfunodd Hitler swyddi Canghellor ac Arlywydd a galwodd ei hun yn Führer (arweinydd). Tyngodd y fyddin lw teyrngarwch iddo'n bersonol, felly roedd ganddo reolaeth ar yr Almaen." },
      { type: "callout", tone: "exam", text: "Rhowch y digwyddiadau yn eu trefn a dangoswch sut adeiladodd pob un ar yr un cyn. Rhoddodd Tân y Reichstag yr esgus, rhoddodd y Ddeddf Alluogi y grym, a chafodd Noson y Cyllyll Hirion wared ar wrthwynebydd." },
      {
        type: "terms",
        items: [
          { id: "enabling-act", term: "Y Ddeddf Alluogi", def: "Deddf 1933 a oedd yn gadael i Hitler wneud deddfau heb y Reichstag." },
          { id: "gestapo", term: "Gestapo", def: "Heddlu cudd y Natsïaid." },
          { id: "ss", term: "SS", def: "Gwarchodlu elitaidd Hitler, a oedd yn rhedeg y wladwriaeth heddlu a'r gwersylloedd." },
          { id: "fuhrer", term: "Führer", def: "Arweinydd. Y teitl a gymerodd Hitler yn 1934." },
        ],
      },
    ],
  },
};

const foreign: Lesson = {
  ...base,
  id: "hist-hitler-foreign",
  topicId: "hist-conflict",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: PERIOD }],
  quiz: ["hist-21", "hist-22", "hist-23"],
  title: { en: "Hitler's foreign policy, 1933 to 1938", cy: "Polisi tramor Hitler, 1933 i 1938" },
  summary: {
    en: "Hitler's aims and the steps he took to break the Treaty of Versailles.",
    cy: "Nodau Hitler a'r camau a gymerodd i dorri Cytundeb Versailles.",
  },
  body: {
    en: [
      { type: "p", text: "Hitler wanted to overturn the Treaty of Versailles, rebuild Germany's armed forces, unite all German-speaking peoples in one country, and win Lebensraum (living space) in the east for the German people." },
      { type: "h", text: "Leaving the international order" },
      { type: "p", text: "In October 1933 Germany walked out of the Disarmament Conference and left the League of Nations. Hitler wanted freedom to rearm." },
      { type: "h", text: "Rearmament" },
      { type: "list", items: ["Rearmament was done in secret at first, then announced openly in March 1935, along with conscription. Germany had an air force (the Luftwaffe) and a large army, all of which broke the Treaty of Versailles.", "The Anglo-German Naval Agreement (June 1935) let Germany build a navy up to 35% of the size of Britain's. Britain had agreed to a breach of Versailles, without consulting France or Italy."] },
      { type: "h", text: "The Rhineland" },
      { type: "p", text: "In March 1936 Hitler sent troops into the Rhineland, an area next to France that had been demilitarised by the Treaty of Versailles. It was a gamble, because the German army was not ready to fight. France and Britain did nothing to stop it. Many people in Britain felt Germany was only taking back its own land." },
      { type: "h", text: "Alliances" },
      { type: "p", text: "In 1936 Germany and Italy formed the Rome-Berlin Axis, and Germany signed the Anti-Comintern Pact with Japan. Germany and Italy also helped General Franco in the Spanish Civil War, which let the German forces test their weapons." },
      { type: "h", text: "Anschluss" },
      { type: "p", text: "Union with Austria was banned by Versailles, but Hitler was Austrian-born. In March 1938 German troops entered Austria. A vote held afterwards showed overwhelming support, although it was not free. The Anschluss made Germany bigger and stronger. Britain and France protested but took no action." },
      { type: "callout", tone: "exam", text: "Each step tested how far Hitler could go. His success each time made him bolder. Say this in an explanation question." },
      {
        type: "terms",
        items: [
          { id: "lebensraum", term: "Lebensraum", def: "'Living space'. Hitler's aim to take land in the east for Germans." },
          { id: "rearmament", term: "Rearmament", def: "Building up a country's armed forces and weapons." },
          { id: "anschluss", term: "Anschluss", def: "The union of Germany and Austria in 1938." },
          { id: "axis", term: "Axis", def: "The alliance between Germany and Italy from 1936." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Roedd Hitler eisiau dymchwel Cytundeb Versailles, ailadeiladu lluoedd arfog yr Almaen, uno pob un o'r bobl sy'n siarad Almaeneg mewn un wlad, ac ennill Lebensraum (lle byw) yn y dwyrain i'r bobl Almaenig." },
      { type: "h", text: "Gadael y drefn ryngwladol" },
      { type: "p", text: "Ym Mis Hydref 1933 cerddodd yr Almaen allan o'r Gynhadledd Ddiarfogi a gadael Cynghrair y Cenhedloedd. Roedd Hitler eisiau rhyddid i ailarfogi." },
      { type: "h", text: "Ailarfogi" },
      { type: "list", items: ["Gwnaed ailarfogi yn gyfrinachol i ddechrau, yna'i gyhoeddi'n agored ym Mis Mawrth 1935, ynghyd â gorfodaeth filwrol. Roedd gan yr Almaen awyrlu (y Luftwaffe) a byddin fawr, a oedd i gyd yn torri Cytundeb Versailles.", "Roedd Cytundeb Llynges Eingl-Almaenig (Mehefin 1935) yn gadael i'r Almaen adeiladu llynges hyd at 35% o faint un Prydain. Roedd Prydain wedi cytuno i dorri Versailles, heb ymgynghori â Ffrainc na'r Eidal."] },
      { type: "h", text: "Y Rheindir" },
      { type: "p", text: "Ym Mis Mawrth 1936 anfonodd Hitler filwyr i mewn i'r Rheindir, ardal ger Ffrainc a oedd wedi'i dadfilitareiddio gan Gytundeb Versailles. Roedd yn gambl, oherwydd nad oedd byddin yr Almaen yn barod i ymladd. Wnaeth Ffrainc a Phrydain ddim i'w atal. Teimlai llawer o bobl ym Mhrydain mai dim ond cymryd ei thir ei hun yn ôl oedd yr Almaen." },
      { type: "h", text: "Cynghreiriau" },
      { type: "p", text: "Yn 1936 ffurfiodd yr Almaen a'r Eidal Echel Rhufain-Berlin, a llofnododd yr Almaen y Cytundeb Gwrth-Comintern gyda Japan. Helpodd yr Almaen a'r Eidal y Cadfridog Franco yn Rhyfel Cartref Sbaen hefyd, a adawodd i'r lluoedd Almaenig brofi eu harfau." },
      { type: "h", text: "Anschluss" },
      { type: "p", text: "Gwaharddwyd undeb ag Awstria gan Versailles, ond cafodd Hitler ei eni yn Awstria. Ym Mis Mawrth 1938 aeth milwyr Almaenig i mewn i Awstria. Dangosodd pleidlais a gynhaliwyd wedyn gefnogaeth aruthrol, er nad oedd yn rhydd. Gwnaeth yr Anschluss yr Almaen yn fwy ac yn gryfach. Protestiodd Prydain a Ffrainc ond ni chymeron nhw unrhyw gamau." },
      { type: "callout", tone: "exam", text: "Roedd pob cam yn profi pa mor bell y gallai Hitler fynd. Roedd ei lwyddiant bob tro yn ei wneud yn fwy hyderus. Dywedwch hyn mewn cwestiwn esbonio." },
      {
        type: "terms",
        items: [
          { id: "lebensraum", term: "Lebensraum", def: "'Lle byw'. Nod Hitler o gymryd tir yn y dwyrain i Almaenwyr." },
          { id: "rearmament", term: "Ailarfogi", def: "Adeiladu lluoedd arfog ac arfau gwlad." },
          { id: "anschluss", term: "Anschluss", def: "Undeb yr Almaen ac Awstria yn 1938." },
          { id: "axis", term: "Echel", def: "Y gynghrair rhwng yr Almaen a'r Eidal o 1936." },
        ],
      },
    ],
  },
};

const appeasement: Lesson = {
  ...base,
  id: "hist-appeasement",
  topicId: "hist-conflict",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: PERIOD }],
  quiz: ["hist-24", "hist-25", "hist-26"],
  title: { en: "Appeasement and the Munich Agreement", cy: "Dyhuddo a Chytundeb Munich" },
  summary: {
    en: "Why Britain and France gave way to Hitler, the Sudeten crisis, and the occupation of Czechoslovakia.",
    cy: "Pam y rhoddodd Prydain a Ffrainc ffordd i Hitler, argyfwng y Sudeten, a meddiannu Tsiecoslofacia.",
  },
  body: {
    en: [
      { type: "p", text: "Appeasement was the policy of giving way to a dictator's demands, to avoid war. Britain's Prime Minister Neville Chamberlain, who took office in 1937, followed it most actively." },
      { type: "h", text: "Why appease?" },
      { type: "list", items: ["Fear of another war: the First World War had killed millions, and memories were fresh.", "Many British people thought the Treaty of Versailles was too harsh, so Germany had a fair case.", "Britain's armed forces were not ready, and the Depression had limited spending on them.", "Many feared communism more than fascism, and saw a strong Germany as a barrier against the USSR.", "Britain's empire was under pressure, and Britain did not want conflict in Europe."] },
      { type: "h", text: "The Sudetenland" },
      { type: "p", text: "The Sudetenland was a border region of Czechoslovakia that had about three million German speakers. Hitler demanded that it be given to Germany. Chamberlain flew to Germany three times in September 1938 to talk to Hitler." },
      { type: "h", text: "The Munich Agreement" },
      { type: "p", text: "On 29 to 30 September 1938 Britain, France, Italy and Germany met in Munich. They agreed that Germany could take the Sudetenland. The Czechs, who were not invited, were told to accept it. Chamberlain returned home to cheering crowds and said he had brought 'peace for our time'. Hitler promised he had no further territorial claims in Europe." },
      { type: "h", text: "The end of appeasement" },
      { type: "p", text: "In March 1939 Hitler broke the promise and occupied the rest of Czechoslovakia. This was not an area with a German majority, so he could not claim it was about German unification. Britain and France now realised that Hitler could not be trusted, and abandoned appeasement. They promised to defend Poland if Germany attacked it, and began to speed up rearmament." },
      { type: "callout", tone: "exam", text: "Judge appeasement in context. At the time many people supported it. Critics, such as Churchill, argued it gave Hitler time and confidence to grow stronger." },
      {
        type: "terms",
        items: [
          { id: "appeasement", term: "Appeasement", def: "Giving in to a country's demands in order to avoid conflict." },
          { id: "sudetenland", term: "Sudetenland", def: "A region of Czechoslovakia with a large German-speaking population." },
          { id: "munich-agreement", term: "Munich Agreement", def: "The September 1938 deal that gave the Sudetenland to Germany." },
          { id: "guarantee", term: "Guarantee", def: "A promise to defend another country if it is attacked." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Dyhuddo oedd y polisi o roi ffordd i ofynion unben, er mwyn osgoi rhyfel. Prif Weinidog Prydain Neville Chamberlain, a ddaeth i'w swydd yn 1937, a'i dilynodd fwyaf gweithredol." },
      { type: "h", text: "Pam dyhuddo?" },
      { type: "list", items: ["Ofn rhyfel arall: roedd y Rhyfel Byd Cyntaf wedi lladd miliynau, ac roedd atgofion yn ffres.", "Roedd llawer o bobl Prydain yn meddwl bod Cytundeb Versailles yn rhy llym, felly roedd gan yr Almaen achos teg.", "Doedd lluoedd arfog Prydain ddim yn barod, ac roedd y Dirwasgiad wedi cyfyngu ar wario arnyn nhw.", "Roedd llawer yn ofni comiwnyddiaeth yn fwy na ffasgaeth, ac yn gweld Almaen gref fel rhwystr yn erbyn yr Undeb Sofietaidd.", "Roedd ymerodraeth Prydain dan bwysau, ac nid oedd Prydain eisiau gwrthdaro yn Ewrop."] },
      { type: "h", text: "Y Sudetenland" },
      { type: "p", text: "Rhanbarth ar y ffin yn Nhsiecoslofacia oedd y Sudetenland a oedd â thua thair miliwn o siaradwyr Almaeneg. Mynnodd Hitler ei fod yn cael ei roi i'r Almaen. Hedfanodd Chamberlain i'r Almaen dair gwaith ym Mis Medi 1938 i siarad â Hitler." },
      { type: "h", text: "Cytundeb Munich" },
      { type: "p", text: "Ar 29 i 30 Medi 1938 cyfarfu Prydain, Ffrainc, yr Eidal a'r Almaen ym Munich. Cytunon nhw y gallai'r Almaen gymryd y Sudetenland. Dywedwyd wrth y Tsieciaid, nad oedden nhw wedi'u gwahodd, i'w dderbyn. Dychwelodd Chamberlain adref at dorfeydd oedd yn bloeddio a dywedodd ei fod wedi dod â 'heddwch i'n hoes'. Addawodd Hitler nad oedd ganddo ragor o hawliadau tiriogaethol yn Ewrop." },
      { type: "h", text: "Diwedd dyhuddo" },
      { type: "p", text: "Ym Mis Mawrth 1939 torrodd Hitler yr addewid a meddiannu gweddill Tsiecoslofacia. Nid oedd hon yn ardal â mwyafrif Almaenig, felly ni allai honni ei fod yn ymwneud ag uno'r Almaenwyr. Sylweddolodd Prydain a Ffrainc nawr na ellid ymddiried yn Hitler, a rhoddon nhw'r gorau i ddyhuddo. Addawon nhw amddiffyn Gwlad Pwyl pe bai'r Almaen yn ymosod arni, a dechreuon nhw gyflymu ailarfogi." },
      { type: "callout", tone: "exam", text: "Barnwch ddyhuddo yn ei gyd-destun. Ar y pryd roedd llawer o bobl yn ei gefnogi. Dadleuodd beirniaid, fel Churchill, ei fod wedi rhoi amser a hyder i Hitler dyfu'n gryfach." },
      {
        type: "terms",
        items: [
          { id: "appeasement", term: "Dyhuddo", def: "Ildio i ofynion gwlad er mwyn osgoi gwrthdaro." },
          { id: "sudetenland", term: "Sudetenland", def: "Rhanbarth yn Nhsiecoslofacia â phoblogaeth fawr o siaradwyr Almaeneg." },
          { id: "munich-agreement", term: "Cytundeb Munich", def: "Cytundeb Medi 1938 a roddodd y Sudetenland i'r Almaen." },
          { id: "guarantee", term: "Gwarant", def: "Addewid i amddiffyn gwlad arall os ymosodir arni." },
        ],
      },
    ],
  },
};

const outbreak: Lesson = {
  ...base,
  id: "hist-ww2-outbreak",
  topicId: "hist-conflict",
  minutes: 10,
  specRefs: [{ qualificationId: AQA, ref: PERIOD }],
  quiz: ["hist-27", "hist-28", "hist-29"],
  title: { en: "The Nazi-Soviet Pact and the outbreak of war", cy: "Cytundeb Natsïaidd-Sofietaidd a dechrau'r rhyfel" },
  summary: {
    en: "The final crisis over Poland, the Nazi-Soviet Pact, and why war began in September 1939.",
    cy: "Yr argyfwng olaf dros Wlad Pwyl, y Cytundeb Natsïaidd-Sofietaidd, a pham y dechreuodd y rhyfel ym Mis Medi 1939.",
  },
  body: {
    en: [
      { type: "p", text: "After taking the rest of Czechoslovakia, Hitler turned to Poland. He wanted the Polish Corridor and the port of Danzig, which Versailles had taken from Germany." },
      { type: "h", text: "Guarantees to Poland" },
      { type: "p", text: "In March 1939 Britain and France promised to defend Poland if it was attacked. They wanted an alliance with the Soviet Union too, but the talks in the summer of 1939 went slowly. Stalin distrusted Britain and France, who had left the USSR out of the Munich talks, and Poland refused to let Soviet troops cross its land." },
      { type: "h", text: "The Nazi-Soviet Pact" },
      { type: "p", text: "On 23 August 1939 Germany and the USSR signed a non-aggression pact, promising not to attack each other. It had a secret clause to divide Poland between them. The pact shocked Europe, because Hitler and Stalin were enemies in ideology." },
      { type: "list", items: ["For Hitler: it meant that Germany would not have to fight a war on two fronts, and the USSR would not help Poland.", "For Stalin: it kept the USSR out of war for a time, gave him land in eastern Poland, and bought time to rearm."] },
      { type: "h", text: "The invasion of Poland" },
      { type: "p", text: "On 1 September 1939 Germany invaded Poland. Britain and France demanded that the troops withdraw. When Germany did not reply, Britain declared war on 3 September, followed by France that day. The Soviet Union invaded eastern Poland on 17 September." },
      { type: "h", text: "Why did war start?" },
      { type: "list", items: ["Hitler's aims of expansion, and his belief that Britain and France would not fight.", "The weaknesses of the Treaty of Versailles, and the failure of the League of Nations.", "The policy of appeasement, which Hitler may have taken as weakness.", "The Nazi-Soviet Pact, which removed the barrier to attacking Poland."] },
      { type: "callout", tone: "exam", text: "In a 'main reason' question, pick one cause, justify why it matters most, and explain how the others link to it." },
      {
        type: "terms",
        items: [
          { id: "non-aggression-pact", term: "Non-aggression pact", def: "An agreement between countries not to attack each other." },
          { id: "danzig", term: "Danzig", def: "A port city taken from Germany by the Treaty of Versailles." },
          { id: "two-front-war", term: "War on two fronts", def: "Fighting enemies on two sides at once, which stretches an army." },
          { id: "secret-clause", term: "Secret clause", def: "A part of an agreement that was not made public." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Ar ôl cymryd gweddill Tsiecoslofacia, trodd Hitler at Wlad Pwyl. Roedd eisiau Coridor Gwlad Pwyl a phorthladd Danzig, a oedd wedi'u cymryd oddi ar yr Almaen gan Versailles." },
      { type: "h", text: "Gwarantau i Wlad Pwyl" },
      { type: "p", text: "Ym Mis Mawrth 1939 addawodd Prydain a Ffrainc amddiffyn Gwlad Pwyl os ymosodid arni. Roedden nhw eisiau cynghrair gyda'r Undeb Sofietaidd hefyd, ond aeth y trafodaethau yn haf 1939 yn araf. Roedd Stalin yn anymddiriedus o Brydain a Ffrainc, a oedd wedi gadael yr Undeb Sofietaidd allan o drafodaethau Munich, a gwrthododd Gwlad Pwyl adael i filwyr Sofietaidd groesi ei thir." },
      { type: "h", text: "Y Cytundeb Natsïaidd-Sofietaidd" },
      { type: "p", text: "Ar 23 Awst 1939 llofnododd yr Almaen a'r Undeb Sofietaidd gytundeb peidio ag ymosod, gan addo peidio ag ymosod ar ei gilydd. Roedd ganddo gymal cyfrinachol i rannu Gwlad Pwyl rhyngddyn nhw. Syfrdanodd y cytundeb Ewrop, oherwydd bod Hitler a Stalin yn elynion o ran ideoleg." },
      { type: "list", items: ["I Hitler: roedd yn golygu na fyddai'n rhaid i'r Almaen ymladd rhyfel ar ddau ffrynt, ac na fyddai'r Undeb Sofietaidd yn helpu Gwlad Pwyl.", "I Stalin: cadwodd yr Undeb Sofietaidd allan o ryfel am gyfnod, rhoddodd dir iddo yn nwyrain Gwlad Pwyl, a phrynodd amser i ailarfogi."] },
      { type: "h", text: "Goresgyn Gwlad Pwyl" },
      { type: "p", text: "Ar 1 Medi 1939 goresgynnodd yr Almaen Wlad Pwyl. Mynnodd Prydain a Ffrainc fod y milwyr yn tynnu'n ôl. Pan na atebodd yr Almaen, datganodd Prydain ryfel ar 3 Medi, a dilynodd Ffrainc y diwrnod hwnnw. Goresgynnodd yr Undeb Sofietaidd ddwyrain Gwlad Pwyl ar 17 Medi." },
      { type: "h", text: "Pam dechreuodd y rhyfel?" },
      { type: "list", items: ["Nodau ehangu Hitler, a'i gred na fyddai Prydain a Ffrainc yn ymladd.", "Gwendidau Cytundeb Versailles, a methiant Cynghrair y Cenhedloedd.", "Y polisi dyhuddo, y gallai Hitler fod wedi'i gymryd fel gwendid.", "Y Cytundeb Natsïaidd-Sofietaidd, a gymerodd y rhwystr i ymosod ar Wlad Pwyl i ffwrdd."] },
      { type: "callout", tone: "exam", text: "Mewn cwestiwn 'prif reswm', dewiswch un achos, cyfiawnhewch pam mai hwn yw'r pwysicaf, ac esboniwch sut mae'r lleill yn cysylltu ag ef." },
      {
        type: "terms",
        items: [
          { id: "non-aggression-pact", term: "Cytundeb peidio ag ymosod", def: "Cytundeb rhwng gwledydd i beidio ag ymosod ar ei gilydd." },
          { id: "danzig", term: "Danzig", def: "Dinas borthladd a gymerwyd oddi ar yr Almaen gan Gytundeb Versailles." },
          { id: "two-front-war", term: "Rhyfel ar ddau ffrynt", def: "Ymladd gelynion ar ddwy ochr ar yr un pryd, sy'n ymestyn byddin." },
          { id: "secret-clause", term: "Cymal cyfrinachol", def: "Rhan o gytundeb na chafodd ei gwneud yn gyhoeddus." },
        ],
      },
    ],
  },
};

const coldWar: Lesson = {
  ...base,
  id: "hist-cold-war-origins",
  topicId: "hist-cold-war",
  minutes: 12,
  specRefs: [{ qualificationId: AQA, ref: "Conflict and tension between East and West, 1945 to 1972" }],
  quiz: ["hist-30", "hist-31", "hist-32"],
  title: { en: "The origins of the Cold War, 1945 to 1949", cy: "Tarddiad y Rhyfel Oer, 1945 i 1949" },
  summary: {
    en: "Why the wartime allies fell out: Yalta, Potsdam, Soviet control of Eastern Europe, the Truman Doctrine and the Marshall Plan.",
    cy: "Pam y syrthiodd cynghreiriaid y rhyfel allan: Yalta, Potsdam, rheolaeth Sofietaidd ar Ddwyrain Ewrop, Athrawiaeth Truman a Chynllun Marshall.",
  },
  body: {
    en: [
      { type: "p", text: "The USA and the USSR were allies against Germany in the Second World War, but they had opposite systems. The USA was capitalist and democratic. The USSR was communist and ruled by one party. After the war, they became rivals in the Cold War, a conflict of ideas and influence rather than a direct war." },
      { type: "h", text: "Wartime conferences" },
      { type: "list", items: ["Yalta (February 1945): Roosevelt, Churchill and Stalin agreed to divide Germany into zones and to hold free elections in Eastern Europe. Stalin wanted a buffer of friendly states to protect the USSR.", "Potsdam (July 1945): the leaders were now Truman, Attlee and Stalin. Trust had fallen. They disagreed about reparations, and about Poland's borders. Truman had just learned that the USA had the atomic bomb."] },
      { type: "h", text: "Soviet control of Eastern Europe" },
      { type: "p", text: "The Red Army occupied Eastern Europe at the end of the war. Stalin did not hold free elections. Instead, by 1948 communist governments loyal to Moscow had taken power in Poland, Hungary, Romania, Bulgaria and Czechoslovakia. In March 1946, Churchill warned that an 'iron curtain' had come down across Europe." },
      { type: "h", text: "The Truman Doctrine" },
      { type: "p", text: "In March 1947 Truman announced that the USA would support free peoples resisting communism, starting with aid to Greece and Turkey. This policy of containment aimed to stop communism spreading." },
      { type: "h", text: "The Marshall Plan" },
      { type: "p", text: "In June 1947 the USA offered economic aid to rebuild European countries, about 13 billion dollars over four years. The Americans believed that poverty helped communism to spread. Stalin refused to let Eastern European countries accept the aid, and saw the Plan as American interference. He set up Cominform in 1947 and Comecon in 1949 to tighten Soviet control." },
      { type: "callout", tone: "tip", text: "Both sides felt threatened. The USA feared the spread of communism, and the USSR feared American power and the loss of its buffer zone. Showing both views makes a stronger answer." },
      {
        type: "terms",
        items: [
          { id: "cold-war", term: "Cold War", def: "A period of hostility between the USA and the USSR without direct fighting between them." },
          { id: "iron-curtain", term: "Iron Curtain", def: "The dividing line between communist Eastern Europe and the West." },
          { id: "containment", term: "Containment", def: "The US policy of stopping the spread of communism." },
          { id: "marshall-plan", term: "Marshall Plan", def: "American economic aid to help European countries rebuild after the war." },
        ],
      },
    ],
    cy: [
      { type: "p", text: "Roedd yr UDA a'r Undeb Sofietaidd yn gynghreiriaid yn erbyn yr Almaen yn yr Ail Ryfel Byd, ond roedd ganddyn nhw systemau gwahanol iawn. Roedd yr UDA yn gyfalafol ac yn ddemocrataidd. Roedd yr Undeb Sofietaidd yn gomiwnyddol ac yn cael ei rheoli gan un blaid. Ar ôl y rhyfel, daethon nhw'n wrthwynebwyr yn y Rhyfel Oer, gwrthdaro syniadau a dylanwad yn hytrach na rhyfel uniongyrchol." },
      { type: "h", text: "Cynadleddau adeg rhyfel" },
      { type: "list", items: ["Yalta (Chwefror 1945): cytunodd Roosevelt, Churchill a Stalin i rannu'r Almaen yn barthau ac i gynnal etholiadau rhydd yn Nwyrain Ewrop. Roedd Stalin eisiau clustog o wladwriaethau cyfeillgar i ddiogelu'r Undeb Sofietaidd.", "Potsdam (Gorffennaf 1945): Truman, Attlee a Stalin oedd yr arweinwyr nawr. Roedd ymddiriedaeth wedi gostwng. Anghytunon nhw ynghylch iawndal, ac ynghylch ffiniau Gwlad Pwyl. Roedd Truman newydd ddysgu bod gan yr UDA y bom atomig."] },
      { type: "h", text: "Rheolaeth Sofietaidd ar Ddwyrain Ewrop" },
      { type: "p", text: "Meddiannodd y Fyddin Goch Ddwyrain Ewrop ar ddiwedd y rhyfel. Ni chynhaliodd Stalin etholiadau rhydd. Yn lle hynny, erbyn 1948 roedd llywodraethau comiwnyddol teyrngar i Moscow wedi cymryd grym yng Ngwlad Pwyl, Hwngari, Rwmania, Bwlgaria a Thsiecoslofacia. Ym Mis Mawrth 1946, rhybuddiodd Churchill fod 'llen haearn' wedi disgyn ar draws Ewrop." },
      { type: "h", text: "Athrawiaeth Truman" },
      { type: "p", text: "Ym Mis Mawrth 1947 cyhoeddodd Truman y byddai'r UDA yn cefnogi pobloedd rhydd a oedd yn gwrthsefyll comiwnyddiaeth, gan ddechrau gyda chymorth i Wlad Groeg a Thwrci. Nod y polisi cyfyngu hwn oedd atal comiwnyddiaeth rhag lledaenu." },
      { type: "h", text: "Cynllun Marshall" },
      { type: "p", text: "Ym Mis Mehefin 1947 cynigiodd yr UDA gymorth economaidd i ailadeiladu gwledydd Ewrop, tua 13 biliwn o ddoleri dros bedair blynedd. Credai'r Americanwyr fod tlodi yn helpu comiwnyddiaeth i ledaenu. Gwrthododd Stalin adael i wledydd Dwyrain Ewrop dderbyn y cymorth, a gwelodd y Cynllun fel ymyrraeth Americanaidd. Sefydlodd Cominform yn 1947 a Chomecon yn 1949 i dynhau rheolaeth Sofietaidd." },
      { type: "callout", tone: "tip", text: "Roedd y ddwy ochr yn teimlo dan fygythiad. Roedd yr UDA yn ofni lledaeniad comiwnyddiaeth, ac roedd yr Undeb Sofietaidd yn ofni pŵer America a cholli ei pharth clustog. Mae dangos y ddau safbwynt yn gwneud ateb cryfach." },
      {
        type: "terms",
        items: [
          { id: "cold-war", term: "Y Rhyfel Oer", def: "Cyfnod o elyniaeth rhwng yr UDA a'r Undeb Sofietaidd heb ymladd uniongyrchol rhyngddyn nhw." },
          { id: "iron-curtain", term: "Y Llen Haearn", def: "Y llinell rannu rhwng Dwyrain Ewrop gomiwnyddol a'r Gorllewin." },
          { id: "containment", term: "Cyfyngu", def: "Polisi'r UDA o atal comiwnyddiaeth rhag lledaenu." },
          { id: "marshall-plan", term: "Cynllun Marshall", def: "Cymorth economaidd Americanaidd i helpu gwledydd Ewrop i ailadeiladu ar ôl y rhyfel." },
        ],
      },
    ],
  },
};

export const historyMoreLessons = [weimar, stresemann, hitlerRise, dictatorship, foreign, appeasement, outbreak, coldWar];

const topic = (id: string, en: string, cy: string, specNote: string, lessons: string[]): Topic => ({ id, subjectId: "history", title: { en, cy }, specNote, lessons, planned: [] });
export const historyMoreTopics: Topic[] = [
  topic("hist-germany", "Weimar Germany and the rise of the Nazis", "Yr Almaen dan Weimar a chynnydd y Natsïaid", "AQA 8145 period study", ["hist-weimar", "hist-stresemann", "hist-hitler-rise", "hist-nazi-dictatorship"]),
  topic("hist-cold-war", "Origins of the Cold War", "Tarddiad y Rhyfel Oer", "AQA 8145 period study", ["hist-cold-war-origins"]),
];

export const historyMoreQuestions: Question[] = [
  {
    id: "hist-9", topicId: "hist-germany", kind: "mcq", marks: 1,
    prompt: t("What did Article 48 of the Weimar constitution allow?", "Beth roedd Erthygl 48 o gyfansoddiad Weimar yn ei ganiatáu?"),
    options: opts(
      ["a", "The President to rule by decree in an emergency", "I'r Arlywydd lywodraethu drwy archddyfarniad mewn argyfwng"],
      ["b", "Women to vote", "I fenywod bleidleisio"],
      ["c", "The Reichstag to ban parties", "I'r Reichstag wahardd pleidiau"],
      ["d", "The army to choose the Chancellor", "I'r fyddin ddewis y Canghellor"],
    ),
    answer: "a",
    explanation: t("Article 48 let the President bypass the Reichstag, which was later used to weaken democracy.", "Roedd Erthygl 48 yn gadael i'r Arlywydd osgoi'r Reichstag, a ddefnyddiwyd yn ddiweddarach i wanhau democratiaeth."),
  },
  {
    id: "hist-10", topicId: "hist-germany", kind: "mcq", marks: 1,
    prompt: t("Why did French and Belgian troops occupy the Ruhr in 1923?", "Pam y meddiannodd milwyr Ffrengig a Belgaidd y Ruhr yn 1923?"),
    options: opts(
      ["a", "Germany missed a reparations payment", "Methodd yr Almaen daliad iawndal"],
      ["b", "Germany invaded Belgium", "Goresgynnodd yr Almaen Wlad Belg"],
      ["c", "Communists took over", "Cymerodd comiwnyddion drosodd"],
      ["d", "The Kaiser returned", "Dychwelodd y Kaiser"],
    ),
    answer: "a",
    explanation: t("They took goods and raw materials from the industrial region instead.", "Cymeron nhw nwyddau a deunyddiau crai o'r rhanbarth diwydiannol yn lle hynny."),
  },
  {
    id: "hist-11", topicId: "hist-germany", kind: "mcq", marks: 1,
    prompt: t("Who lost the most during hyperinflation?", "Pwy a gollodd fwyaf yn ystod gorchwyddiant?"),
    options: opts(
      ["a", "People with savings and fixed incomes", "Pobl â chynilion ac incwm penodol"],
      ["b", "People with large debts", "Pobl â dyledion mawr"],
      ["c", "Owners of land and factories", "Perchnogion tir a ffatrïoedd"],
      ["d", "Nobody lost anything", "Neb a gollodd unrhyw beth"],
    ),
    answer: "a",
    explanation: t("Savings became worthless. People with debts could pay them off cheaply.", "Aeth cynilion yn ddiwerth. Gallai pobl â dyledion eu talu'n rhad."),
  },
  {
    id: "hist-12", topicId: "hist-germany", kind: "mcq", marks: 1,
    prompt: t("What did the Dawes Plan of 1924 do?", "Beth wnaeth Cynllun Dawes 1924?"),
    options: opts(
      ["a", "Gave Germany American loans and rescheduled reparations", "Rhoi benthyciadau Americanaidd i'r Almaen ac aildrefnu iawndal"],
      ["b", "Cancelled all reparations", "Canslo'r holl iawndal"],
      ["c", "Created the League of Nations", "Creu Cynghrair y Cenhedloedd"],
      ["d", "Ended the occupation of Austria", "Dod â meddiannaeth Awstria i ben"],
    ),
    answer: "a",
    explanation: t("The loans helped German industry recover. It depended on the USA, which was a weakness.", "Helpodd y benthyciadau i ddiwydiant yr Almaen adfer. Roedd yn dibynnu ar yr UDA, a oedd yn wendid."),
  },
  {
    id: "hist-13", topicId: "hist-germany", kind: "mcq", marks: 1,
    prompt: t("In the Locarno Pact of 1925, what did Germany agree to?", "Yng Nghytundeb Locarno 1925, beth gytunodd yr Almaen iddo?"),
    options: opts(
      ["a", "To accept its western borders with France and Belgium", "Derbyn ei ffiniau gorllewinol â Ffrainc a Gwlad Belg"],
      ["b", "To give up Danzig", "Ildio Danzig"],
      ["c", "To pay no reparations", "Peidio â thalu unrhyw iawndal"],
      ["d", "To disband its army", "Diddymu ei byddin"],
    ),
    answer: "a",
    explanation: t("It did not accept its eastern borders with Poland and Czechoslovakia.", "Ni dderbyniodd ei ffiniau dwyreiniol â Gwlad Pwyl a Thsiecoslofacia."),
  },
  {
    id: "hist-14", topicId: "hist-germany", kind: "numeric", marks: 1,
    prompt: t("In which year did Germany join the League of Nations?", "Ym mha flwyddyn yr ymunodd yr Almaen â Chynghrair y Cenhedloedd?"),
    answer: 1926, tolerance: 0,
    explanation: t("Germany joined in 1926, after the Locarno Pact, and got a permanent seat on the Council.", "Ymunodd yr Almaen yn 1926, ar ôl Cytundeb Locarno, a chael sedd barhaol ar y Cyngor."),
  },
  {
    id: "hist-15", topicId: "hist-germany", kind: "numeric", marks: 1,
    prompt: t("In which year did Hitler become Chancellor of Germany?", "Ym mha flwyddyn y daeth Hitler yn Ganghellor yr Almaen?"),
    answer: 1933, tolerance: 0,
    explanation: t("Hindenburg appointed him on 30 January 1933.", "Penododd Hindenburg ef ar 30 Ionawr 1933."),
  },
  {
    id: "hist-16", topicId: "hist-germany", kind: "numeric", marks: 1,
    prompt: t("About how many Germans, in millions, were unemployed by 1932?", "Tua faint o Almaenwyr, mewn miliynau, oedd yn ddi-waith erbyn 1932?"),
    answer: 6, tolerance: 0.5, unit: t("million", "miliwn"),
    explanation: t("About 6 million people were out of work.", "Roedd tua 6 miliwn o bobl heb waith."),
  },
  {
    id: "hist-17", topicId: "hist-germany", kind: "mcq", marks: 1,
    prompt: t("How did the Great Depression help the Nazis?", "Sut helpodd y Dirwasgiad Mawr y Natsïaid?"),
    options: opts(
      ["a", "Desperate unemployed voters turned to parties that promised change", "Trodd pleidleiswyr di-waith anobeithiol at bleidiau a addawodd newid"],
      ["b", "It made the Nazis rich", "Gwnaeth y Natsïaid yn gyfoethog"],
      ["c", "It ended the Treaty of Versailles", "Daeth â Chytundeb Versailles i ben"],
      ["d", "It made Germany stronger", "Gwnaeth yr Almaen yn gryfach"],
    ),
    answer: "a",
    explanation: t("Nazi votes rose sharply as unemployment grew.", "Cododd pleidleisiau'r Natsïaid yn sydyn wrth i ddiweithdra dyfu."),
  },
  {
    id: "hist-18", topicId: "hist-germany", kind: "mcq", marks: 1,
    prompt: t("What did the Enabling Act of March 1933 allow?", "Beth roedd y Ddeddf Alluogi ym Mis Mawrth 1933 yn ei ganiatáu?"),
    options: opts(
      ["a", "Hitler to make laws without the Reichstag", "I Hitler wneud deddfau heb y Reichstag"],
      ["b", "Women to join the SS", "I fenywod ymuno â'r SS"],
      ["c", "The army to grow to a million men", "I'r fyddin dyfu i filiwn o ddynion"],
      ["d", "Elections to be held every year", "I gynnal etholiadau bob blwyddyn"],
    ),
    answer: "a",
    explanation: t("It gave Hitler the power to make laws for four years without the Reichstag.", "Rhoddodd bŵer i Hitler wneud deddfau am bedair blynedd heb y Reichstag."),
  },
  {
    id: "hist-19", topicId: "hist-germany", kind: "mcq", marks: 1,
    prompt: t("Who was the main target of the Night of the Long Knives?", "Pwy oedd prif darged Noson y Cyllyll Hirion?"),
    options: opts(["a", "SA leaders, such as Ernst Röhm", "Arweinwyr yr SA, fel Ernst Röhm"], ["b", "Communist leaders", "Arweinwyr comiwnyddol"], ["c", "Army generals", "Cadfridogion y fyddin"], ["d", "Jewish shopkeepers", "Siopwyr Iddewig"]),
    answer: "a",
    explanation: t("Röhm's SA had grown too powerful, and the army feared it.", "Roedd SA Röhm wedi tyfu'n rhy bwerus, ac roedd y fyddin yn ei ofni."),
  },
  {
    id: "hist-20", topicId: "hist-germany", kind: "order", marks: 4,
    prompt: t("Put these events in order, earliest first.", "Rhowch y digwyddiadau hyn yn eu trefn, y cynharaf yn gyntaf."),
    items: opts(
      ["fire", "The Reichstag Fire", "Tân y Reichstag"],
      ["enabling", "The Enabling Act", "Y Ddeddf Alluogi"],
      ["knives", "The Night of the Long Knives", "Noson y Cyllyll Hirion"],
      ["death", "Hindenburg dies and Hitler becomes Führer", "Hindenburg yn marw a Hitler yn dod yn Führer"],
    ),
    explanation: t("February 1933, March 1933, June 1934, then August 1934.", "Chwefror 1933, Mawrth 1933, Mehefin 1934, yna Awst 1934."),
  },
  {
    id: "hist-21", topicId: "hist-conflict", kind: "numeric", marks: 1,
    prompt: t("In which year did Hitler send troops into the Rhineland?", "Ym mha flwyddyn yr anfonodd Hitler filwyr i mewn i'r Rheindir?"),
    answer: 1936, tolerance: 0,
    explanation: t("It happened in March 1936, and Britain and France did not act.", "Digwyddodd ym Mis Mawrth 1936, ac ni weithredodd Prydain a Ffrainc."),
  },
  {
    id: "hist-22", topicId: "hist-conflict", kind: "mcq", marks: 1,
    prompt: t("What was the Anschluss?", "Beth oedd yr Anschluss?"),
    options: opts(["a", "The union of Germany and Austria in 1938", "Undeb yr Almaen ac Awstria yn 1938"], ["b", "The invasion of Poland", "Goresgyn Gwlad Pwyl"], ["c", "An alliance with Italy", "Cynghrair â'r Eidal"], ["d", "The Munich Agreement", "Cytundeb Munich"]),
    answer: "a",
    explanation: t("Versailles banned it. Hitler broke the ban and Britain and France did not stop him.", "Gwaharddodd Versailles hyn. Torrodd Hitler y gwaharddiad ac ni wnaeth Prydain a Ffrainc ei atal."),
  },
  {
    id: "hist-23", topicId: "hist-conflict", kind: "mcq", marks: 1,
    prompt: t("What did the Anglo-German Naval Agreement of 1935 allow?", "Beth roedd Cytundeb Llynges Eingl-Almaenig 1935 yn ei ganiatáu?"),
    options: opts(
      ["a", "Germany to build a navy up to 35% of Britain's", "I'r Almaen adeiladu llynges hyd at 35% o un Prydain"],
      ["b", "Britain to take German colonies", "I Brydain gymryd trefedigaethau Almaenig"],
      ["c", "Germany to have no navy", "I'r Almaen beidio â chael llynges"],
      ["d", "A joint British-German navy", "Llynges ar y cyd Brydeinig-Almaenig"],
    ),
    answer: "a",
    explanation: t("It broke Versailles, and Britain agreed without asking France or Italy.", "Torrodd Versailles, a chytunodd Prydain heb ofyn i Ffrainc na'r Eidal."),
  },
  {
    id: "hist-24", topicId: "hist-conflict", kind: "mcq", marks: 1,
    prompt: t("What was appeasement?", "Beth oedd dyhuddo?"),
    options: opts(
      ["a", "Giving in to a country's demands to avoid war", "Ildio i ofynion gwlad i osgoi rhyfel"],
      ["b", "Building up weapons", "Adeiladu arfau"],
      ["c", "Forming an alliance with the USSR", "Ffurfio cynghrair â'r Undeb Sofietaidd"],
      ["d", "Invading a neighbour", "Goresgyn cymydog"],
    ),
    answer: "a",
    explanation: t("Britain and France followed it in the 1930s.", "Dilynodd Prydain a Ffrainc ef yn y 1930au."),
  },
  {
    id: "hist-25", topicId: "hist-conflict", kind: "mcq", marks: 1,
    prompt: t("What was agreed at Munich in September 1938?", "Beth a gytunwyd ym Munich ym Mis Medi 1938?"),
    options: opts(
      ["a", "Germany could take the Sudetenland", "Gallai'r Almaen gymryd y Sudetenland"],
      ["b", "Germany could take Poland", "Gallai'r Almaen gymryd Gwlad Pwyl"],
      ["c", "Austria joined Germany", "Ymunodd Awstria â'r Almaen"],
      ["d", "Czechoslovakia joined the League", "Ymunodd Tsiecoslofacia â'r Gynghrair"],
    ),
    answer: "a",
    explanation: t("Czechoslovakia was not invited to the talks.", "Ni wahoddwyd Tsiecoslofacia i'r trafodaethau."),
  },
  {
    id: "hist-26", topicId: "hist-conflict", kind: "written", marks: 4,
    prompt: t("Explain why Britain followed a policy of appeasement in the 1930s.", "Esboniwch pam y dilynodd Prydain bolisi dyhuddo yn y 1930au."),
    markScheme: {
      en: ["A reason, such as fear of another war after 1918, belief that Versailles was too harsh, weak armed forces, or fear of communism (1).", "Development of that reason with specific knowledge (1).", "A second reason (1).", "Development of the second reason (1)."],
      cy: ["Rheswm, fel ofn rhyfel arall ar ôl 1918, cred bod Versailles yn rhy llym, lluoedd arfog gwan, neu ofn comiwnyddiaeth (1).", "Datblygu'r rheswm hwnnw â gwybodaeth benodol (1).", "Ail reswm (1).", "Datblygu'r ail reswm (1)."],
    },
    modelAnswer: t("Many people in Britain were afraid of another war, because the First World War had killed millions. They also felt that the Treaty of Versailles had been too harsh on Germany, so some of Hitler's demands seemed fair. In addition, Britain's armed forces were not ready for a war, because the Depression had limited spending, so delay gave time to rearm.", "Roedd llawer o bobl ym Mhrydain yn ofni rhyfel arall, oherwydd bod y Rhyfel Byd Cyntaf wedi lladd miliynau. Roedden nhw hefyd yn teimlo bod Cytundeb Versailles wedi bod yn rhy llym ar yr Almaen, felly roedd rhai o ofynion Hitler yn ymddangos yn deg. Yn ogystal, doedd lluoedd arfog Prydain ddim yn barod am ryfel, oherwydd bod y Dirwasgiad wedi cyfyngu ar wario, felly rhoddodd oedi amser i ailarfogi."),
    explanation: t("Two reasons, each with detail.", "Dau reswm, bob un â manylion."),
  },
  {
    id: "hist-27", topicId: "hist-conflict", kind: "mcq", marks: 1,
    prompt: t("When was the Nazi-Soviet Pact signed?", "Pryd y llofnodwyd y Cytundeb Natsïaidd-Sofietaidd?"),
    options: opts(["a", "23 August 1939", "23 Awst 1939"], ["b", "1 September 1939", "1 Medi 1939"], ["c", "30 September 1938", "30 Medi 1938"], ["d", "11 November 1918", "11 Tachwedd 1918"]),
    answer: "a",
    explanation: t("Germany invaded Poland about a week later, on 1 September.", "Goresgynnodd yr Almaen Wlad Pwyl tua wythnos yn ddiweddarach, ar 1 Medi."),
  },
  {
    id: "hist-28", topicId: "hist-conflict", kind: "mcq", marks: 1,
    prompt: t("Why did Hitler want a pact with the Soviet Union?", "Pam roedd Hitler eisiau cytundeb â'r Undeb Sofietaidd?"),
    options: opts(
      ["a", "To avoid a war on two fronts", "I osgoi rhyfel ar ddau ffrynt"],
      ["b", "Because he admired Stalin", "Oherwydd ei fod yn edmygu Stalin"],
      ["c", "To join the League of Nations", "I ymuno â Chynghrair y Cenhedloedd"],
      ["d", "To end rearmament", "I roi diwedd ar ailarfogi"],
    ),
    answer: "a",
    explanation: t("It also meant the USSR would not help Poland.", "Roedd hefyd yn golygu na fyddai'r Undeb Sofietaidd yn helpu Gwlad Pwyl."),
  },
  {
    id: "hist-29", topicId: "hist-conflict", kind: "mcq", marks: 1,
    prompt: t("On what date did Britain declare war on Germany?", "Ar ba ddyddiad y datganodd Prydain ryfel ar yr Almaen?"),
    options: opts(["a", "3 September 1939", "3 Medi 1939"], ["b", "1 September 1939", "1 Medi 1939"], ["c", "17 September 1939", "17 Medi 1939"], ["d", "1 January 1940", "1 Ionawr 1940"]),
    answer: "a",
    explanation: t("Germany invaded Poland on 1 September. Britain declared war two days later.", "Goresgynnodd yr Almaen Wlad Pwyl ar 1 Medi. Datganodd Prydain ryfel ddeuddydd yn ddiweddarach."),
  },
  {
    id: "hist-30", topicId: "hist-cold-war", kind: "mcq", marks: 1,
    prompt: t("What was the Truman Doctrine?", "Beth oedd Athrawiaeth Truman?"),
    options: opts(
      ["a", "A US promise to support countries resisting communism", "Addewid gan yr UDA i gefnogi gwledydd oedd yn gwrthsefyll comiwnyddiaeth"],
      ["b", "A plan to divide Germany", "Cynllun i rannu'r Almaen"],
      ["c", "A Soviet plan to control Europe", "Cynllun Sofietaidd i reoli Ewrop"],
      ["d", "A treaty ending the war", "Cytundeb i ddod â'r rhyfel i ben"],
    ),
    answer: "a",
    explanation: t("Announced in March 1947, it began with aid to Greece and Turkey.", "Fe'i cyhoeddwyd ym Mis Mawrth 1947, a dechreuodd gyda chymorth i Wlad Groeg a Thwrci."),
  },
  {
    id: "hist-31", topicId: "hist-cold-war", kind: "mcq", marks: 1,
    prompt: t("What was the purpose of the Marshall Plan?", "Beth oedd diben Cynllun Marshall?"),
    options: opts(
      ["a", "To give American economic aid to rebuild Europe", "Rhoi cymorth economaidd Americanaidd i ailadeiladu Ewrop"],
      ["b", "To build nuclear weapons", "Adeiladu arfau niwclear"],
      ["c", "To create a Soviet army", "Creu byddin Sofietaidd"],
      ["d", "To divide Berlin", "Rhannu Berlin"],
    ),
    answer: "a",
    explanation: t("The USA believed that poverty helped communism spread.", "Credai'r UDA fod tlodi yn helpu comiwnyddiaeth i ledaenu."),
  },
  {
    id: "hist-32", topicId: "hist-cold-war", kind: "mcq", marks: 1,
    prompt: t("Who said in 1946 that an 'iron curtain' had come down across Europe?", "Pwy ddywedodd yn 1946 fod 'llen haearn' wedi disgyn ar draws Ewrop?"),
    options: opts(["a", "Winston Churchill", "Winston Churchill"], ["b", "Joseph Stalin", "Joseph Stalin"], ["c", "Harry Truman", "Harry Truman"], ["d", "Neville Chamberlain", "Neville Chamberlain"]),
    answer: "a",
    explanation: t("He gave the speech in Fulton, Missouri, in March 1946.", "Rhoddodd yr araith yn Fulton, Missouri, ym Mis Mawrth 1946."),
  },
];
