import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { allWorks, fullName, getWork, namesAt, repoUrl, works } from "./works";

const publicFile = (src: string) => join(process.cwd(), "public", src);

describe("works data", () => {
  it("has unique slugs and catalogue numbers", () => {
    expect(new Set(works.map((w) => w.slug)).size).toBe(works.length);
    expect(new Set(works.map((w) => w.no)).size).toBe(works.length);
  });

  it("uses URL-safe slugs", () => {
    for (const w of works) expect(w.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it.each(works.map((w) => [w.slug, w] as const))("%s has complete content", (_slug, w) => {
    expect(w.tagline.length).toBeGreaterThan(10);
    expect(w.summary.length).toBeGreaterThan(20);
    expect(w.intro.length).toBeGreaterThanOrEqual(1);
    expect(w.highlights).toHaveLength(4);
    expect(w.flow).toHaveLength(3);
    expect(w.stack.length).toBeGreaterThan(0);
    expect(w.fallbackVersion).toMatch(/^v\d+\.\d+\.\d+$/);
    expect(w.status.today.length).toBeGreaterThan(10);
    expect(w.status.next.length).toBeGreaterThan(5);
    expect(w.status.availability.length).toBeGreaterThan(10);
  });

  it("explains where the data goes for every app", () => {
    for (const w of works.filter((x) => x.beta)) expect(w.dataNote?.length, w.slug).toBeGreaterThan(0);
  });

  it("keeps hidden projects off the site", () => {
    expect(allWorks.find((w) => w.slug === "pico-pie")?.hidden).toBe(true);
    expect(getWork("pico-pie")).toBeUndefined();
    expect(works.some((w) => w.hidden)).toBe(false);
  });

  it.each(works.map((w) => [w.slug, w] as const))("%s references images that exist", (_slug, w) => {
    if (w.icon) expect(existsSync(publicFile(w.icon)), w.icon).toBe(true);
    if (w.visual?.kind === "screen") {
      for (const img of [w.visual, ...(w.visual.more ?? [])]) expect(existsSync(publicFile(img.src)), img.src).toBe(true);
    }
    if (w.visual?.kind === "family") {
      for (const c of w.visual.characters) expect(existsSync(publicFile(c.src)), c.src).toBe(true);
    }
  });

  it("only offers beta access for TestFlight apps", () => {
    for (const w of works) expect(Boolean(w.beta)).toBe(w.stage === "TestFlight beta");
  });

  it("links straight to released tools instead of a waitlist", () => {
    for (const w of works) expect(Boolean(w.get), w.slug).toBe(w.stage === "Released");
    for (const w of works.filter((x) => x.get)) expect(w.get!.href, w.slug).toMatch(/^https:\/\//);
  });

  it("shows Switchboard as a released tool with screenshots", () => {
    const sb = getWork("switchboard");
    expect(sb?.stage).toBe("Released");
    expect(sb?.get?.href).toBe("https://github.com/tinyrobotcompany/Switchboard#install-macos");
    expect(sb?.visual?.kind).toBe("screen");
    if (sb?.visual?.kind === "screen") {
      expect(sb.visual.frame).toBe("browser");
      expect(sb.visual.more?.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("offers every Switchboard install route: Homebrew on macOS and Linux, and the signed apt repository", () => {
    const routes = getWork("switchboard")?.get?.routes ?? [];
    expect(routes.map((r) => r.platform)).toEqual(["macOS and Linux", "Ubuntu 24.04+ and Debian 13+"]);
    expect(routes[0].command).toBe("brew install tinyrobotcompany/tap/switchboard");
    expect(routes[1].href).toBe("https://github.com/tinyrobotcompany/Switchboard#install-linux");
    expect(getWork("switchboard")?.status.availability).toMatch(/Linux/);
  });

  it("names the works at each stage, for the status ticker", () => {
    expect(namesAt("TestFlight beta")).toBe("Voxa · Déjà Groove");
    expect(namesAt("Prototype")).toBe("Tempo · Waveform One");
    expect(namesAt("Released")).toBe("Switchboard");
  });

  it("looks works up by slug", () => {
    expect(getWork("voxa")?.name.lead).toBe("Voxa");
    expect(getWork("does-not-exist")).toBeUndefined();
  });
});

describe("works helpers", () => {
  const dg = getWork("deja-groove")!;

  it("joins two-part names with a space", () => {
    expect(fullName(dg)).toBe("Déjà Groove");
    expect(fullName(getWork("tempo")!)).toBe("Tempo");
  });

  it("builds GitHub repo URLs", () => {
    expect(repoUrl(getWork("tempo")!)).toBe("https://github.com/tinyrobotcompany/Tempo");
  });
});
