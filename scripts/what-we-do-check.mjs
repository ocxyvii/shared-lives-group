import { chromium } from "playwright-core";

const results = [];
const ok = (name, pass, detail = "") => results.push({ name, pass, detail });

const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage();
const server = process.env.WWD_URL || "http://localhost:3100";

const SLUGS = ["health-access", "economic-empowerment", "advocacy-legal-support"];
const TITLES = ["Health Access", "Economic Empowerment", "Advocacy & Legal Support"];
const row = (slug) => page.locator(`a[href="/what-we-do#${slug}"]`).first();

const translateX = (el) => {
  const cs = getComputedStyle(el);
  if (cs.translate && cs.translate !== "none") return parseFloat(cs.translate);
  const t = cs.transform;
  if (!t || t === "none") return 0;
  const m = t.match(/matrix\(([^)]+)\)/);
  return m ? parseFloat(m[1].split(",")[4]) : 0;
};

try {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${server}/`, { waitUntil: "networkidle" });

  // ── Semantic structure ────────────────────────────────────────────────
  const structure = await page.evaluate(() => {
    const ul = [...document.querySelectorAll("main ul")].find((u) =>
      u.querySelector('a[href="/what-we-do#health-access"]'),
    );
    if (!ul) return null;
    const lis = [...ul.children];
    return {
      listTag: ul.tagName,
      liTag: lis[0]?.tagName,
      linkTag: lis[0]?.querySelector("a")?.tagName,
      h3s: lis.map((li) => li.querySelector("h3")?.textContent?.trim()),
      hrefs: lis.map((li) => li.querySelector("a")?.getAttribute("href")),
    };
  });
  ok("semantic: ul > li > a with h3", !!structure && structure.listTag === "UL" && structure.liTag === "LI" && structure.linkTag === "A");
  ok("three program rows", !!structure && structure.h3s.length === 3 && structure.hrefs.length === 3, structure ? structure.hrefs.join(" ") : "");
  ok("exact titles", !!structure && JSON.stringify(structure.h3s) === JSON.stringify(TITLES), structure ? structure.h3s.join("|") : "");

  for (const slug of SLUGS) {
    const count = await row(slug).count();
    ok(`links to #${slug}`, count === 1, `count=${count}`);
  }

  // ── Hover interaction (desktop) ───────────────────────────────────────
  const target = row("health-access");
  const baseBg = await target.evaluate((el) => getComputedStyle(el).backgroundColor);
  await target.hover();
  await page.waitForTimeout(320);

  const hoverBg = await target.evaluate((el) => getComputedStyle(el).backgroundColor);
  ok("hover: subtle background change", hoverBg !== baseBg, `${baseBg} → ${hoverBg}`);

  const arrowX = await target.locator('span[aria-hidden="true"]').evaluate(translateX);
  ok("hover: arrow moves", arrowX > 0.5, `translateX=${arrowX}`);

  const titleX = await target.locator("h3").evaluate(translateX);
  ok("hover: title typography shifts", titleX > 0.5, `translateX=${titleX}`);

  // Leave the row so styles reset.
  await page.mouse.move(10, 10);
  await page.waitForTimeout(320);
  const resetBg = await target.evaluate((el) => getComputedStyle(el).backgroundColor);
  ok("hover: styles reset on leave", resetBg === baseBg, resetBg);

  // ── Keyboard accessibility ────────────────────────────────────────────
  await page.goto(`${server}/`, { waitUntil: "networkidle" });
  let reached = false;
  let focusVisible = false;
  for (let i = 0; i < 20; i++) {
    await page.keyboard.press("Tab");
    const state = await page.evaluate(() => {
      const a = document.activeElement;
      return {
        href: a?.getAttribute?.("href") || null,
        fv: a ? a.matches(":focus-visible") : false,
      };
    });
    if (state.href === "/what-we-do#health-access") {
      reached = true;
      focusVisible = state.fv;
      break;
    }
  }
  await page.waitForTimeout(350);
  const focusBgSettled = await page.evaluate(() => getComputedStyle(document.activeElement).backgroundColor);
  const arrowFocusX = reached ? await target.locator('span[aria-hidden="true"]').evaluate(translateX) : 0;
  const titleFocusX = reached ? await target.locator("h3").evaluate(translateX) : 0;

  ok("keyboard: row is reachable via Tab", reached);
  ok("keyboard: focus-visible styling on row", focusVisible && focusBgSettled !== baseBg, `fv=${focusVisible} bg=${focusBgSettled}`);
  ok("keyboard: arrow responds to focus", arrowFocusX > 0.5, `translateX=${arrowFocusX}`);
  ok("keyboard: title responds to focus", titleFocusX > 0.5, `translateX=${titleFocusX}`);

  // ── Activation navigates to the right anchor ──────────────────────────
  await page.goto(`${server}/`, { waitUntil: "networkidle" });
  await target.scrollIntoViewIfNeeded();
  await target.click();
  await page.waitForURL(/\/what-we-do#health-access/, { timeout: 5000 }).catch(() => {});
  await page.waitForTimeout(300);
  ok("click: navigates to programme anchor", page.url().endsWith("/what-we-do#health-access"), page.url());
  const anchorExists = await page.locator("#health-access").count();
  ok("click: target anchor exists", anchorExists === 1, `count=${anchorExists}`);

  // ── Mobile: arrow on same row as number, title below ──────────────────
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${server}/`, { waitUntil: "networkidle" });
  const m = await row("advocacy-legal-support").evaluate((el) => {
    const num = el.querySelector("span");
    const arrow = el.querySelector('span[aria-hidden="true"]');
    const title = el.querySelector("h3");
    const r = (n) => n.getBoundingClientRect();
    return {
      arrowVisible: r(arrow).width > 0 && getComputedStyle(arrow).visibility !== "hidden",
      sameRow: Math.abs(r(num).top - r(arrow).top) < 12,
      titleBelow: r(title).top > r(num).top,
      tapWidth: r(el).width,
    };
  });
  ok("mobile: arrow visible", m.arrowVisible);
  ok("mobile: number and arrow share a row", m.sameRow);
  ok("mobile: title below the meta row", m.titleBelow);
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
