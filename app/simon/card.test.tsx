import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import jsQR from "jsqr";
import sharp from "sharp";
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

  it.each([240, 360, 780])("keeps the mascot QR readable at %i pixels", async (size) => {
    for (const response of [await pngQR(), await qr()]) {
      const { data, info } = await sharp(Buffer.from(await response.arrayBuffer()))
        .resize(size, size).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      expect(jsQR(new Uint8ClampedArray(data), info.width, info.height)?.data).toBe(await contact().text());
      let redPixels = 0;
      for (let y = Math.floor(size * 0.4); y < size * 0.6; y++) {
        for (let x = Math.floor(size * 0.4); x < size * 0.6; x++) {
          const i = (y * size + x) * 4;
          if (data[i] > 150 && data[i + 1] < 110 && data[i + 2] < 110) redPixels++;
        }
      }
      expect(redPixels).toBeGreaterThan(20);
    }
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
    const { data, info } = await sharp(Buffer.from(svg)).resize(780, 780).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    expect(jsQR(new Uint8ClampedArray(data), info.width, info.height)?.data).toBe(await contact().text());
    expect(svg).toContain('Tiny Robot Company mascot');
  });
});
