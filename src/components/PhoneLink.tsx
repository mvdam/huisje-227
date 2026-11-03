import { SITE_PHONES } from "../config/site";

export default function PhoneLink({ contact }: { contact: keyof typeof SITE_PHONES }) {
  const phone = SITE_PHONES[contact];
  return <a href={`tel:${phone.international}`}>{phone.display}</a>;
}
