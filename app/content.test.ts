/**
 * Content guards: checks over the site's source text that catch the kind
 * of mistakes a reviewer would (stale facts, dead links, leaked names).
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(tsx?|css)$/.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : [];
  });
}

const files = sourceFiles(join(ROOT, "app")).map((path) => ({
  path: relative(ROOT, path),
  text: readFileSync(path, "utf8"),
}));

const occurrences = (pattern: RegExp) =>
  files.filter((f) => pattern.test(f.text)).map((f) => f.path);

describe("confidentiality", () => {
  it("never names the former employer", () => {
    expect(occurrences(/forvia|faurecia|siemens/i)).toEqual([]);
  });

  it("publishes only Simon's explicitly approved personal mobile", () => {
    expect(occurrences(/gmail\.com/i)).toEqual([]);
    for (const file of files) {
      const text = file.path === "app/data/contact.ts"
        ? file.text.replaceAll("+33631292338", "").replaceAll("+33 6 31 29 23 38", "")
        : file.text;
      expect(text, file.path).not.toMatch(/\+33\s?6/i);
    }
  });
});

describe("stale or inconsistent facts", () => {
  it("never leads with the day rate (fixed prices first)", () => {
    expect(occurrences(/DAY_RATE_EUR\)\}\s*<span className=\{styles\.unit\}>\/ day/)).toEqual([]);
    expect(occurrences(/from \{euro\(DAY_RATE_EUR\)\} \/ day/)).toEqual([]);
  });

  it("has no leftover placeholder projects", () => {
    expect(occurrences(/Signal Sketchbook|Small Voice|Servo Loom|Retina Kit/)).toEqual([]);
  });

  it("states one location (Anywhere), not Brussels or Paris", () => {
    expect(occurrences(/Brussels/)).toEqual([]);
    // Tempo's Paris-region transit is a product fact, not the studio's location.
    expect(occurrences(/Paris/).filter((p) => p !== "app/data/works.ts")).toEqual([]);
    expect(occurrences(/→ anywhere|↔ Anywhere/)).toEqual([]);
  });

  it("gives ten years leading AI engineering in the About section", () => {
    const page = files.find((f) => f.path === "app/page.tsx")!.text;
    expect(page).toMatch(/ten years <span className=\{styles\.serif\}>leading AI engineering/);
    expect(page).not.toMatch(/and eight <span/);
  });

  it("shows Switchboard first on the bench, before the featured project", () => {
    const page = files.find((f) => f.path === "app/page.tsx")!.text;
    const bench = page.slice(page.indexOf("className={styles.bento}"));
    const switchboard = bench.indexOf("<ShowcaseCard work={w(\"switchboard\")}");
    expect(switchboard).toBeGreaterThan(-1);
    expect(switchboard).toBeLessThan(bench.indexOf("styles.cardFeature"));
  });

  it("has no dated availability like 'Q4 2026', '2 slots' or 'Booking 2027'", () => {
    expect(occurrences(/Q4 2026|2 slots|2 \/ Q4|Booking 2027/i)).toEqual([]);
  });

  it("describes languages one way (no 'Any, in writing' or 'translation app')", () => {
    expect(occurrences(/Any, in writing|translation app|anyLanguage/)).toEqual([]);
  });

  it("uses the current headline, not the old hardware-first one", () => {
    expect(occurrences(/Small machines|large ideas|misbehave/)).toEqual([]);
    expect(occurrences(/Serious AI/).length).toBeGreaterThan(0);
  });

  it("stays cloud-agnostic in the consulting copy", () => {
    const consulting = ["app/page.tsx", "app/data/services.ts", "app/privacy/page.tsx"];
    for (const f of files.filter((x) => consulting.includes(x.path))) {
      expect(f.text.match(/Azure/g)?.length ?? 0, f.path).toBeLessThanOrEqual(1);
    }
  });
});

describe("links", () => {
  it("has no dead '#' links", () => {
    expect(occurrences(/href="#"/)).toEqual([]);
  });

  it("opens external links safely", () => {
    for (const f of files) {
      for (const tag of f.text.match(/<a\b[^>]*target="_blank"[^>]*>/g) ?? []) {
        expect(tag, f.path).toMatch(/rel="[^"]*noopener[^"]*"/);
      }
    }
  });
});

describe("canonical domain", () => {
  it("uses www for absolute site URLs (the bare domain's redirect drops the path)", () => {
    expect(occurrences(/https:\/\/tinyrobotcompany\.io/)).toEqual([]);
  });
});

describe("removed on request", () => {
  it("drops filler and dated copy", () => {
    expect(occurrences(/Deepest in manufacturing|2018 → 2026|not named for confidentiality|Coffee-to-commit|Workshop live|Simon@/)).toEqual([]);
  });
});
