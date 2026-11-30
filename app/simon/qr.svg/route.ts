import QRCode from "qrcode";
import { contactVCard } from "../../data/contact";

export const dynamic = "force-static";

export async function GET() {
  const svg = await QRCode.toString(contactVCard, {
    type: "svg", errorCorrectionLevel: "M", margin: 4,
    color: { dark: "#000000", light: "#ffffff" },
  });
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
}
