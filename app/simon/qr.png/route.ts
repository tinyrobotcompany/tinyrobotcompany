import QRCode from "qrcode";
import { contactVCard } from "../../data/contact";

export const dynamic = "force-static";

export async function GET() {
  const png = await QRCode.toBuffer(contactVCard, {
    type: "png", errorCorrectionLevel: "M", margin: 4, scale: 12,
    color: { dark: "#000000", light: "#ffffff" },
  });
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
