import { chromium } from "playwright-core";

const results = [];
const ok = (name, pass, detail = "") => results.push({ name, pass, detail });

const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage();
const server = process.env.WWA_URL || "http://localhost:3100";

const heading = () => page.locator("#who-we-are-heading");
const support = () =>
  page.getByText(/Our work covers health and rights education, legal support/).first();
const section = () => page.locator('section[aria-labelledby="who-we-are-heading"]');

try {
  // Overflow across breakpoints
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${server}/`, { waitUntil: "networkidle" });
    const { scroll, client } = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
    }));
    ok(`w${width}: no horizontal overflow`, scroll <= client + 1, `scroll=${scroll} client=${client}`);
  }

  // ── DESKTOP ────────────────────────────────────────────────────────────
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${server}/`, { waitUntil: "networkidle" });

  const hText = (await heading().innerText()).replace(/\s+/g, " ").trim();
  ok(
    "desktop: exact statement",
    hText ===
      "We are a community based organisation founded and led by young people from the communities we serve.",
    hText,
  );

  const sText = (await support().innerText()).replace(/\s+/g, " ").trim();
  ok(
    "desktop: exact supporting text",
    sText ===
      "Our work covers health and rights education, legal support, and economic empowerment programs, alongside advocacy at the local and national level.",
    sText,
  );

  const label = await section().locator("p").first().innerText();
  ok("desktop: uppercase WHO WE ARE label", label.trim() === "WHO WE ARE", label);

  const hBox = await heading().boundingBox();
  const sBox = await support().boundingBox();
  ok(
    "desktop: two columns — support sits to the right",
    sBox.x > hBox.x + hBox.width,
    `hRight=${Math.round(hBox.x + hBox.width)} sLeft=${Math.round(sBox.x)}`,
  );
  ok(
    "desktop: wide gutter between columns",
    sBox.x - (hBox.x + hBox.width) > 80,
    `gutter=${Math.round(sBox.x - (hBox.x + hBox.width))}`,
  );

  // No cards / icon boxes: statement + support are direct text, not boxed.
  const boxed = await section().evaluate((el) => {
    const nodes = [el.querySelector("#who-we-are-heading"), ...el.querySelectorAll("p")];
    return nodes.some((n) => {
      const cs = getComputedStyle(n);
      const hasBorder = parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderLeftWidth) > 0;
      const opaqueBg = cs.backgroundColor !== "rgba(0, 0, 0, 0)" && cs.backgroundColor !== "transparent";
      return hasBorder || opaqueBg;
    });
  });
  ok("desktop: no card/icon-box containers", !boxed);

  // Subtle transition — a 1px vertical hairline at the section foot
  const hairline = await section().evaluate((el) => {
    const spans = [...el.querySelectorAll("span")];
    return spans.some((s) => {
      const r = s.getBoundingClientRect();
      return r.width <= 2 && r.height >= 48;
    });
  });
  ok("desktop: transition hairline present", hairline);

  // ── MOBILE ─────────────────────────────────────────────────────────────
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${server}/`, { waitUntil: "networkidle" });

  const mh = await heading().boundingBox();
  const ms = await support().boundingBox();
  ok(
    "mobile: recomposed as stacked statement then support",
    ms.y > mh.y + mh.height,
    `hBottom=${Math.round(mh.y + mh.height)} sTop=${Math.round(ms.y)}`,
  );
  ok(
    "mobile: statement fits viewport",
    mh.x + mh.width <= 391,
    `right=${Math.round(mh.x + mh.width)}`,
  );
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
