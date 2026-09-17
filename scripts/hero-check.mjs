import { chromium } from "playwright-core";

const results = [];
const ok = (name, pass, detail = "") => results.push({ name, pass, detail });

const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage();
const server = process.env.HERO_URL || "http://localhost:3100";

const heroFigure = () =>
  page.locator('main figure', { hasText: "Community outreach" }).first();

const frameBox = async () => {
  const frame = heroFigure().locator("> div").first();
  return frame.boundingBox();
};

try {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${server}/`, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(() => {
      const de = document.documentElement;
      return { scroll: de.scrollWidth, client: de.clientWidth };
    });
    ok(
      `w${width}: no horizontal overflow`,
      overflow.scroll <= overflow.client + 1,
      `scroll=${overflow.scroll} client=${overflow.client}`,
    );
  }

  // ── MOBILE ─────────────────────────────────────────────────────────────
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${server}/`, { waitUntil: "networkidle" });

  const h1 = page.locator("main h1").first();
  const h1Text = (await h1.innerText()).replace(/\s+/g, " ").trim();
  ok(
    "mobile: headline is Community. Dignity. Opportunity.",
    h1Text === "Community. Dignity. Opportunity.",
    h1Text,
  );

  const h1Box = await h1.boundingBox();
  ok("mobile: headline fits viewport", !!h1Box && h1Box.x + h1Box.width <= 391, `right=${h1Box && Math.round(h1Box.x + h1Box.width)}`);

  const eyebrow = page.locator("main p").first();
  const eyebrowText = (await eyebrow.innerText()).trim();
  ok(
    "mobile: uppercase eyebrow",
    eyebrowText === "YOUTH-LED • COMMUNITY-BASED • RURAL KENYA",
    eyebrowText,
  );

  const primary = page.getByRole("link", { name: /Our Work/ }).first();
  const secondary = page.getByRole("link", { name: /Who We Are/ }).first();
  ok("mobile: primary CTA visible", await primary.isVisible());
  ok("mobile: secondary CTA visible", await secondary.isVisible());

  const supportVisible = await page
    .getByText(/working with intersex, transgender and gender non-conforming communities/)
    .first()
    .isVisible();
  ok("mobile: organisation description visible", supportVisible);

  const mFrame = await frameBox();
  const mAspect = mFrame ? mFrame.width / mFrame.height : 0;
  ok("mobile: image is a wide band (~3:2)", Math.abs(mAspect - 1.5) < 0.08, `aspect=${mAspect.toFixed(2)}`);

  // Recomposed order: headline → image → supporting text → actions
  const order = await page.evaluate(() => {
    const h1 = document.querySelector("main h1")?.getBoundingClientRect();
    const fig = [...document.querySelectorAll("main figure")].find((f) =>
      f.textContent?.includes("Community outreach"),
    )?.getBoundingClientRect();
    const support = [...document.querySelectorAll("main p")].find((p) =>
      p.textContent?.includes("working with intersex"),
    )?.getBoundingClientRect();
    return { h1: h1?.top, fig: fig?.top, support: support?.top };
  });
  ok(
    "mobile: recomposed order headline → image → support",
    order.h1 < order.fig && order.fig < order.support,
    `h1=${Math.round(order.h1)} fig=${Math.round(order.fig)} support=${Math.round(order.support)}`,
  );

  const ctaFullWidth = await primary.evaluate((el) => {
    const p = el.parentElement.getBoundingClientRect();
    return el.getBoundingClientRect().width / p.width > 0.9;
  });
  ok("mobile: primary CTA spans the row", ctaFullWidth);

  // ── DESKTOP ────────────────────────────────────────────────────────────
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${server}/`, { waitUntil: "networkidle" });

  const dFrame = await frameBox();
  const dAspect = dFrame ? dFrame.width / dFrame.height : 0;
  ok("desktop: image is a portrait column (~4:5)", Math.abs(dAspect - 0.8) < 0.06, `aspect=${dAspect.toFixed(2)}`);

  const dH1 = await page.locator("main h1").first().boundingBox();
  ok(
    "desktop: image column sits right of headline",
    dFrame.x > dH1.x + dH1.width,
    `h1Right=${Math.round(dH1.x + dH1.width)} imgLeft=${Math.round(dFrame.x)}`,
  );

  const dSupport = await page
    .getByText(/working with intersex, transgender and gender non-conforming communities/)
    .first()
    .boundingBox();
  ok(
    "desktop: support text sits under the headline (not in image column)",
    dSupport.x + dSupport.width <= dFrame.x,
    `supportRight=${Math.round(dSupport.x + dSupport.width)} imgLeft=${Math.round(dFrame.x)}`,
  );

  ok("desktop: primary CTA not stretched", !(await primary.evaluate((el) => el.getBoundingClientRect().width > 320)));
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
