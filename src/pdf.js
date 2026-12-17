const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");

async function exportResume() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.emulateMedia({ media: "print" });
    await page.goto(pathToFileURL("index.html").href);
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: "Asif-Shahriar-CV.pdf", format: "A4", tagged: true });
  } finally {
    await browser.close();
  }
}

exportResume();
