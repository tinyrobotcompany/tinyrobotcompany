import { EMAIL, site } from "./site";

// Simon explicitly approved publishing this personal mobile on his conference card.
export const contact = {
  name: "Dr Simon Holmes",
  role: "Founder",
  company: site.name,
  email: EMAIL,
  phone: "+33631292338",
  phoneLabel: "+33 6 31 29 23 38",
  url: "https://www.tinyrobotcompany.io/simon/",
  website: "https://www.tinyrobotcompany.io/",
} as const;

export const contactVCard = [
  "BEGIN:VCARD", "VERSION:3.0", "N:Holmes;Simon;;Dr;",
  "FN:" + contact.name, "ORG:" + contact.company, "TITLE:" + contact.role,
  "TEL;TYPE=CELL:" + contact.phone, "EMAIL;TYPE=INTERNET:" + contact.email,
  "URL:" + contact.website, "END:VCARD", "",
].join("\r\n");
