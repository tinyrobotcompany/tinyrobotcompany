import QRCode from "qrcode";
import { contact } from "../../data/contact";

export const dynamic = "force-static";

export async function GET() {
  const svg = await QRCode.toString(contact.url, {
    type: "svg", errorCorrectionLevel: "M", margin: 4,
    color: { dark: "#000000", light: "#ffffff" },
  });
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
}
