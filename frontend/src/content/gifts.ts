export const NEPTUNE_PRICE_CENTS = 14400;

export const NEPTUNE_SPORTS = ['Freediving', 'Potápanie', 'Paddleboard', 'Pumpfoil', 'Wingfoil'];

export const VOUCHER_FACTS = [
  { label: 'Platnosť', value: '12 mesiacov' },
  { label: 'Doručenie', value: 'PDF e-mailom alebo poštou' },
  { label: 'Použitie', value: 'všetky kurzy a výlety' },
];

export interface VoucherFile {
  image: string;
  width: number;
  height: number;
  alt: string;
  pdf: string;
  png: string;
}

export const NEPTUNE_VOUCHER: VoucherFile = {
  image: '/darcek/marsea-people-neptunes-ticket.png',
  width: 1840,
  height: 952,
  alt: 'Ukážka voucheru Neptune’s Ticket',
  pdf: '/darcek/marsea-people-neptunes-ticket.pdf',
  png: '/darcek/marsea-people-neptunes-ticket.png',
};

export const GIFT_VOUCHER: VoucherFile = {
  image: '/darcek/marsea-people-darcekovy-poukaz.png',
  width: 1760,
  height: 1268,
  alt: 'Ukážka darčekového poukazu Marsea People',
  pdf: '/darcek/marsea-people-darcekovy-poukaz.pdf',
  png: '/darcek/marsea-people-darcekovy-poukaz.png',
};
