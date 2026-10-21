import filenames from "virtual:photo-files";
import { publicAsset } from "../utils/publicAsset";

export type Photo = { src: string; alt: string };

export const SLIDER_ALT_TEXTS = [
  "Tuin van het vakantiehuis met terras en grasveld",
  "Terras met eettafel en trampoline naast het vakantiehuis",
  "Overdekte loungehoek met barbecue en terrasheater",
  "Woonkamer met hoekbank en openslaande tuindeuren",
  "Woon- en eetkamer gezien vanaf de keuken",
  "Keuken met spoelbak en uitzicht op de woonkamer",
  "Keuken met gasfornuis en koffieapparaat",
  "Slaapkamer met stapelbed en campingbedje",
  "Slaapkamer met tweepersoons boxspring",
  "Badkamer met douche, toilet en wastafel",
  "Schuur met koelkast, wasmachine en tuinspullen",
  "Entreegebouw van vakantiepark Capfun De Bongerd",
  "Terras bij het restaurant op Capfun De Bongerd",
  "Ingang van Pizzaboom op het vakantiepark",
  "Entree van het buitenwaterpark",
  "Buitenzwembad met overkapping en ligweide",
  "Kinderbad met glijbaan onder een rieten parasol",
  "Waterspeeltuin met glijbanen",
  "Parkmascotte boven een waterglijbaan",
  "Speeltoestellen op de ligweide",
  "Speelkasteel met glijbanen",
  "Pumptrackbaan op het vakantiepark",
  "Minigolfbaan tussen het groen op het vakantiepark",
  "Balie en winkel van de parkshop",
  "Overzicht van het buitenwaterpark met grote glijbanen",
  "Luchtfoto van vakantiepark en waterpark",
  "Boomvormige glijbaan in het binnenzwembad",
  "Waterspeelgedeelte voor jonge kinderen in het binnenzwembad",
  "Speelvijver met boomvormige glijbaan",
  "Avondvoorstelling met verlichte parkfiguren",
  "Podium met parkfiguren in het animatietheater",
  "Glijbanen en klimtoestellen in de binnenspeeltuin",
  "Kinderen en parkmascotte aan tafel in het restaurant",
];

export const PHOTOS: Photo[] = filenames.map((filename) => {
  const match = /^slider-(\d+)\.jpeg$/i.exec(filename);
  const description = match ? SLIDER_ALT_TEXTS[Number(match[1]) - 1] : undefined;
  return {
    src: publicAsset(`images/slider/${filename}`),
    alt: description ?? `Foto van het vakantiehuis of vakantiepark: ${filename}`,
  };
});
