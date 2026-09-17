import { chromium } from "playwright-core";

const results = [];
const ok = (name, pass, detail = "") => results.push({ name, pass, detail });

const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage();
const server = process.env.IMPACT_URL || "http://localhost:3100";

const section = () => page.locator('section[aria-labelledby="impact-heading"]');

const EXPECTED = [
  ["Over a dozen", "Peer educators trained on rights education and psychosocial support."],
  ["Dozens", "Community members connected to health services through outreach campaigns."],
  ["A measurable increase", "In community members accessing care following supportive partnerships with local health facilities."],
  ["Dozens", "Community members trained in income-generating skills."],
];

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

  const rows = section().locator("ul.border-b li");
  ok("four impact statements", (await rows.count()) === 4, `count=${await rows.count()}`);

  let allExact = true;
  let detail = "";
  for (let i = 0; i < EXPECTED.length; i++) {
    const [figure, statement] = EXPECTED[i];
    const row = rows.nth(i);
    const figText = (await row.locator("p").nth(0).innerText()).trim();
    const stText = (await row.locator("p").nth(1).innerText()).replace(/\s+/g, " ").trim();
    if (figText !== figure || stText !== statement) {
      allExact = false;
      detail += `${i}: "${figText}" | "${stText}"; `;
    }
  }
  ok("exact verified language for all four", allExact, detail);

  const body = await section().innerText();
  const numeric = body.match(/[0-9]/g);
  ok("no precise/fabricated numbers anywhere", !numeric, numeric ? numeric.join("") : "none");

  ok("honesty note present", body.includes("report only what we can verify"));

  // Editorial, not a dashboard: no charts, no per-stat boxes, single column.
  ok("no dashboard charts (no svg)", (await section().locator("svg").count()) === 0);
  ok("no per-stat card containers", (await section().locator("article, [role='status']").count()) === 0);
  const columnCount = await section().locator("ul.border-b li p").count();
  ok("single vertical list (2 units per row)", columnCount === EXPECTED.length * 2, `p=${columnCount}`);

  // No unsupported causal claim — "following" states sequence, not cause.
  ok(
    "causal language avoided",
    body.includes("following supportive partnerships") && !body.includes("because of supportive partnerships"),
  );

  ok("link to full impact page", (await section().locator('a[href="/impact"]').count()) === 1);

  // ── Mobile: stacked figure then statement ─────────────────────────────
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${server}/`, { waitUntil: "networkidle" });
  const m = await section().locator("ul.border-b li").first().evaluate((li) => {
    const ps = [...li.querySelectorAll("p")];
    const r = ps.map((p) => p.getBoundingClientRect());
    return { figTop: r[0].top, stTop: r[1].top };
  });
  ok("mobile: figure above statement", m.stTop > m.figTop, `fig=${Math.round(m.figTop)} st=${Math.round(m.stTop)}`);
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