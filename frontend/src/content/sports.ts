import { IMAGES } from './images';
import { SPORT_GALLERIES } from './sport-galleries';

export type LayerId = 'nad' | 'na' | 'pod';
export type SpecialCategoryId = 'chladna-hlava';
export type CategoryId = LayerId | SpecialCategoryId;

export interface SportProgram {
  name: string;
  priceCents: number | null;
  detail: string;
  taster?: boolean;
}

export interface SportFact {
  label: string;
  value: string;
}

export interface SportLevel {
  label: string;
  note: string;
  beginner: boolean;
  startWith?: string[];
}

export interface SportFaq {
  question: string;
  answer: string;
}

export interface Sport {
  id: string;
  layer: LayerId;
  specialCategory?: SpecialCategoryId;
  name: string;
  tag: string;
  image: string;
  gallery: string[];
  intro: string;
  learn: string[];
  who: string;
  level: SportLevel;
  faq: SportFaq[];
  facts: SportFact[];
  programs: SportProgram[];
}

export interface Layer {
  id: LayerId;
  name: string;
  summary: string;
  image: string;
}

export interface SpecialCategory {
  id: SpecialCategoryId;
  name: string;
  summary: string;
  image: string;
}

export const SPECIAL_CATEGORIES: SpecialCategory[] = [
  {
    id: 'chladna-hlava',
    name: 'Chladná hlava',
    summary: 'Nauč sa pracovať s dychom, chladom a vlastnou odolnosťou.',
    image: IMAGES.wimhofCourse,
  },
];

export const LAYERS: Layer[] = [
  {
    id: 'nad',
    name: 'Nad hladinou',
    summary:
      'Pumpfoil, wingfoil, wakefoil, kite a downwinder. Na foile sa doska zdvihne nad hladinu.',
    image: IMAGES.wingfoilingGallery2,
  },
  {
    id: 'na',
    name: 'Na hladine',
    summary: 'Paddleboard, kanoe, surf, plávanie a jachting. Pokojná voda aj vlny oceánu.',
    image: IMAGES.sup,
  },
  {
    id: 'pod',
    name: 'Pod hladinou',
    summary: 'Freediving na jeden nádych a potápanie do 39 metrov.',
    image: IMAGES.freediveHero,
  },
];

function fact(label: string, value: string): SportFact {
  return { label, value };
}

function galleryOf(id: string): string[] {
  return (SPORT_GALLERIES[id] ?? []).map((photo) => photo.src);
}

function faq(question: string, answer: string): SportFaq {
  return { question, answer };
}

