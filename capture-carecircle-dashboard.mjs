import puppeteer from "puppeteer";
import { mkdir } from "fs/promises";
import path from "path";

const OUT = path.resolve("public/screenshots");
const DPR = 2;
const url = "https://carecircle-liart.vercel.app/";

async function clickButton(page, keywords) {
  return page.evaluate((kw) => {
    const els = Array.from(document.querySelectorAll("button, a, [role='button']"));
    for (const k of kw) {
      const match = els.find((e) => e.textContent?.toLowerCase().includes(k));
      if (match) { match.click(); return match.textContent?.trim(); }
    }
    return null;
  }, keywords);
}

async function run() {
  await mkdir(OUT, { recursive: true });
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: DPR });

  console.log("1. Loading CareCircle...");
  await page.goto(url, { waitUntil: "networkidle2", timeout: 40000 });
  await new Promise((r) => setTimeout(r, 2000));

  // Click through onboarding
  console.log("2. Clicking through onboarding...");
  for (let i = 0; i < 8; i++) {
    const clicked = await clickButton(page, ["skip", "continue", "next", "get started", "let's go", "start"]);
    if (clicked) {
      console.log(`   Step ${i + 1}: clicked "${clicked}"`);
      await new Promise((r) => setTimeout(r, 2500));
    } else {
      console.log(`   No more clickable buttons at step ${i + 1}`);
      break;
    }
  }

  console.log("   Current URL:", page.url());
  await new Promise((r) => setTimeout(r, 2000));
  await page.screenshot({
    path: path.join(OUT, "carecircle-after-onboarding.png"),
    type: "png",
    clip: { x: 0, y: 0, width: 1440, height: 900 },
  });
  console.log("   ✓ carecircle-after-onboarding.png");

  // Try common dashboard routes
  console.log("3. Trying dashboard routes...");
  const routes = ["/dashboard", "/home", "/app", "/main", "/overview"];
  for (const route of routes) {
    const testUrl = url.replace(/\/$/, "") + route;
    try {
      const resp = await page.goto(testUrl, { waitUntil: "networkidle2", timeout: 8000 });
      const status = resp?.status();
      const text = await page.evaluate(() => document.body.innerText.substring(0, 150));
      console.log(`   ${route} → ${status} | "${text.substring(0, 80).replace(/\n/g, " ")}..."`);
      if (status === 200 && !text.toLowerCase().includes("welcome to carecircle") && !text.toLowerCase().includes("404")) {
        await new Promise((r) => setTimeout(r, 2000));
        await page.screenshot({
          path: path.join(OUT, "carecircle-dashboard.png"),
          type: "png",
          clip: { x: 0, y: 0, width: 1440, height: 900 },
        });
        console.log(`   ✓ carecircle-dashboard.png (from ${route})`);
        break;
      }
    } catch {
      console.log(`   ${route} → timeout/error`);
    }
  }

  await browser.close();
  console.log("\nDone!");
}

run().catch(console.error);
