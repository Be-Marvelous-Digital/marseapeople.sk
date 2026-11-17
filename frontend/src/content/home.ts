import { IMAGES } from './images';
import { SPORTS } from './sports';

export type HeroFocus = 'center' | 'upper' | 'left' | 'right' | 'far-right';

export const HERO_SLIDES: { image: string; caption: string; layer: string; focus: HeroFocus }[] = [
  {
    image: IMAGES.heroWakefoiling,
    caption: 'Wakefoiling',
    layer: 'Nad hladinou',
    focus: 'center',
  },
  { image: IMAGES.heroDownwinder, caption: 'Downwinder', layer: 'Nad hladinou', focus: 'left' },
  { image: IMAGES.heroWingfoiling, caption: 'Wingfoiling', layer: 'Nad hladinou', focus: 'right' },
  { image: IMAGES.heroSailing, caption: 'Jachting', layer: 'Na hladine', focus: 'upper' },
  {
    image: IMAGES.heroFreediving,
    caption: 'Freediving',
    layer: 'Pod hladinou',
    focus: 'far-right',
  },
  { image: IMAGES.heroDiving, caption: 'Potápanie', layer: 'Pod hladinou', focus: 'upper' },
];

export const HOME_FACTS = [
  { value: ' 2012', label: 'založenie centra vodných športov MarseaPeople' },
  { value: '#305412', label: 'číslo PADI inštruktora, certifikáty platia po celom svete' },
  { value: '7 min', label: 'slovenský rekord v nonstop pumpfoilingu, ktorý držíme my' },
];

export const STEPS = [
  {
    number: '01',
    title: 'Pošli nezáväzný dopyt',
    text: 'Vyber kurz, ktorý ťa láka, a napíš nám. Nič neplatíš, k ničomu sa nezaväzuješ.',
  },
  {
    number: '02',
    title: 'Dohodneme detaily',
    text: 'Do 24 hodín sa ti ozveme, dohodneme termín, miesto podľa počasia a čo si vziať.',
  },
  {
    number: '03',
    title: 'Ideš do vody',
    text: 'Výstroj ti požičiame. Ty prines plavky, uterák a chuť.',
  },
];

const BEGINNER_COUNT = SPORTS.filter((sport) => sport.level.beginner).length;

export const DOUBTS = [
  {
    question: 'Nemám žiadne skúsenosti.',
    answer: `${BEGINNER_COUNT} z ${SPORTS.length} kurzov zvládneš úplne od nuly. Krátka ochutnávka ti ukáže, či je to tvoj šport.`,
    link: { href: '/kurzy', label: 'Kurzy bez skúseností' },
  },
  {
    question: 'Nemám kondíciu.',
    answer:
      'Paddleboarding a kanoistika sú pre všetkých a na ochutnávku wingfoilu stačí základná kondícia.',
    link: { href: '/kurz/paddle', label: 'Paddleboarding' },
  },
  {
    question: 'Bojím sa vody.',
    answer:
      'Kurz Spoznaj vodu je presne pre dospelých, ktorí sa vody boja. Potápanie si zase najprv vyskúšaš v bazéne.',
    link: { href: '/kurz/swim', label: 'Spoznaj vodu' },
  },
  {
    question: 'Budem padať a bude to trápne.',
    answer:
      'Padať je normálne a pády trénujeme hneď na začiatku. Skupiny sú malé, často najviac 4 ľudia.',
    link: { href: '/kurz/pumpfoil', label: 'Pumpfoiling' },
  },
  {
    question: 'Je to bezpečné?',
    answer:
      'Učíme od roku 2012, náš PADI inštruktor má číslo 305412 a bezpečnosť je pevná súčasť našich kurzov.',
    link: { href: '/pribeh', label: 'Kto ťa bude učiť' },
  },
  {
    question: 'Čo ak bude zlé počasie?',
    answer:
      'Miesto aj termín dohodneme podľa predpovede, takže do vody ideš vtedy, keď to dáva zmysel.',
    link: { href: '/kontakt', label: 'Opýtaj sa nás' },
  },
];

export const TIMELINE = [
  {
    year: '2012',
    title: 'Marsea',
    text: 'Tomáš zakladá potápačské a freediverské centrum. PADI inštruktor č. 305412 začína učiť ľudí dýchať pod vodou.',
    image: IMAGES.diveHome,
  },
  {
    year: '2020',
    title: 'Prvý skok z móla',
    text: 'Matúš a Tomáš rok trénujú pumpfoil dockstart. Ako prví na Slovensku vyskočia z móla a odletia.',
    image: IMAGES.pumpfoilingGallery1,
  },
  {
    year: '2021',
    title: 'Prvá minúta',
    text: 'Tomáš vydrží na pumpfoile minútu bez dotyku vody a zakladá Golden 1-minute Club.',
    image: IMAGES.instructorPumpfoil,
  },
  {
    year: '2023',
    title: 'CitySurfers',
    text: 'Vzniká klub mestských surferov. Jazerá a rieky priamo v mestách sa menia na surf spoty.',
    image: IMAGES.pumpfoilingCourse,
  },
  {
    year: '2024',
    title: '7 minút nonstop',
    text: 'Slovenský rekord v pumpovaní, prvý beach start a nultý Pumpfoil Fest v Trenčíne s 10 jazdcami.',
    image: IMAGES.pumpfoilingGallery3,
  },
  {
    year: '2026',
    title: 'Marsea People',
    text: 'Potápanie, freediving, foil aj paddleboard pod jednou strechou. Jedno miesto pre všetkých, ktorým voda nedá pokoj.',
    image: IMAGES.freedivingGroup,
  },
];

export const CLUB_MEMBERS = [
  { name: 'Tomáš Slávik', detail: 'júl 2021 · 41 r.' },
  { name: 'Matúš Pestún', detail: 'aug 2022 · 38 r.' },
  { name: 'Jakub Pestún', detail: 'sep 2023 · 12 r.' },
  { name: 'Teodor Nitran', detail: 'aug 2024 · 12 r.' },
];