export const SPORTS: Sport[] = [
  {
    id: 'diving',
    layer: 'pod',
    name: 'Potápanie',
    tag: 'Až 39 metrov pod hladinou.',
    image: IMAGES.divingCourse,
    gallery: galleryOf('diving'),
    intro:
      'Rekreačné prístrojové potápanie pre zábavu, cestovanie a objavovanie sveta pod vodou. Začneš v bazéne, pokračuješ na otvorenej vode a odídeš s certifikátom PADI, ktorý platí po celom svete.',
    learn: [
      'Výstroj a dýchanie z automatiky',
      'Ovládanie vztlaku',
      'Buddy systém a signály',
      'Plánovanie ponoru',
    ],
    who: 'Dospelí aj deti od 8 rokov (Bubblemaker). Stačí, že vieš plávať.',
    level: {
      label: 'Bez skúseností',
      note: 'Stačí vedieť plávať · deti od 8 rokov',
      beginner: true,
    },
    faq: [
      faq(
        'Je to pre úplných začiatočníkov?',
        'Áno. Ochutnávka je v bazéne, kde si prvé nádychy z automatiky vyskúšaš v pokoji, ešte pred otvorenou vodou.',
      ),
      faq(
        'Čo potrebujem vedieť?',
        'Stačí, že vieš plávať. Deti môžu začať od 8 rokov v programe Bubblemaker.',
      ),
      faq(
        'Platí certifikát aj v zahraničí?',
        'Áno, PADI certifikát platí po celom svete. Učí ťa PADI inštruktor č. 305412.',
      ),
    ],
    facts: [
      fact('Dĺžka', '3 hod – 4 dni'),
      fact('Kde', 'Bazén, jazero, more z lode'),
      fact('Certifikát', 'PADI OWD, AOWD, Nitrox, Rescue'),
      fact('Max. hĺbka', '39 m s buddym'),
    ],
    programs: [
      { name: 'Ochutnávka potápania', priceCents: 14400, detail: '3 hod · v bazéne', taster: true },
      { name: 'Individuálna ochutnávka', priceCents: 17700, detail: '1 na 1 s inštruktorom' },
      { name: 'OWD – Open Water Diver', priceCents: 54900, detail: '4 dni · PADI 1. stupeň' },
      { name: 'AOWD, Nitrox, Rescue, Bubblemaker', priceCents: null, detail: 'nadväzujúce kurzy' },
    ],
  },
  {
    id: 'freediving',
    layer: 'pod',
    name: 'Freediving',
    tag: 'Jeden nádych. Úplné ticho.',
    image: IMAGES.freedivingCourse,
    gallery: galleryOf('freediving'),
    intro:
      'Potápanie na nádych, bez prístroja. Naučíš sa pracovať s dychom, uvoľniť sa pod vodou a postupne ísť hlbšie. S tréningom zvládneš 20 a viac metrov.',
    learn: [
      'Dýchacie techniky a relaxácia',
      'Vyrovnávanie tlaku',
      'Statická a dynamická apnoe',
      'Bezpečnosť a záchrana partnera',
    ],
    who: 'Pre každého, kto vie plávať. Nepotrebuješ žiadny predchádzajúci kurz.',
    level: { label: 'Bez skúseností', note: 'Stačí vedieť plávať', beginner: true },
    faq: [
      faq(
        'Potrebujem nejaký predchádzajúci kurz?',
        'Nie, stačí, že vieš plávať. Ochutnávka trvá 3 hodiny a ukáže ti, či je freediving pre teba.',
      ),
      faq(
        'Bojím sa, že mi dôjde vzduch.',
        'Začíname dýchacími technikami a relaxáciou. Do hĺbky ideš postupne a vždy s partnerom. Bezpečnosť a záchrana partnera sú súčasť kurzu.',
      ),
      faq(
        'Bolia ma uši pod vodou.',
        'Vyrovnávanie tlaku je jedna zo štyroch vecí, ktoré ťa na kurze naučíme.',
      ),
      faq('Chcem inštruktora len pre seba.', 'Vyber si individuálnu ochutnávku 1 na 1.'),
    ],
    facts: [
      fact('Dĺžka', '3 hod – 2 dni'),
      fact('Kde', 'Bazén, jazero, more'),
      fact('Certifikát', 'PADI Freediver'),
      fact('Hĺbka', 'od 6 m (Basic) vyššie'),
    ],
    programs: [
      {
        name: 'Ochutnávka freedivingu',
        priceCents: 11400,
        detail: '3 hod · skupina',
        taster: true,
      },
      { name: 'Individuálna ochutnávka', priceCents: 15400, detail: '1 na 1 s inštruktorom' },
      { name: 'Freediving Level 1', priceCents: 29400, detail: '2 dni · PADI certifikát' },
      { name: 'Basic, Level 2 a 3', priceCents: null, detail: 'podľa úrovne' },
    ],
  },
  {
    id: 'pumpfoil',
    layer: 'nad',
    name: 'Pumpfoiling',
    tag: 'Surfovanie bez vĺn, vetra a motora.',
    image: IMAGES.pumpfoilingCourse,
    gallery: galleryOf('pumpfoil'),
    intro:
      'Foil pod doskou ťa zdvihne nad hladinu a ďalej ťa nesie len tvoja vlastná sila. Naučíme ťa techniku pumpovania, dockstart z móla aj štart z vody. Na Slovensku sme s tým začali ako prví, v roku 2020.',
    learn: [
      'Technika pumpovania a balans na foile',
      'Dockstart, teda štart z móla',
      'Flat water start s pádlom',
      'Bezpečné pády a práca s výstrojom',
    ],
    who: 'Pre každého, kto vie plávať. Skúsenosti so surfom alebo snowboardom pomôžu, ale nie sú nutné.',
    level: { label: 'Bez skúseností', note: 'Stačí vedieť plávať', beginner: true },
    faq: [
      faq(
        'Zvládnem to bez skúseností?',
        'Áno. Kurz je pre začiatočníkov a stačí, že vieš plávať. Skúsenosti so surfom alebo snowboardom pomôžu, ale nie sú nutné.',
      ),
      faq(
        'Budem padať?',
        'Budeš, to k tomu patrí. Bezpečné pády trénujeme hneď na začiatku. V skupine sú najviac 4 ľudia, takže inštruktor má čas na každého.',
      ),
      faq(
        'Nemám dosku ani foil.',
        'Dosku, foil aj neoprén ti požičiame. Ty prines plavky a uterák.',
      ),
    ],
    facts: [
      fact('Dĺžka', '2–3 hodiny'),
      fact('Kde', 'Jazerá a rieky po Slovensku'),
      fact('Výstroj', 'Doska, foil a neoprén na požičanie'),
      fact('Skupina', 'max. 4 osoby'),
    ],
    programs: [
      {
        name: 'Kurz pumpfoilingu',
        priceCents: 13400,
        detail: '2–3 hod · začiatočníci',
        taster: true,
      },
    ],
  },
  {
    id: 'wingfoil',
    layer: 'nad',
    name: 'Wingfoiling',
    tag: 'Surf, krídlo a vietor v rukách.',
    image: IMAGES.wingfoilingGallery3,
    gallery: galleryOf('wingfoil'),
    intro:
      'V rukách držíš krídlo (wing) a vietor ťa ťahá po vode. Keď nabehneš rýchlosť, foil zdvihne dosku nad hladinu. Prvé vzlety zvládneš už na dvojdňovom kurze.',
    learn: [
      'Ovládanie winga na súši a vo vode',
      'Štart z kolien a postavenie sa',
      'Jazda po vetre a proti nemu',
      'Prvé vzlety na foile',
    ],
    who: 'Začiatočníci aj windsurferi a kiteri, ktorí chcú skúsiť niečo nové. Potrebuješ len chuť a základnú kondíciu.',
    level: { label: 'Bez skúseností', note: 'Stačí chuť a základná kondícia', beginner: true },
    faq: [
      faq(
        'Nemám žiadne skúsenosti.',
        'Na to je ochutnávka. Trvá 3 hodiny a skúsenosti nepotrebuješ. Wing sa najprv naučíš ovládať na súši, až potom ideš na vodu.',
      ),
      faq(
        'Potrebujem kondíciu?',
        'Stačí základná kondícia a chuť. Zvyšok je technika, ktorú ťa naučíme.',
      ),
      faq(
        'Čo ak nebude fúkať?',
        'Miesto vyberáme podľa vetra na Slovensku aj v Chorvátsku a termín dohodneme podľa predpovede.',
      ),
    ],
    facts: [
      fact('Dĺžka', '3 hod / 2 dni'),
      fact('Kde', 'Slovensko a Chorvátsko, podľa vetra'),
      fact('Výstroj', 'Kompletne požičiame'),
      fact('Skupina', 'max. 4 osoby'),
    ],
    programs: [
      {
        name: 'Ochutnávka wingfoilingu',
        priceCents: 14700,
        detail: '3 hod · bez skúseností',
        taster: true,
      },
      { name: 'Kurz wingfoilingu', priceCents: 29400, detail: '2 dni · od nuly po prvé vzlety' },
    ],
  },
  {
    id: 'wakefoil',
    layer: 'nad',
    name: 'Wakefoiling',
    tag: 'Nekonečná vlna za člnom.',
    image: IMAGES.wakefoilingGallery1,
    gallery: galleryOf('wakefoil'),
    intro:
      'Surfovanie na vlne, ktorú vytvára čln. Najprv ťa ťahá lano, potom ho pustíš a ideš len na vlne. Je to najrýchlejší spôsob, ako si foil vyskúšať.',
    learn: [
      'Štart z vody za člnom',
      'Kontrola výšky foilu',
      'Jazda bez lana na vlne',
      'Bezpečnosť pri člne',
    ],
    who: 'Pre začiatočníkov aj pokročilých. Ideálne ako prvý kontakt s foilom.',
    level: { label: 'Bez skúseností', note: 'Ideálny prvý kontakt s foilom', beginner: true },
    faq: [
      faq(
        'Je to pre začiatočníkov?',
        'Áno, wakefoil je ideálny prvý kontakt s foilom. Lano ťa ťahá, kým nenájdeš balans, a pustíš ho, až keď budeš chcieť.',
      ),
      faq(
        'Čo všetko je v cene?',
        'Čln, doska, foil aj vesta. Nič si nemusíš kupovať ani požičiavať inde.',
      ),
      faq('Je to bezpečné?', 'Bezpečnosť pri člne je súčasť kurzu a v skupine sú najviac 4 ľudia.'),
    ],
    facts: [
      fact('Dĺžka', '1 deň'),
      fact('Kde', 'Za člnom na jazere'),
      fact('Výstroj', 'Čln, doska, foil, vesta'),
      fact('Skupina', 'max. 4 osoby'),
    ],
    programs: [{ name: 'Wakefoiling', priceCents: 29400, detail: '1 deň · čln v cene' }],
  },
  {
    id: 'downwinder',
    layer: 'nad',
    name: 'Downwinder',
    tag: 'Surfuj na vlnách, ktoré robí vietor.',
    image: IMAGES.downwinderCourse,
    gallery: galleryOf('downwinder'),
    intro:
      'Na foilovom paddleboarde chytáš veterné vlny a necháš sa nimi niesť po vetre. Potrebuješ na to kondíciu, balans a trochu odvahy.',
    learn: [
      'Čítanie veterných vĺn',
      'Pádlovanie do vzletu',
      'Jazda po swelle',
      'Plánovanie trasy a bezpečnosť',
    ],
    who: 'Pre tých, čo už stoja na paddleboarde alebo foile a chcú posunúť hranicu.',
    level: {
      label: 'Mierne pokročilí',
      note: 'Pre tých, čo už stoja na paddleboarde alebo foile',
      beginner: false,
      startWith: ['paddle', 'pumpfoil'],
    },
    faq: [
      faq(
        'Môžem ísť ako úplný začiatočník?',
        'Downwinder je pre mierne pokročilých. Potrebuješ kondíciu, balans a trochu odvahy. Ak ešte nestojíš na paddleboarde alebo foile, začni paddleboardingom alebo pumpfoilom.',
      ),
      faq(
        'Je to bezpečné?',
        'Plánovanie trasy a bezpečnosť sú súčasť kurzu. Foil SUP, pádlo aj vestu dostaneš od nás.',
      ),
    ],
    facts: [
      fact('Dĺžka', '3 hodiny'),
      fact('Kde', 'Veterné jazerá a more'),
      fact('Výstroj', 'Foil SUP, pádlo, vesta'),
      fact('Úroveň', 'mierne pokročilí'),
    ],
    programs: [{ name: 'Downwinder kurz', priceCents: 15400, detail: '3 hod · s výstrojom' }],
  },
  {
    id: 'kite',
    layer: 'nad',
    name: 'Kiteboarding',
    tag: 'Prvé metre so šarkanom.',
    image: IMAGES.kiteboardingCourse,
    gallery: galleryOf('kite'),
    intro:
      'Kurz pre úplných začiatočníkov. Naučíš sa ovládať šarkana na súši, bezpečnosť na vode a prvé jazdy na doske.',
    learn: [
      'Teória vetra a bezpečnosť',
      'Ovládanie šarkana na súši',
      'Body drag vo vode',
      'Prvé jazdy na doske',
    ],
    who: 'Úplní začiatočníci. Plávanie je podmienkou, kondícia výhodou.',
    level: { label: 'Bez skúseností', note: 'Podmienkou je plávanie', beginner: true },
    faq: [
      faq(
        'Je to pre úplných začiatočníkov?',
        'Áno, kurz začína od nuly. Najprv teória vetra a bezpečnosť, šarkana sa naučíš ovládať na súši a až potom ideš do vody.',
      ),
      faq(
        'Čo potrebujem?',
        'Jediná podmienka je vedieť plávať. Kondícia pomôže, výstroj požičiame.',
      ),
      faq('Koľko ľudí je na kurze?', 'Najviac 2, takže inštruktor sa venuje hlavne tebe.'),
    ],
    facts: [
      fact('Dĺžka', '1 deň'),
      fact('Kde', 'Podľa predpovede vetra'),
      fact('Výstroj', 'Požičiame'),
      fact('Skupina', 'max. 2 osoby'),
    ],
    programs: [
      { name: 'Ochutnávka kiteboardingu', priceCents: 27000, detail: '1 deň · začiatočníci' },
    ],
  },
  {
    id: 'paddle',
    layer: 'na',
    name: 'Paddleboarding',
    tag: 'Celé telo, jedno pádlo, pokojná voda.',
    image: IMAGES.paddleboardingCourse,
    gallery: galleryOf('paddle'),
    intro:
      'Šport, ktorý rovnomerne zapojí celé telo, zlepší balans aj kondíciu. Je to dobrý prvý krok na vodu, aj pre deti a celé rodiny.',
    learn: [
      'Postoj a balans na doske',
      'Technika záberu pádlom',
      'Otáčanie a riadenie',
      'Pád a návrat na dosku',
    ],
    who: 'Pre každého od 8 rokov. Ideálne pre rodiny, partie aj firemné akcie.',
    level: { label: 'Bez skúseností', note: 'Pre každého od 8 rokov', beginner: true },
    faq: [
      faq(
        'Udržím sa na doske?',
        'Postoj a balans sú prvé, čo sa naučíš. A keď spadneš, ukážeme ti, ako sa na dosku jednoducho vrátiť.',
      ),
      faq(
        'Môžu ísť aj deti?',
        'Áno, od 8 rokov. Paddleboarding je ideálny pre rodiny, partie aj firemné akcie.',
      ),
      faq('Čo si mám vziať?', 'Plavky, uterák a chuť. Dosku, pádlo aj vestu dostaneš od nás.'),
    ],
    facts: [
      fact('Dĺžka', '2 hodiny'),
      fact('Kde', 'Jazerá a rieky po Slovensku'),
      fact('Výstroj', 'Doska, pádlo, vesta'),
      fact('Skupina', 'max. 6 osôb'),
    ],
    programs: [
      { name: 'Paddleboarding', priceCents: 11400, detail: '2 hod · pre všetkých', taster: true },
    ],
  },
  {
    id: 'surf',
    layer: 'na',
    name: 'Surfing',
    tag: 'Surfový kemp na slnečných ostrovoch.',
    image: IMAGES.surfingCourse,
    gallery: galleryOf('surf'),
    intro:
      'Týždeň pri oceáne. Naučíme ťa čítať vlny, postaviť sa na dosku a chytiť prvú poriadnu vlnu. A spoznáš partiu, s ktorou sa budeš stretávať aj doma.',
    learn: [
      'Bezpečnosť a čítanie vĺn',
      'Pop-up, teda postavenie sa na dosku',
      'Jazda na bielej aj zelenej vlne',
      'Surfová etiketa',
    ],
    who: 'Začiatočníci aj mierne pokročilí, ktorí chcú týždeň len voda, slnko a surf.',
    level: { label: 'Bez skúseností', note: 'Postavíme ťa na dosku', beginner: true },
    faq: [
      faq(
        'Je kemp aj pre začiatočníkov?',
        'Áno. Naučíme ťa čítať vlny, postaviť sa na dosku a chytiť prvú poriadnu vlnu. Kemp je pre začiatočníkov aj mierne pokročilých.',
      ),
      faq('Musím si zohnať dosku a neoprén?', 'Nie, výuka, doska aj neoprén sú v cene.'),
      faq('Koľko ľudí ide na kemp?', 'Najviac 8, takže inštruktor má čas na každého.'),
    ],
    facts: [
      fact('Dĺžka', '7 dní'),
      fact('Kde', 'Slnečné ostrovy'),
      fact('V cene', 'Výuka, doska, neoprén'),
      fact('Skupina', 'max. 8 osôb'),
    ],
    programs: [{ name: 'Surfový kemp', priceCents: 120000, detail: '7 dní · výuka + výstroj' }],
  },
  {
    id: 'swim',
    layer: 'na',
    name: 'Plávanie',
    tag: 'Spoznaj vodu, alebo zdokonaľ kraul.',
    image: IMAGES.swimmingCourse,
    gallery: galleryOf('swim'),
    intro:
      'Dvojdňový skupinový kurz pre max. 4 ľudí. Vyber si cestu: Spoznaj vodu pre začiatočníkov, alebo Zdokonaľ techniku kraulu pre mierne pokročilých a pokročilých.',
    learn: ['Dýchanie a splývanie', 'Technika kraulu', 'Obraty a tempo', 'Istota v hlbokej vode'],
    who: 'Dospelí, ktorí sa vody boja, aj plavci, ktorí chcú plávať efektívnejšie.',
    level: { label: 'Aj keď sa vody bojíš', note: 'Dve cesty podľa skúseností', beginner: true },
    faq: [
      faq(
        'Bojím sa vody. Je to kurz pre mňa?',
        'Áno. Cesta Spoznaj vodu je pre dospelých, ktorí sa vody boja. Začíname dýchaním a splývaním a postupne získaš istotu aj v hlbokej vode.',
      ),
      faq(
        'Plávam, ale neefektívne.',
        'Vyber si cestu Zdokonaľ kraul. Venuje sa technike, obratom a tempu a je pre mierne pokročilých aj pokročilých.',
      ),
      faq(
        'Nebude to trápne pred ostatnými?',
        'V skupine sú najviac 4 ľudia a každá cesta je pre inú úroveň, takže budeš medzi ľuďmi, ktorí sú na tom podobne.',
      ),
    ],
    facts: [
      fact('Dĺžka', '2 dni'),
      fact('Kde', 'Bazén'),
      fact('Skupina', 'max. 4 osoby'),
      fact('Úroveň', '2 cesty podľa skúseností'),
    ],
    programs: [
      { name: 'Spoznaj vodu', priceCents: 30000, detail: '2 dni · začiatočníci' },
      { name: 'Zdokonaľ kraul', priceCents: 30000, detail: '2 dni · mierne pokročilí a pokročilí' },
    ],
  },
  {
    id: 'canoe',
    layer: 'na',
    name: 'Kanoistika',
    tag: 'Stabilita, pádlo, rytmus.',
    image: IMAGES.canoeCourse,
    gallery: galleryOf('canoe'),
    intro:
      'Plavba na kanoe, tréning stability a správna technika pádlovania. Pre začiatočníkov aj tých, čo už na vode niečo odjazdili.',
    learn: [
      'Nastupovanie a stabilita',
      'Technika záberu',
      'Riadenie vo dvojici',
      'Bezpečnosť na rieke',
    ],
    who: 'Začiatočníci aj mierne pokročilí. Skvelé pre páry a rodiny.',
    level: { label: 'Bez skúseností', note: 'Skvelé pre páry a rodiny', beginner: true },
    faq: [
      faq(
        'Je to aj pre začiatočníkov?',
        'Áno. Začneme nastupovaním a stabilitou, potom príde technika záberu a riadenie vo dvojici.',
      ),
      faq(
        'Neprevrátime sa?',
        'Stabilitu trénujeme ako prvú, vesty dostanete od nás a bezpečnosť na rieke je súčasť kurzu.',
      ),
    ],
    facts: [
      fact('Dĺžka', '3 hodiny'),
      fact('Kde', 'Rieky a jazerá'),
      fact('Výstroj', 'Kanoe, pádla, vesty'),
      fact('Skupina', 'max. 6 osôb'),
    ],
    programs: [{ name: 'Kurz kanoistiky', priceCents: 10000, detail: '3 hod · pre všetkých' }],
  },
  {
    id: 'sail',
    layer: 'na',
    name: 'Jachting',
    tag: 'Staň sa kapitánom.',
    image: IMAGES.jachtingCourse,
    gallery: galleryOf('sail'),
    intro:
      'Kurzy ťa pripravia na štátne skúšky na vnútrozemské vody aj na more. Teória, prax na palube a komunita jachtárov, ku ktorej sa pridáš.',
    learn: [
      'Pravidlá plavby a navigácia',
      'Manévre a kotvenie',
      'Meteorológia a bezpečnosť',
      'Príprava na štátnu skúšku',
    ],
    who: 'Pre každého, kto chce samostatne viesť loď, na priehrade aj na Jadrane.',
    level: { label: 'Teória + prax', note: 'Príprava na štátnu skúšku', beginner: false },
    faq: [
      faq(
        'Na čo ma kurz pripraví?',
        'Na štátnu skúšku. Vodca malého plavidla je pre vnútrozemské vody, kategória C pre more. Dostaneš teóriu aj prax na palube.',
      ),
      faq(
        'Kto ma bude učiť?',
        'Skipper Tomáš Slávik. Prevedie ťa teóriou aj praxou a privedie ťa do komunity jachtárov.',
      ),
    ],
    facts: [
      fact('Dĺžka', 'Teória + prax'),
      fact('Kde', 'Slovensko a Chorvátsko'),
      fact('Výstup', 'Štátne osvedčenie'),
      fact('Inštruktor', 'Skipper Tomáš Slávik'),
    ],
    programs: [
      { name: 'Vodca malého plavidla (VMP)', priceCents: 45000, detail: 'teória + skúška' },
      {
        name: 'Veliteľ námorného plavidla kat. C',
        priceCents: 140000,
        detail: 'teória 450 € + prax na mori',
      },
    ],
  },
  {
    id: 'wimhof',
    layer: 'pod',
    specialCategory: 'chladna-hlava',
    name: 'Metóda Wima Hofa',
    tag: 'Studenej vody sa už nemusíš báť.',
    image: IMAGES.wimhofCourse,
    gallery: galleryOf('wimhof'),
    intro:
      'Dychové cvičenia, postupné otužovanie a práca s hlavou v chlade. Nám vodákom to predĺži sezónu až do zimy.',
    learn: [
      'Dychové cvičenia',
      'Postupné otužovanie',
      'Práca s mysľou v chlade',
      'Bezpečnosť a regenerácia',
    ],
    who: 'Pre každého, kto chce lepšie zvládať stres a chlad. Zdravotné obmedzenia konzultuj vopred.',
    level: {
      label: 'Bez skúseností',
      note: 'Zdravotné obmedzenia konzultuj vopred',
      beginner: true,
    },
    faq: [
      faq(
        'Neznášam zimu.',
        'Nevadí. Otužuješ sa postupne a naučíš sa pracovať s dychom aj hlavou v chlade.',
      ),
      faq(
        'Je to bezpečné?',
        'Bezpečnosť a regenerácia sú súčasť kurzu. Ak máš zdravotné obmedzenia, prekonzultuj ich s nami vopred.',
      ),
    ],
    facts: [
      fact('Dĺžka', '1 deň'),
      fact('Kde', 'Jazero / ľadový kúpeľ'),
      fact('Sezóna', 'celoročne'),
      fact('Skupina', 'max. 8 osôb'),
    ],
    programs: [{ name: 'Kurz metódy Wima Hofa', priceCents: 15000, detail: '1 deň' }],
  },
];

export const DEFAULT_SPORT_ID = 'freediving';
