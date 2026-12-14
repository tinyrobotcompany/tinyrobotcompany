import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { allPosts, formatDate, getPagePost, getPost, isExported, isPublished, posts, postRobots, postsForWork, type Post } from "./blog";
import { getWork } from "./works";
import { rssFeed } from "../lib/rss";

describe("blog posts", () => {
  it("have unique, URL-safe slugs", () => {
    expect(new Set(posts.map((p) => p.slug)).size).toBe(posts.length);
    for (const p of posts) expect(p.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("have valid dates, newest first", () => {
    for (const p of posts) expect(Number.isNaN(Date.parse(p.date))).toBe(false);
    const dates = posts.map((p) => p.date);
    expect([...dates].sort().reverse()).toEqual(dates);
  });

  it("only link to projects that exist", () => {
    for (const p of posts) for (const slug of p.works) expect(getWork(slug), `${p.slug} → ${slug}`).toBeDefined();
  });

  it("have a summary and a body", () => {
    for (const p of posts) {
      expect(p.summary.length).toBeGreaterThan(40);
      expect(p.body.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("finds posts by slug and by project", () => {
    expect(getPost(posts[0].slug)).toBe(posts[0]);
    expect(postsForWork("voxa").length).toBeGreaterThan(0);
  });

  it("leaves hidden posts out of the blog, the pages and the feed", () => {
    const hidden = allPosts.filter((p) => p.hidden);
    expect(hidden.length).toBeGreaterThan(0);
    for (const p of hidden) {
      expect(getPost(p.slug)).toBeUndefined();
      expect(rssFeed()).not.toContain(`/blog/${p.slug}/`);
    }
  });

  it("keeps embargoed posts out until their publishAt time", () => {
    const base: Post = { slug: "x", title: "x", date: "2026-12-14", summary: "", tags: [], works: [], body: [] };
    const embargoed = { ...base, publishAt: "2026-12-14T07:30:00+01:00" };
    expect(isPublished(embargoed, Date.parse("2026-12-14T07:29:00+01:00"))).toBe(false);
    expect(isPublished(embargoed, Date.parse("2026-12-14T07:30:00+01:00"))).toBe(true);
    expect(isPublished(base)).toBe(true);
    expect(isPublished({ ...embargoed, hidden: true }, Date.parse("2027-01-01T00:00:00Z"))).toBe(false);
  });

  it("exports an embargoed post's page at once, so a link sent before the rebuild still works", () => {
    const base: Post = { slug: "x", title: "x", date: "2026-12-14", summary: "", tags: [], works: [], body: [] };
    const embargoed = { ...base, publishAt: "2026-12-14T07:30:00+01:00" };
    expect(isExported(embargoed)).toBe(true);
    expect(isExported(base)).toBe(true);
    expect(isExported({ ...embargoed, hidden: true })).toBe(false);
    for (const p of posts) expect(getPagePost(p.slug)).toBe(p);
    for (const p of allPosts.filter((x) => x.hidden)) expect(getPagePost(p.slug)).toBeUndefined();
  });

  it("keeps an embargoed page out of search engines until its publishAt time", () => {
    const base: Post = { slug: "x", title: "x", date: "2026-12-14", summary: "", tags: [], works: [], body: [] };
    const embargoed = { ...base, publishAt: "2026-12-14T07:30:00+01:00" };
    expect(postRobots(embargoed, Date.parse("2026-12-14T07:29:00+01:00"))).toEqual({ index: false, follow: false });
    expect(postRobots(embargoed, Date.parse("2026-12-14T07:30:00+01:00"))).toBeUndefined();
    expect(postRobots(base)).toBeUndefined();
  });

  it("have a valid publishAt with a time-zone offset when embargoed", () => {
    for (const p of allPosts.filter((x) => x.publishAt)) {
      expect(p.publishAt, p.slug).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?([+-]\d{2}:\d{2}|Z)$/);
      expect(p.publishAt!.slice(0, 10), p.slug).toBe(p.date);
    }
  });

  it("formats dates in British English", () => {
    expect(formatDate("2026-11-17")).toBe("17 November 2026");
  });
});

describe("RSS feed", () => {
  const xml = rssFeed();

  it("lists every post with an absolute www link", () => {
    for (const p of posts) expect(xml).toContain(`<link>https://www.tinyrobotcompany.io/blog/${p.slug}/</link>`);
  });

  it("escapes XML special characters", () => {
    expect(xml).not.toMatch(/&(?!amp;|lt;|gt;|quot;)/);
  });
});

describe("old /log/ addresses", () => {
  type Route = { route: string; redirect?: string; statusCode?: number };
  const routes: Route[] = JSON.parse(readFileSync("public/staticwebapp.config.json", "utf8")).routes ?? [];
  const target = (path: string) => routes.find((r) => r.route === path);
  /** The posts that were published at /log/ before the rename (v1.3.0). Posts added later never had a /log/ address. */
  const moved = ["no-ai-keys-on-devices", "deja-groove-local-first", "shipping-side-projects-like-production"];

  it("redirect every post that was at /log/ to its /blog/ page", () => {
    for (const slug of moved) expect(target(`/log/${slug}*`)).toEqual({ route: `/log/${slug}*`, redirect: `/blog/${slug}/`, statusCode: 301 });
  });

  it("redirect the feed and the index, after the posts", () => {
    expect(target("/log/feed.xml")?.redirect).toBe("/blog/feed.xml");
    expect(target("/log/*")?.redirect).toBe("/blog/");
    expect(target("/log")?.redirect).toBe("/blog/");
    const catchAll = routes.findIndex((r) => r.route === "/log/*");
    for (const slug of moved) expect(routes.findIndex((r) => r.route === `/log/${slug}*`)).toBeLessThan(catchAll);
  });
});
