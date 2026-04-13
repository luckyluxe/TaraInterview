import { Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, Page } from '@playwright/test';

setDefaultTimeout(30000);

let browser: Browser;

Before(async function () {
  browser = await chromium.launch({ headless: !process.env.HEADLESS || process.env.HEADLESS !== 'false' });
  const context = await browser.newContext();
  this.page = await context.newPage() as Page;
});

After(async function () {
  await browser?.close();
});
