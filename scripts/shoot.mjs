import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const CHROME_PATHS = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
];

const executablePath = CHROME_PATHS.find((p) => fs.existsSync(p));
if (!executablePath) {
  console.error("No Chrome/Edge executable found.");
  process.exit(1);
}

const baseUrl = process.env.SHOOT_URL || "http://localhost:3000";
const outDir = process.env.SHOOT_OUT || path.join(process.cwd(), ".screenshots");

fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu-sandbox"],
});

try {
  // 1. Desktop 1440x900
  const dCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const dPage = await dCtx.newPage();
  const desktopErrors = [];
  dPage.on("pageerror", (err) => desktopErrors.push(err.message));
  dPage.on("console", (msg) => {
    if (msg.type() === "error") desktopErrors.push(msg.text());
  });

  // Skip boot overlay for screenshot clarity (already tested separately)
  await dPage.addInitScript(() => {
    sessionStorage.setItem("sanket-boot-seen", "1");
  });

  await dPage.goto(baseUrl, { waitUntil: "networkidle" });
  await dPage.evaluate(() => document.fonts.ready);
  await dPage.waitForTimeout(500);

  // Scroll down gradually to trigger all lazy-loaded sections & scroll reveals
  const totalHeight = await dPage.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y <= totalHeight; y += 700) {
    await dPage.evaluate((pos) => window.scrollTo(0, pos), y);
    await dPage.waitForTimeout(120);
  }
  await dPage.evaluate(() => window.scrollTo(0, 0));
  await dPage.waitForTimeout(500);

  // Full-page desktop screenshot
  await dPage.screenshot({
    path: path.join(outDir, "final-desktop-full.png"),
    fullPage: true,
  });

  // Individual screenshots of Phase 2D sections
  for (const id of ["arsenal", "github", "journey", "contact"]) {
    const el = await dPage.$(`#${id}`);
    if (el) {
      await el.evaluate((node) => node.scrollIntoView({ block: "start" }));
      await dPage.waitForTimeout(450);
      await dPage.screenshot({
        path: path.join(outDir, `final-desktop-${id}.png`),
      });
    }
  }

  const desktopOverflow = await dPage.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth
  );
  const brokenImages = await dPage.evaluate(() =>
    Array.from(document.images)
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.src)
  );
  const loadedFonts = await dPage.evaluate(() =>
    [...new Set(Array.from(document.fonts).filter((f) => f.status === "loaded").map((f) => f.family))]
  );

  // Check SEO & case study routes
  const routeChecks = [];
  for (const route of ["/work/guru-sai-suppliers", "/work/hotel-management-pos", "/sitemap.xml", "/robots.txt"]) {
    const res = await dPage.goto(`${baseUrl}${route}`, { waitUntil: "domcontentloaded" });
    routeChecks.push(`${route}:${res?.status()}`);
  }

  await dCtx.close();

  // 2. Tablet 768x1024 overflow check
  const tCtx = await browser.newContext({
    viewport: { width: 768, height: 1024 },
  });
  const tPage = await tCtx.newPage();
  await tPage.addInitScript(() => sessionStorage.setItem("sanket-boot-seen", "1"));
  await tPage.goto(baseUrl, { waitUntil: "networkidle" });
  const tabletOverflow = await tPage.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth
  );
  await tCtx.close();

  // 3. Mobile 375x812 + full-page screenshot
  const mCtx = await browser.newContext({
    viewport: { width: 375, height: 812 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const mPage = await mCtx.newPage();
  const mobileErrors = [];
  mPage.on("pageerror", (err) => mobileErrors.push(err.message));
  mPage.on("console", (msg) => {
    if (msg.type() === "error") mobileErrors.push(msg.text());
  });
  await mPage.addInitScript(() => sessionStorage.setItem("sanket-boot-seen", "1"));
  await mPage.goto(baseUrl, { waitUntil: "networkidle" });
  await mPage.evaluate(() => document.fonts.ready);

  const mHeight = await mPage.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y <= mHeight; y += 700) {
    await mPage.evaluate((pos) => window.scrollTo(0, pos), y);
    await mPage.waitForTimeout(100);
  }
  await mPage.evaluate(() => window.scrollTo(0, 0));
  await mPage.waitForTimeout(400);

  await mPage.screenshot({
    path: path.join(outDir, "final-mobile-full.png"),
    fullPage: true,
  });
  const mobileOverflow = await mPage.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth
  );
  await mCtx.close();

  // 4. Reduced motion check
  const rCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  const rPage = await rCtx.newPage();
  await rPage.goto(baseUrl, { waitUntil: "networkidle" });
  const h1Visible = await rPage.locator("h1").first().isVisible();
  await rCtx.close();

  console.log(
    JSON.stringify(
      {
        desktopErrors,
        mobileErrors,
        desktopOverflow,
        tabletOverflow,
        mobileOverflow,
        brokenImages,
        loadedFonts,
        routeChecks,
        reducedMotionH1Visible: h1Visible,
      },
      null,
      2
    )
  );
} finally {
  await browser.close();
}
