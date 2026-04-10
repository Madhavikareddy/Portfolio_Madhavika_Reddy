import puppeteer from "puppeteer";
import { mkdir } from "fs/promises";
import path from "path";

const SITES = [
  { name: "drsola", url: "https://drsola.health" },
  { name: "irctc", url: "https://irctc-redesign.vercel.app/" },
  { name: "carecircle", url: "https://carecircle-liart.vercel.app/" },
  { name: "brandidentity", url: "https://brandidentity-vael.vercel.app/" },
];

const OUT = path.resolve("public/screenshots");

// 2x deviceScaleFactor for retina-sharp images
const DPR = 2;

async function run() {
  await mkdir(OUT, { recursive: true });

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  for (const site of SITES) {
    console.log(`Capturing ${site.name} — ${site.url}`);

    // Desktop screenshot (1440 x 900 @ 2x = 2880 x 1800 actual pixels)
    const desktopPage = await browser.newPage();
    await desktopPage.setViewport({
      width: 1440,
      height: 900,
      deviceScaleFactor: DPR,
    });
    try {
      await desktopPage.goto(site.url, { waitUntil: "networkidle2", timeout: 40000 });
      await new Promise((r) => setTimeout(r, 3000));
      await desktopPage.screenshot({
        path: path.join(OUT, `${site.name}-desktop.png`),
        type: "png",
        clip: { x: 0, y: 0, width: 1440, height: 900 },
      });
      console.log(`  ✓ ${site.name}-desktop.png (${1440 * DPR}x${900 * DPR})`);
    } catch (err) {
      console.error(`  ✗ Desktop failed for ${site.name}:`, err.message);
    }
    await desktopPage.close();

    // Mobile screenshot (393 x 852 @ 2x = 786 x 1704 actual pixels)
    const mobilePage = await browser.newPage();
    await mobilePage.setViewport({
      width: 393,
      height: 852,
      deviceScaleFactor: DPR,
      isMobile: true,
      hasTouch: true,
    });
    await mobilePage.setUserAgent(
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
    );
    try {
      await mobilePage.goto(site.url, { waitUntil: "networkidle2", timeout: 40000 });
      await new Promise((r) => setTimeout(r, 3000));
      await mobilePage.screenshot({
        path: path.join(OUT, `${site.name}-mobile.png`),
        type: "png",
        clip: { x: 0, y: 0, width: 393, height: 852 },
      });
      console.log(`  ✓ ${site.name}-mobile.png (${393 * DPR}x${852 * DPR})`);
    } catch (err) {
      console.error(`  ✗ Mobile failed for ${site.name}:`, err.message);
    }
    await mobilePage.close();
  }

  await browser.close();
  console.log("\nDone! Retina screenshots saved to public/screenshots/");
}

run().catch(console.error);
