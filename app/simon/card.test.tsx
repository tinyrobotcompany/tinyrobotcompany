import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import jsQR from "jsqr";
import { PNG } from "pngjs";
import { GET as pngQR } from "./qr.png/route";
import Card, { metadata } from "./page";
import { GET as contact } from "./contact.vcf/route";
import { GET as qr } from "./qr.svg/route";
import { booking, EMAIL } from "../data/site";

const url = "https://www.tinyrobotcompany.io/simon/";

describe("conference contact card", () => {
  it("offers contact saving, direct contact and the existing booking destination", () => {
    const html = renderToStaticMarkup(<Card />);
    for (const text of ["Dr Simon Holmes", "Founder", "Tiny Robot Company", EMAIL]) expect(html).toContain(text);
    for (const href of ["/simon/contact.vcf", "tel:+33631292338", "mailto:" + EMAIL, booking.url!, "/simon/qr.png"]) expect(html).toContain('href="' + href + '"');
    expect(html).toContain('src="/simon/qr.png"');
    expect(metadata.alternates).toEqual({ canonical: url });
    const heading = html.match(/<h1[^>]*>(.*?)<\/h1>/)![1];
    expect(heading).not.toMatch(/<br/);
    expect(heading).toBe("Dr <em>Simon</em> Holmes");
    expect(heading.replace(/<[^>]*>/g, "")).toBe("Dr Simon Holmes");
  });

  it("downloads a PNG containing a complete offline contact", async () => {
    const html = renderToStaticMarkup(<Card />);
    expect(html).toContain('download="simon-holmes-qr.png"');
    const response = await pngQR();
    expect(response.headers.get("Content-Type")).toBe("image/png");
    const png = PNG.sync.read(Buffer.from(await response.arrayBuffer()));
    expect(png.width).toBeGreaterThanOrEqual(600);
    expect(png.width).toBe(png.height);
    const decoded = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);
    expect(decoded?.data).toBe(await contact().text());
  });

  it("exports a complete vCard with CRLF lines and the approved number", async () => {
    const response = contact();
    expect(response.headers.get("Content-Type")).toContain("text/vcard");
    expect(response.headers.get("Content-Disposition")).toBe('attachment; filename="simon-holmes-trc.vcf"');
    const text = await response.text();
    const lines = text.split("\r\n");
    expect(lines).toEqual(expect.arrayContaining(["BEGIN:VCARD", "VERSION:3.0", "N:Holmes;Simon;;Dr;", "FN:Dr Simon Holmes", "ORG:Tiny Robot Company", "TITLE:Founder", "TEL;TYPE=CELL:+33631292338", "EMAIL;TYPE=INTERNET:" + EMAIL, "URL:https://www.tinyrobotcompany.io/", "END:VCARD"]));
    expect(text.replaceAll("\r\n", "")).not.toMatch(/[\r\n]/);
    expect(lines.every(line => Buffer.byteLength(line) <= 75)).toBe(true);
  });

  it("embeds contact details in the QR instead of a website address", async () => {
    const response = await qr();
    expect(response.headers.get("Content-Type")).toContain("image/svg+xml");
    const svg = await response.text();
    const size = Number(svg.match(/viewBox="0 0 (\d+) /)![1]);
    const scale = 8;
    const width = size * scale;
    const pixels = new Uint8ClampedArray(width * width * 4).fill(255);
    // qrcode emits horizontal one-module-high strokes; rasterise the actual SVG for an independent decoder.
    const path = svg.match(/stroke="#000000" d="([^"]+)"/)![1];
    let x = 0, y = 0;
    for (const token of path.matchAll(/([Mmh])([\d.]+)(?: ([\d.]+))?/g)) {
      if (token[1] === "M") { x = Number(token[2]); y = Number(token[3]); }
      else if (token[1] === "m") { x += Number(token[2]); y += Number(token[3]); }
      else {
        const length = Number(token[2]);
        expect(x).toBeGreaterThanOrEqual(4);
        expect(y).toBeGreaterThanOrEqual(4);
        expect(x + length).toBeLessThanOrEqual(size - 4);
        for (let py = (y - 0.5) * scale; py < (y + 0.5) * scale; py++) {
          for (let px = x * scale; px < (x + length) * scale; px++) {
            const offset = (py * width + px) * 4;
            pixels[offset] = pixels[offset + 1] = pixels[offset + 2] = 0;
          }
        }
        x += length;
      }
    }
    expect(jsQR(pixels, width, width)?.data).toBe(await contact().text());
  });
});
