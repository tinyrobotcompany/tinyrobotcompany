import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";
import { Ticker } from "./components/Ticker";
import LegalNotice from "./legal/page";
import Privacy from "./privacy/page";
import Join from "./join/page";
import BlogIndex from "./blog/page";
import Newsletter from "./newsletter/page";
import { posts } from "./data/blog";
import { works } from "./data/works";
import { legal, socials } from "./data/site";

describe("site chrome", () => {
  const footer = renderToStaticMarkup(<SiteFooter />);
  const header = renderToStaticMarkup(<SiteHeader />);

  it("links the legal notice and privacy policy from every page", () => {
    expect(footer).toContain('href="/legal"');
    expect(footer).toContain('href="/privacy"');
  });

  it("links every social channel, including LinkedIn", () => {
    for (const s of socials) expect(footer).toContain(`href="${s.href}"`);
    expect(footer).toContain("linkedin.com/in/simon-holmes-phd");
  });

  it("puts Services first in the navigation", () => {
    const order = ["/#services", "/#record", "/#works", "/#signal"].map((h) => header.indexOf(`href="${h}"`));
    expect(order.every((i) => i >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });
});

describe("status ticker", () => {
  const html = renderToStaticMarkup(<Ticker />);

  it("lists every work by stage, Switchboard as out now", () => {
    expect(html).toContain("Voxa · Déjà Groove");
    expect(html).toContain("Tempo · Waveform One");
    expect(html).toMatch(/Out now: <em>Switchboard<\/em>/);
  });
});

describe("legal notice", () => {
  const html = renderToStaticMarkup(<LegalNotice />);

  it("names the publisher, publication director and host", () => {
    expect(html).toContain(legal.publisher);
    expect(html).toContain(legal.host.name);
    expect(html).toMatch(/Publication director/);
  });

  it("gives the company's registered details", () => {
    expect(legal.publisher).toBe("TINY ROBOT COMPANY (TRC)");
    expect(html).toContain("SAS (société par actions simplifiée)");
    expect(html).toContain("133 433 292");
    expect(html).toContain("133 433 292 00017");
    expect(html).toContain("RNE");
    expect(html).toContain("62.02A");
    expect(html).toContain("3 allée de Malezieu, 92290 Châtenay-Malabry, France");
  });

  it("gives the share capital and the publication director", () => {
    expect(html).toMatch(/Share capital<\/dt>\s*<dd>€1,000<\/dd>/);
    expect(html).toContain("Dr Simon Holmes, Président");
  });

  it("no longer says the company is being set up", () => {
    expect(html).not.toMatch(/being set up|once the company is registered|as an individual/i);
  });

  it("marks the VAT number as pending until it is issued", () => {
    expect(legal.vatNumber).toBeNull();
    expect(html).toMatch(/VAT number<\/dt>\s*<dd><span[^>]*>\[Pending: not yet issued\]/);
  });
});

describe("privacy policy", () => {
  const html = renderToStaticMarkup(<Privacy />);

  it("names the company as data controller", () => {
    expect(html).toMatch(/The data controller is TINY ROBOT COMPANY \(TRC\), SAS/);
  });

  it("states there are no cookies or analytics", () => {
    expect(html).toMatch(/no cookies/i);
  });

  it("explains client-data handling and GDPR rights", () => {
    expect(html).toContain("Client data in AI work");
    expect(html).toContain("CNIL");
  });
});

describe("join page", () => {
  const html = renderToStaticMarkup(<Join />);

  it("lists every product, with consent and a privacy link", () => {
    for (const w of works.filter((x) => !x.get)) expect(html).toContain(`value="${w.slug}"`);
    expect(html).not.toContain('value="switchboard"');
    expect(html).toContain('name="consent"');
    expect(html).toContain('href="/privacy/"');
  });
});

describe("privacy policy covers sign-ups", () => {
  it("explains the waitlist and beta form", () => {
    expect(renderToStaticMarkup(<Privacy />)).toContain("Waitlists and betas");
  });
});

describe("blog", () => {
  it("lists every post", () => {
    const html = renderToStaticMarkup(<BlogIndex />);
    for (const p of posts) expect(html).toMatch(new RegExp(`href="/blog/${p.slug}/?"`));
  });

  it("is linked from the header and footer", () => {
    expect(renderToStaticMarkup(<SiteHeader />)).toMatch(/href="\/blog\/?"/);
    expect(renderToStaticMarkup(<SiteFooter />)).toMatch(/href="\/blog\/?"/);
  });
});

describe("newsletter", () => {
  it("has a sign-up page with consent and a privacy link", () => {
    const html = renderToStaticMarkup(<Newsletter />);
    expect(html).toContain('name="email"');
    expect(html).toContain('name="consent"');
    expect(html).toContain('href="/privacy/"');
  });

  it("is linked from the footer and offered on the blog", () => {
    expect(renderToStaticMarkup(<SiteFooter />)).toMatch(/href="\/newsletter\/?"/);
    expect(renderToStaticMarkup(<BlogIndex />)).toContain("The Weekly Brief");
  });

  it("is covered by the privacy policy", () => {
    expect(renderToStaticMarkup(<Privacy />)).toContain("The Weekly Brief newsletter");
  });
});
