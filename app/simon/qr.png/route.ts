import sharp from "sharp";
import { contactQR } from "../../lib/contact-qr";

export const dynamic = "force-static";

export async function GET() {
  const { svg, size } = await contactQR();
  const png = await sharp(Buffer.from(svg)).resize(size * 12, size * 12).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
