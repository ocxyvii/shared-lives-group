import { chromium } from "playwright-core";

const results = [];
const ok = (name, pass, detail = "") => results.push({ name, pass, detail });

const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage();
const server = process.env.BEYOND_URL || "http://localhost:3100";

const section = () => page.locator('section[aria-labelledby="beyond-numbers-heading"]');

const CONCEPT =
  "The work is about whether people can access care, understand their rights, build livelihoods and participate in their communities with dignity.";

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

  const h2 = section().locator('h2[id="beyond-numbers-heading"]');
  ok("section heading exists", (await h2.count()) === 1);
  const heading = (await h2.innerText()).replace(/\s+/g, " ").trim();
  ok("concept is the core statement, verbatim", heading === CONCEPT, heading);

  const body = await section().innerText();
  ok("kicker 'Beyond numbers'", body.includes("Beyond numbers"));
  ok(
    "stats-are-not-the-whole-story framing",
    body.includes("Statistics show who we reach.")
      && body.includes("They cannot show what changes for a person."),
  );

  // Not a quotation / testimonial: no quote marks, no blockquote, no speaker,
  // no invented beneficiary.
  const quotes = body.match(/["“”]/g);
  ok("statement is not wrapped in quotation marks", !quotes, quotes ? quotes.join("") : "none");
  ok("no blockquote (not a testimonial)", (await section().locator("blockquote").count()) === 0);
  ok(
    "no invented beneficiary details",
    !/(called|named|aged|name is|her name|his name)[ .]/i.test(body),
  );
  ok("no attribution line", !/says|said|recalls|remembers/i.test(body));

  ok("dignity is the accountable outcome", body.includes("Dignity cannot — yet dignity is the outcome we answer to."));

  // Image pairing: placeholder is honest — no real photo yet.
  ok("no real <img> supplied (authentic image unavailable)", (await section().locator("img").count()) === 0);
  ok(
    "placeholder marks the missing asset",
    body.includes("Peer work in the community") && body.includes("photograph not yet supplied"),
  );
  ok("CTAs: See our impact", (await section().locator('a[href="/impact"]').count()) === 1);
  ok("CTAs: Our story", (await section().locator('a[href="/about"]').count()) === 1);

  // Editorial composition: image left of text on desktop, text first on mobile.
  await page.setViewportSize({ width: 1440, height: 900 });
  await section().evaluate((el) => el.scrollIntoView({ block: "center" }));
  await page.waitForTimeout(250);
  const geo = await section().evaluate((el) => {
    const img = el.querySelector("figure > div[class*='aspect']");
    const txt = el.querySelector("div.lg\\:col-span-7");
    if (!img || !txt) return null;
    const a = img.getBoundingClientRect();
    const b = txt.getBoundingClientRect();
    return { imgL: a.left, imgR: a.right, txtL: b.left, txtR: b.right, imgT: a.top, txtT: b.top };
  });
  ok(
    "desktop: image left of text",
    !!geo && geo.imgR < geo.txtL,
    geo ? `imgR=${Math.round(geo.imgR)} txtL=${Math.round(geo.txtL)}` : "missing node",
  );

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${server}/`, { waitUntil: "networkidle" });
  const m = await section().evaluate((el) => {
    const h = el.querySelector("h2");
    const txt = h?.closest(".lg\\:col-span-7");
    const img = el.querySelector("figure > div[class*='aspect']");
    if (!txt || !img) return null;
    const t = txt.getBoundingClientRect();
    const i = img.getBoundingClientRect();
    return { txtT: t.top, imgT: i.top };
  });
  ok("mobile: text above image", !!m && m.txtT < m.imgT, m ? `txt=${Math.round(m.txtT)} img=${Math.round(m.imgT)}` : "missing node");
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