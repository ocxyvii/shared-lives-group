import { chromium } from "playwright-core";

const results = [];
const ok = (name, pass, detail = "") => results.push({ name, pass, detail });

const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage();
const server = process.env.VISUAL_URL || "http://localhost:3100";

const storyFigure = () =>
  page.locator("main figure", { hasText: "photograph not yet supplied" }).first();

const frameBox = async () => storyFigure().locator("> div").first().boundingBox();

try {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${server}/`, { waitUntil: "networkidle" });
    const { scroll, client } = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
    }));
    ok(`w${width}: no horizontal overflow`, scroll <= client + 1, `scroll=${scroll} client=${client}`);
  }

  // ── DOM position: after Who We Are, before What We Do ─────────────────
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${server}/`, { waitUntil: "networkidle" });

  const between = await page.evaluate(() => {
    const wwa = document.getElementById("who-we-are-heading");
    const wwd = document.getElementById("what-we-do-heading");
    const fig = [...document.querySelectorAll("main figure")].find((f) =>
      f.textContent?.includes("photograph not yet supplied"),
    );
    if (!wwa || !wwd || !fig) return null;
    const pos = (a, b) =>
      a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? true : false;
    return { afterWwa: pos(wwa, fig), beforeWwd: pos(fig, wwd), hasBlockquote: !!fig.closest("section")?.querySelector("blockquote") };
  });
  ok("DOM: sits after Who We Are", !!between && between.afterWwa);
  ok("DOM: sits before What We Do", !!between && between.beforeWwd);
  ok("no invented quotation (no blockquote)", !!between && !between.hasBlockquote);

  // ── Missing asset clearly identified ──────────────────────────────────
  const tag = (await storyFigure().innerText()).toLowerCase();
  ok(
    "missing asset is clearly identified",
    tag.includes("photograph not yet supplied"),
    tag.replace(/\s+/g, " ").trim(),
  );

  // ── Full-bleed ────────────────────────────────────────────────────────
  const dBox = await frameBox();
  const dViewport = await page.evaluate(() => document.documentElement.clientWidth);
  ok(
    "desktop: full-bleed to viewport edges",
    Math.abs(dBox.x) <= 1 && Math.abs(dBox.width - dViewport) <= 1,
    `x=${Math.round(dBox.x)} w=${Math.round(dBox.width)} vw=${dViewport}`,
  );

  const dAspect = dBox.width / dBox.height;
  ok("desktop: cinematic band (~21:9)", Math.abs(dAspect - 21 / 9) < 0.12, `aspect=${dAspect.toFixed(2)}`);

  // ── Mobile ────────────────────────────────────────────────────────────
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${server}/`, { waitUntil: "networkidle" });

  const mBox = await frameBox();
  const mViewport = await page.evaluate(() => document.documentElement.clientWidth);
  ok(
    "mobile: full-bleed to viewport edges",
    Math.abs(mBox.x) <= 1 && Math.abs(mBox.width - mViewport) <= 1,
    `x=${Math.round(mBox.x)} w=${Math.round(mBox.width)} vw=${mViewport}`,
  );
  const mAspect = mBox.width / mBox.height;
  ok(
    "mobile: portrait crop preserves subject (~4:5)",
    Math.abs(mAspect - 0.8) < 0.06,
    `aspect=${mAspect.toFixed(2)}`,
  );

  // ── Performance: no parallax / fixed backgrounds, no eager image ──────
  const heavy = await page.evaluate(() => {
    const fig = [...document.querySelectorAll("main figure")].find((f) =>
      f.textContent?.includes("photograph not yet supplied"),
    );
    const scroller = fig?.querySelector("img");
    const parallax = [...document.querySelectorAll("main *")].some((el) => {
      const cs = getComputedStyle(el);
      return cs.backgroundAttachment === "fixed";
    });
    return { parallax, eagerImg: scroller ? scroller.getAttribute("loading") !== "lazy" || scroller.getAttribute("fetchpriority") === "high" : false };
  });
  ok("no parallax (no fixed backgrounds)", !heavy.parallax);
  ok("no eager/priority image in the pause", !heavy.eagerImg);
} catch (err) {
  results.push({ name: "UNCAUGHT", pass: false, detail: String(err) });
} finally {
  await browser.close();
}

let failed = 0;
for (const r of results) {
  if (!r.pass) failed++;
  console.log(`${r.pass ? "PASS" : "FAIL"}  ${r.name}${r.detail ? `  (${r.detail})` : ""}`);
}
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
