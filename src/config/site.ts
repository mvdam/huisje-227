export const SITE_NAME = "Vakantie op de Bongerd";
export const SITE_URL = "https://www.vakantieopdebongerd.nl";
export const SITE_AUTHOR = "Vakantie op de Bongerd";

export const SITE_PHONES = {
  park: { display: "0226 391 481", international: "+31226391481" },
  nikki: { display: "06 5330 8199", international: "+31653308199" },
  martin: { display: "06 5119 0382", international: "+31651190382" },
} as const;

// WhatsApp uses the same owner number, without the leading plus sign.
export const WHATSAPP_RECIPIENT = SITE_PHONES.martin.international.slice(1);

export const SITE_EMAIL = "vakantieopdebongerd@proton.me";
