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
} as const;
