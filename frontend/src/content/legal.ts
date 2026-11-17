import { CONSENT_MAX_AGE_DAYS, CONSENT_STORAGE_KEY } from './consent';
import { CONTACT } from './contact';

export interface LegalTable {
  columns: string[];
  rows: string[][];
}

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  table?: LegalTable;
  consentButton?: boolean;
}

export interface LegalDocument {
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export const PRIVACY: LegalDocument = {
  updated: '29. 10. 2026',
  intro:
    'Tu nájdeš, aké osobné údaje o tebe spracúvame, prečo, ako dlho a aké máš práva. Píšeme to po ľudsky, no v súlade s nariadením GDPR a zákonom č. 18/2018 Z. z. o ochrane osobných údajov.',
  sections: [
    {
      heading: 'Kto sme',
      paragraphs: [
        `Prevádzkovateľom je ${CONTACT.company}, ${CONTACT.street}, ${CONTACT.city}, IČO ${CONTACT.ico}, DIČ ${CONTACT.dic}. Napíš nám na ${CONTACT.email} alebo zavolaj na ${CONTACT.phone}.`,
        'Zodpovednú osobu sme nevymenovali, zákon nám to neukladá. S akoukoľvek otázkou sa obráť priamo na nás.',
      ],
    },
    {
      heading: 'Aké údaje spracúvame',
      items: [
        'Údaje z dopytu alebo správy: meno, e-mail, telefón, vybraný kurz, počet osôb a to, čo napíšeš do poznámky.',
        'Komunikáciu, ktorú s nami vedieš e-mailom, telefonicky alebo cez WhatsApp.',
        'Pri kurze, na ktorý sa prihlásiš, údaje potrebné na jeho vedenie a pri certifikačných kurzoch aj na vydanie certifikátu.',
        'Technické údaje z návštevy webu, napríklad IP adresu a typ prehliadača, ktoré krátkodobo zaznamenáva poskytovateľ hostingu.',
      ],
    },
    {
      heading: 'Ako fungujú formuláre',
      paragraphs: [
        'Keď odošleš formulár, údaje sa uložia v našom účte v službe MailerLite, odkiaľ s nimi pracujeme. Použijeme ich len na vybavenie dopytu alebo odpoveď.',
        'Odoslaním formulára sa neprihlasuješ na odber noviniek. Newsletter ti pošleme, len ak sa naň samostatne prihlásiš.',
      ],
    },
    {
      heading: 'Prečo a na akom právnom základe',
      items: [
        'Vybavenie dopytu a príprava kurzu: opatrenia pred uzavretím zmluvy a jej plnenie, čl. 6 ods. 1 písm. b) GDPR.',
        'Odpoveď na všeobecnú otázku: náš oprávnený záujem odpovedať ti, čl. 6 ods. 1 písm. f) GDPR.',
        'Účtovníctvo a dane, ak sa kurz uskutoční: plnenie zákonnej povinnosti, čl. 6 ods. 1 písm. c) GDPR.',
        'Bezpečná prevádzka webu: oprávnený záujem, čl. 6 ods. 1 písm. f) GDPR.',
        'Analytické a marketingové cookies: len s tvojím súhlasom, čl. 6 ods. 1 písm. a) GDPR. Teraz žiadne nepoužívame.',
      ],
    },
    {
      heading: 'Ako dlho údaje uchovávame',
      items: [
        'Dopyt a súvisiacu komunikáciu, ak sa kurz neuskutoční: najviac 2 roky od poslednej správy.',
        'Údaje k uskutočnenému kurzu: počas trvania zmluvy a potom počas premlčacej doby prípadných nárokov.',
        'Účtovné doklady: 10 rokov, ako to vyžaduje zákon o účtovníctve.',
        'Technické záznamy u poskytovateľa hostingu: krátkodobo, podľa jeho nastavení.',
      ],
    },
    {
      heading: 'Komu údaje odovzdávame',
      items: [
        'Poskytovateľovi hostingu Vercel Inc. (USA), cez ktorého servery web beží.',
        'Spoločnosti MailerLite, UAB (Litva), v ktorej službe sa ukladajú odoslané formuláre.',
        'Poskytovateľovi našej e-mailovej schránky.',
        'Pri certifikačných kurzoch certifikačnej organizácii, napríklad PADI, aby ti mohla vydať certifikát.',
        'Orgánom verejnej moci, ak nám to ukladá zákon.',
      ],
      paragraphs: [
        'Údaje nepredávame. Nepoužívame ich ani na automatizované rozhodovanie či profilovanie.',
      ],
    },
    {
      heading: 'Prenos mimo Európskej únie',
      paragraphs: [
        'Vercel Inc. sídli v USA. Prenos údajov chránia štandardné zmluvné doložky Európskej komisie, ktoré sú súčasťou zmluvy o spracúvaní údajov s týmto poskytovateľom.',
      ],
    },
    {
      heading: 'WhatsApp a sociálne siete',
      paragraphs: [
        'Ak nám napíšeš cez WhatsApp alebo nás sleduješ na Instagrame, Facebooku či YouTube, tieto služby spracúvajú údaje podľa vlastných pravidiel. Náš web na ne iba odkazuje a nenačítava z nich žiadny obsah.',
      ],
    },
    {
      heading: 'Tvoje práva',
      items: [
        'Získať informáciu, či a aké údaje o tebe spracúvame, a ich kópiu.',
        'Opraviť nesprávne alebo doplniť neúplné údaje.',
        'Vymazať údaje, ak ich už nepotrebujeme alebo ich spracúvame neoprávnene.',
        'Obmedziť spracúvanie alebo preniesť údaje k inému prevádzkovateľovi.',
        'Namietať proti spracúvaniu na základe oprávneného záujmu.',
        'Kedykoľvek odvolať súhlas. Spracúvanie pred odvolaním tým zostáva zákonné.',
      ],
      paragraphs: [
        `Stačí napísať na ${CONTACT.email}. Odpovieme bez zbytočného odkladu, najneskôr do jedného mesiaca.`,
      ],
    },
    {
      heading: 'Sťažnosť',
      paragraphs: [
        'Ak si myslíš, že s údajmi nezaobchádzame správne, môžeš podať návrh na Úrad na ochranu osobných údajov Slovenskej republiky, Hraničná 4826/12, 820 07 Bratislava, www.dataprotection.gov.sk.',
      ],
    },
    {
      heading: 'Zmeny',
      paragraphs: ['Keď tieto zásady zmeníme, aktualizujeme aj dátum na začiatku stránky.'],
    },
  ],
};

export const COOKIES: LegalDocument = {
  updated: '29. 10. 2026',
  intro:
    'Cookies a podobné technológie, napríklad lokálne úložisko prehliadača, sú malé záznamy, ktoré si web ukladá do tvojho zariadenia. Riadime sa § 109 ods. 8 zákona č. 452/2021 Z. z. o elektronických komunikáciách a nariadením GDPR.',
  sections: [
    {
      heading: 'Čo používame teraz',
      paragraphs: [
        'Web nepoužíva žiadne analytické, reklamné ani sledovacie cookies. Nenačítava ani obsah tretích strán, ktorý by ich mohol nastaviť. Písma aj obrázky sa načítavajú z našej domény.',
      ],
      table: {
        columns: ['Názov', 'Typ', 'Účel', 'Platnosť', 'Kategória'],
        rows: [
          [
            CONSENT_STORAGE_KEY,
            'lokálne úložisko',
            'pamätá si tvoju voľbu v okne cookies',
            `${Math.round(CONSENT_MAX_AGE_DAYS / 30)} mesiacov`,
            'nevyhnutné',
          ],
        ],
      },
    },
    {
      heading: 'Keď pridáme analytiku',
      paragraphs: [
        'Ak začneme používať analytické alebo marketingové nástroje, doplníme ich do tabuľky a pred ich spustením si od teba znova vypýtame súhlas.',
      ],
    },
    {
      heading: 'Ako zmeniť voľbu',
      paragraphs: [
        'Rozhodnutie môžeš kedykoľvek zmeniť alebo súhlas odvolať. Použi tlačidlo nižšie alebo odkaz Nastavenia cookies v pätičke. Uložené údaje vymažeš aj v nastaveniach prehliadača.',
      ],
      consentButton: true,
    },
  ],
};
