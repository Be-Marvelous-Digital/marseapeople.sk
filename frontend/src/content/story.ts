import { IMAGES } from './images';

export const PLACES = [
  'Bratislava – Zlaté piesky',
  'Dubnica nad Váhom',
  'Duchonka',
  'Dunaj',
  'Ilavský rybník',
  'Horná Streda',
  'Košeca',
  'Kráľová',
  'Leopoldov',
  'Nitrianske Rudno',
  'Nosická priehrada',
  'Nové Mesto – Zelená Voda',
  'Nové Mlýny',
  'Počúvadlo',
  'Piešťany – Sĺňava',
  'Podhradské more',
  'Púchov',
  'Senec – Gulaška',
  'Šutovo',
  'Trenčín',
];

export const CREDENTIALS = [
  { label: 'Inštruktor potápania a freedivingu', value: 'PADI č. 305412' },
  { label: 'Inštruktor prvej pomoci', value: 'áno' },
  { label: 'Skipper', value: 'more aj vnútrozemie' },
  { label: 'Golden 1-minute Club', value: 'člen č. 1 · 2021' },
];

export interface BrandStory {
  id: string;
  logo: { src: string; width: number; height: number; alt: string; shape: 'wide' | 'tall' };
  title: string;
  text: string;
  note: string;
  image: string;
  imageAlt: string;
}

export const BRAND_STORIES: BrandStory[] = [
  {
    id: 'marsea',
    logo: { src: IMAGES.marseaLogo, width: 640, height: 83, alt: 'Marsea', shape: 'wide' },
    title: 'Pod hladinou od 2012.',
    text: 'Marsea je potápačské a freediverské centrum, ktoré Tomáš Slávik založil v roku 2012. Učíme prístrojové potápanie aj freediving, teda potápanie na nádych bez dýchacieho prístroja, od prvých nádychov v bazéne po ponory na mori.',
    note: 'Kurzy vedie PADI inštruktor č. 305412, ktorý je aj inštruktorom prvej pomoci a skipperom. Certifikáty PADI platia po celom svete.',
    image: IMAGES.freedivingGallery2,
    imageAlt: 'Freedivingový tréning s bójkou',
  },
  {
    id: 'citysurfers',
    logo: {
      src: IMAGES.citySurfersLogo,
      width: 520,
      height: 352,
      alt: 'CitySurfers',
      shape: 'tall',
    },
    title: 'Mestskí surferi.',
    text: 'Nepotrebujeme oceán. Pumpfoil nám dovolí surfovať na jazerách a riekach priamo v mestách, bez vetra, vĺn aj motora. Dockstart z móla, flat water start z vody, wake za člnom, downwind po vlnách od vetra.',
    note: 'V roku 2024 sme pokorili 7 minút nepretržitého pumpovania, zvládli beach start bez móla a v Trenčíne zorganizovali nultý Pumpfoil Fest s 10 jazdcami. Odvtedy ho organizujeme každý rok.',
    image: IMAGES.pumpfoilingGallery1,
    imageAlt: 'Dockstart na pumpfoile z móla',
  },
];
