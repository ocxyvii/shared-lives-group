import { chromium } from "playwright-core";

const results = [];
const ok = (name, pass, detail = "") => results.push({ name, pass, detail });

const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage();
const server = process.env.ECON_URL || "http://localhost:3100";

const section = () => page.locator('section[aria-labelledby="economic-story-heading"]');
const figure = () => section().locator("figure").first();
const frameBox = () => figure().locator("> div").first().boundingBox();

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

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${server}/`, { waitUntil: "networkidle" });

  // ── Content ───────────────────────────────────────────────────────────
  const heading = (await section().locator("#economic-story-heading").innerText()).trim();
  ok("headline: proposed direction used verbatim", heading === "Skills create opportunity.", heading);

  const kicker = (await section().locator("p").first().innerText()).trim();
  ok("kicker: ECONOMIC EMPOWERMENT", kicker === "ECONOMIC EMPOWERMENT", kicker);

  const body = await section().innerText();
  ok("copy: tangible explanation present", body.includes("Members learn by doing, supported by peer coaches"));

  for (const item of ["Crochet", "Tailoring", "Beadwork"]) {
    ok(`training listed: ${item}`, body.includes(item));
  }
  for (const item of ["Local markets", "Tourist markets"]) {
    ok(`market listed: ${item}`, body.includes(item));
  }

  // ── No invented figures ───────────────────────────────────────────────
  const numeric = body.match(/[0-9]/g);
  ok("no invented figures (no digits in section)", !numeric, numeric ? numeric.join("") : "none");
  const currency = body.match(/(KSh|KES|\$|€|£)/gi);
  ok("no currency/income figures", !currency, currency ? currency.join("") : "none");
  ok("no invented quotation", (await section().locator("blockquote").count()) === 0);

  // ── Supporting details use a definition list ──────────────────────────
  ok("small supporting details use <dl>", (await section().locator("dl dt").count()) === 2, `dt=${await section().locator("dl dt").count()}`);

  // ── Photography / missing asset ───────────────────────────────────────
  const slot = (await figure().innerText()).toLowerCase();
  ok(
    "missing photography clearly identified, craft process named",
    slot.includes("photograph not yet supplied") && slot.includes("craft process"),
    slot.replace(/\s+/g, " ").trim(),
  );

  // ── Visually differs from What We Do ──────────────────────────────────
  const bg = await section().evaluate((el) => getComputedStyle(el).backgroundColor);
  ok("visual difference: muted band background", bg !== "rgba(0, 0, 0, 0)" && bg !== "rgb(255, 255, 255)", bg);
  ok(
    "no What We Do program rows repeated here",
    (await section().locator('a[href^="/what-we-do#"]').count()) === 0,
  );
  ok("no card grid (no article/card elements)", (await section().locator("article").count()) === 0);

  // ── Responsive image ──────────────────────────────────────────────────
  const dBox = await frameBox();
  const dAspect = dBox.width / dBox.height;
  ok("desktop: portrait craft image (~4:5)", Math.abs(dAspect - 0.8) < 0.06, `aspect=${dAspect.toFixed(2)}`);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${server}/`, { waitUntil: "networkidle" });
  const mBox = await frameBox();
  const mAspect = mBox.width / mBox.height;
  ok("mobile: wide craft image (~3:2)", Math.abs(mAspect - 1.5) < 0.08, `aspect=${mAspect.toFixed(2)}`);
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
