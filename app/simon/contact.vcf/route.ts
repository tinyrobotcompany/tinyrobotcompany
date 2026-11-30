import { contact } from "../../data/contact";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "BEGIN:VCARD", "VERSION:3.0", "N:Holmes;Simon;;Dr;",
    "FN:" + contact.name, "ORG:" + contact.company, "TITLE:" + contact.role,
    "TEL;TYPE=CELL:" + contact.phone, "EMAIL;TYPE=INTERNET:" + contact.email,
    "URL:" + contact.url, "END:VCARD", "",
  ];
  return new Response(lines.join("\r\n"), {
    headers: { "Content-Type": "text/vcard; charset=utf-8" },
  });
}
