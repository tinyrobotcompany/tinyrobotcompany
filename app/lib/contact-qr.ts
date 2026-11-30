import { readFile } from "node:fs/promises";
import path from "node:path";
import QRCode from "qrcode";
import { contactVCard } from "../data/contact";

/** One SVG source keeps the displayed PNG and printable SVG identical. */
export async function contactQR() {
  const options = { errorCorrectionLevel: "H" as const, margin: 4 };
  const size = QRCode.create(contactVCard, options).modules.size + 8;
  const svg = await QRCode.toString(contactVCard, { ...options, type: "svg" });
  const mascot = await readFile(path.join(process.cwd(), "public/brand/mascot.svg"), "utf8");
  // A small centre patch uses only a fraction of the high error-correction budget.
  const patch = 11;
  const start = (size - patch) / 2;
  const robot = mascot.replace(/<svg[^>]*>/, `<svg x="${start + 1}" y="${start + 1}" width="9" height="9" viewBox="0 0 300 320" shape-rendering="geometricPrecision" aria-label="Tiny Robot Company mascot">`);
  return {
    size,
    svg: svg.replace("</svg>", `<rect x="${start}" y="${start}" width="${patch}" height="${patch}" fill="white"/>${robot}</svg>`),
  };
}
