import { chromium } from "playwright-core";

const results = [];
const ok = (name, pass, detail = "") => results.push({ name, pass, detail });
const server = process.env.HEADER_URL || "http://localhost:3100";

const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage();

try {
  for (const [label, width, height] of [
    ["mobile", 390, 844],
    ["desktop", 1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto(`${server}/`, { waitUntil: "networkidle" });
    const footer = page.locator("footer");

    ok(`${label}: footer visible`, await footer.isVisible());
    ok(`${label}: brand name`, (await footer.getByText("Shared Lives Group").count()) > 0);
    ok(
      `${label}: exact tagline`,
      (await footer.getByText("Youth-led community organisation based in rural Kenya.", { exact: true }).count()) > 0,
    );

    const navHrefs = await footer.locator('nav[aria-label="Footer"] a').evaluateAll((els) =>
      els.map((e) => e.getAttribute("href")),
    );
    ok(
      `${label}: footer nav = 5 real routes`,
      JSON.stringify(navHrefs) === JSON.stringify(["/about", "/what-we-do", "/impact", "/team", "/contact"]),
      navHrefs.join("|"),
    );

    const bodyText = await footer.innerText();
    ok(`${label}: [EMAIL] placeholder`, bodyText.includes("[EMAIL]"));
    ok(`${label}: [PHONE] placeholder`, bodyText.includes("[PHONE]"));
    ok(`${label}: [LOCATION] placeholder`, bodyText.includes("[LOCATION]"));
    ok(`${label}: [PRIVACY POLICY] placeholder`, bodyText.includes("[PRIVACY POLICY]"));
    ok(`${label}: [ACCESSIBILITY STATEMENT] placeholder`, bodyText.includes("[ACCESSIBILITY STATEMENT]"));
    ok(`${label}: copyright line`, /©\s*\d{4}\s*shared lives group/i.test(bodyText));

    // No invented social / external accounts in the footer
    const external = await footer.locator('a[href^="http"], a[href^="mailto:"], a[href^="tel:"]').count();
    ok(`${label}: no fabricated social/contact links`, external === 0, `external=${external}`);

    // Every anchor has a functioning target (internal → 200)
    const anchors = await footer.locator("a").evaluateAll((els) =>
      els.map((e) => e.getAttribute("href")).filter(Boolean),
    );
    ok(`${label}: all footer anchors have hrefs`, anchors.length === 5, anchors.join("|"));

    // No horizontal overflow
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    ok(`${label}: no horizontal overflow`, overflow <= 1, `overflow=${overflow}px`);
  }

  // Internal targets resolve
  for (const href of ["/about", "/what-we-do", "/impact", "/team", "/contact"]) {
    const res = await page.request.get(`${server}${href}`);
    ok(`route ${href} resolves`, res.status() === 200, `status=${res.status()}`);
  }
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