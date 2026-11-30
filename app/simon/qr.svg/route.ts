import { contactQR } from "../../lib/contact-qr";

export const dynamic = "force-static";

export async function GET() {
  const { svg } = await contactQR();
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
}
