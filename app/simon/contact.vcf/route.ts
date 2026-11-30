import { contactVCard } from "../../data/contact";

export const dynamic = "force-static";

export function GET() {
  return new Response(contactVCard, {
    headers: { "Content-Type": "text/vcard; charset=utf-8", "Content-Disposition": 'attachment; filename="simon-holmes-trc.vcf"' },
  });
}
