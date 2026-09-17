import { chromium } from "playwright-core";

const results = [];
const ok = (name, pass, detail = "") =>
  results.push({ name, pass, detail });

const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage();
const server = process.env.HEADER_URL || "http://localhost:3100";

const isMenuHidden = () =>
  page.evaluate(() => {
    const el = document.getElementById("mobile-menu");
    if (!el) return true;
    const cs = getComputedStyle(el);
    return (
      el.getAttribute("aria-hidden") === "true" &&
      (el.hasAttribute("inert") || cs.opacity === "0") &&
      cs.pointerEvents === "none"
    );
  });

const isMenuShown = () =>
  page.evaluate(() => {
    const el = document.getElementById("mobile-menu");
    if (!el) return false;
    const cs = getComputedStyle(el);
    return el.getAttribute("aria-hidden") === "false" || (el.hasAttribute("inert") === false && cs.opacity !== "0");
  });

try {
  // ── MOBILE ─────────────────────────────────────────────────────────────
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${server}/`, { waitUntil: "networkidle" });

  const toggle = page.getByRole("button", { name: "Open menu" }).first();
  const toggleCount = await toggle.count();
  ok("mobile: one visible toggle", toggleCount === 1, `count=${toggleCount}`);
  if (toggleCount) {
    ok("toggle aria-expanded=false initially", (await toggle.getAttribute("aria-expanded")) === "false");
    ok("toggle aria-controls=mobile-menu", (await toggle.getAttribute("aria-controls")) === "mobile-menu");
  }

  // Enter opens the menu
  await toggle.focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(350);

  const openToggle = page.locator('button[aria-expanded="true"]').first();
  ok("Enter: aria-expanded true", (await openToggle.count()) === 1);
  ok("Enter: menu visible", await isMenuShown());

  const active = await page.evaluate(() => document.activeElement?.getAttribute("href") || document.activeElement?.tagName);
  ok("Enter: focus moved into menu link", String(active).includes("/about"), `active=${active}`);

  // Tab cycles within menu (trap): press Tab 12 times, active must stay inside #mobile-menu
  let trapped = true;
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Tab");
    const inside = await page.evaluate(() =>
      document.activeElement ? document.getElementById("mobile-menu")?.contains(document.activeElement) : false,
    );
    if (!inside) { trapped = false; break; }
  }
  ok("Tab: focus trapped inside menu (12 steps)", trapped);

  // Shift+Tab from first link wraps to last
  await page.evaluate(() => document.querySelector('#mobile-menu a[href="/about"]')?.focus());
  await page.keyboard.press("Shift+Tab");
  const afterWrap = await page.evaluate(() => document.activeElement?.getAttribute("href"));
  ok("Shift+Tab: wraps to last link", afterWrap === "/contact", `active=${afterWrap}`);

  // Escape closes and returns focus to toggle
  await page.keyboard.press("Escape");
  await page.waitForTimeout(350);
  ok("Escape: menu hidden", await isMenuHidden());
  ok("Escape: aria-expanded false", (await toggle.getAttribute("aria-expanded")) === "false");
  const focusBack = await page.evaluate(() => document.activeElement?.getAttribute("aria-controls"));
  ok("Escape: focus returned to toggle", focusBack === "mobile-menu", `active controls=${focusBack}`);

  // Enter navigates and closes on link click
  await toggle.focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(350);
  await page.getByRole("link", { name: /The Team/ }).first().click();
  await page.waitForTimeout(400);
  ok("link click: navigates to /team", page.url().endsWith("/team"));
  ok("link click: menu closed", await isMenuHidden());

  // ── DESKTOP ────────────────────────────────────────────────────────────
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${server}/`, { waitUntil: "networkidle" });

  const nav = page.locator('nav[aria-label="Primary"]');
  ok("desktop: primary nav visible", await nav.isVisible());
  const links = await nav.locator("a").allTextContents();
  ok("desktop: nav has 4 items (About/WhatWeDo/Impact/Team)", links.length === 4, links.join("|"));

  const cta = page.locator('header a[href="/contact"]:visible').first();
  ok("desktop: Contact CTA visible", await cta.isVisible());
  const headerTop = await page.evaluate(() => {
    const h = document.querySelector("header");
    return h && (h.className.includes("bg-transparent"));
  });
  ok("desktop at top: transparent header", headerTop);

  await page.mouse.move(500, 400);
  await page.evaluate(() => window.scrollTo(0, 400));
  await page.waitForTimeout(500);
  const headerScrolled = await page.evaluate(() => {
    const h = document.querySelector("header");
    return h && (h.className.includes("bg-background") || h.className.includes("backdrop-blur"));
  });
  ok("scroll: background + separation added", headerScrolled);

  // mobile toggle hidden on desktop
  const mobileToggleVisible = await page.getByRole("button", { name: "Open menu" }).isVisible();
  ok("desktop: mobile toggle hidden", !mobileToggleVisible);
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