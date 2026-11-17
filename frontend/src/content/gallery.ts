import { SOCIAL_LINKS } from './contact';
import type { SocialNetwork } from './contact';
import { UPLOADS } from './images';

export type GalleryYear = '2024' | '2023' | 'arch';

export interface GalleryImage {
  src: string;
  year: GalleryYear;
}

const BY_YEAR: Record<GalleryYear, string[]> = {
  '2024': [
    'IMG-20240915-WA0001.jpg',
    'IMG-20241102-WA0000.jpg',
    'IMG-20240902-WA0002.jpg',
    'IMG-20240826-WA0118.jpg',
    'IMG-20240907-WA0000.jpg',
    'IMG-20240826-WA0115.jpg',
    'IMG-20240818-WA0002.jpg',
    'IMG-20240819-WA0082.jpg',
    'IMG-20240817-WA0043.jpg',
    'IMG-20240723-WA0035.jpg',
    'IMG-20240723-WA0006.jpg',
    'IMG-20240616-WA0355.jpg',
    '20240802_125806.jpg',
    '20240802_124008.jpg',
    '20240730_182505.jpg',
    '20240720_163103-scaled.jpg',
    '20240609_131252.jpg',
    '20240608_154924.jpg',
    '20240512_171143.jpg',
    '20240511_121207.jpg',
    'IMG-20240327-WA0002.jpg',
    'IMG-20240129-WA0002.jpg',
  ].map((file) => `2023/10/${file}`),
  '2023': [
    'IMG-20231104-WA0078.jpg',
    'IMG-20231029-WA0069.jpg',
    'IMG-20230916-WA0000.jpg',
    'IMG-20230827-WA0005.jpg',
    'IMG-20230711-WA0087.jpg',
    'IMG-20230707-WA0090.jpg',
    'IMG-20230702-WA0016.jpg',
    'IMG-20230624-WA0029.jpg',
    'IMG-20230604-WA0035.jpg',
    'GOPR0843-scaled.jpg',
    '20230826_135321-scaled.jpg',
    '20230826_100536-scaled.jpg',
    '20230819_172550-scaled.jpg',
    '20230827_161513-scaled.jpg',
    'Obrazok-WhatsApp-2023-11-14-o-15.49.52_5c931c8b.jpg',
    'Obrazok-WhatsApp-2023-11-17-o-10.31.07_88c3488b.jpg',
  ].map((file) => `2023/10/${file}`),
  arch: [
    '2019/11/14188327_916917148440874_727720471506329349_o.jpg',
    '2019/11/75204464_1862744583858121_1684914776867602432_n.jpg',
    '2019/11/11017705_10202419413486422_2540304234403802347_n.jpg',
    '2019/11/59577378_10210661679057910_8707714135833444352_n.jpg',
    '2019/11/75266218_1862745020524744_553178821218533376_n-1.jpg',
    '2019/11/14196013_916916811774241_1542174704820789633_o.jpg',
    '2019/11/12514082_10204053766504226_6947162700731675322_o.jpg',
    '2022/07/WhatsApp-Image-2022-07-26-at-19.17.21-8.jpeg',
    '2019/11/38926507_10209283522364854_767378478176665600_o.jpg',
    '2019/11/76172799_1862740273858552_8390128418422784000_n.jpg',
    '2019/11/75653288_1862740557191857_4800477396186693632_n.jpg',
    '2019/11/37925079_10216315629698702_4885619805660381184_o.jpg',
  ],
};

export const GALLERY: GalleryImage[] = (Object.keys(BY_YEAR) as GalleryYear[]).flatMap((year) =>
  BY_YEAR[year].map((path) => ({ src: `${UPLOADS}${path}`, year })),
);

export const GALLERY_TABS: { id: GalleryYear | 'all'; label: string }[] = [
  { id: 'all', label: 'Všetko' },
  { id: '2024', label: '2024' },
  { id: '2023', label: '2023' },
  { id: 'arch', label: 'Archív' },
];

export const HOME_GALLERY_INDEXES = [0, 22, 3, 12, 1, 26, 15, 38, 5, 29, 9, 33];

const VIDEO_TITLES: Record<SocialNetwork, string> = {
  youtube: 'Marsea People na YouTube',
  instagram: 'Marsea People na Instagrame',
  tiktok: 'Marsea People na TikToku',
  facebook: 'Marsea People na Facebooku',
};

const VIDEO_SUBTITLES: Record<SocialNetwork, string> = {
  youtube: 'Videá z kurzov a výletov',
  instagram: 'Fotky a krátke videá z vody',
  tiktok: 'Krátke videá z vody',
  facebook: 'Novinky, termíny a fotky',
};

export const VIDEOS = SOCIAL_LINKS.map((link) => ({
  network: link.network,
  title: VIDEO_TITLES[link.network],
  subtitle: VIDEO_SUBTITLES[link.network],
  href: link.href,
}));
