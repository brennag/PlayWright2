import { test as base, chromium, Browser } from '@playwright/test';

type Fixtures = {
  browser: Browser;
};

export const test = base.extend<Fixtures>({
  browser: async ({}, use) => {
    const browser = await chromium.launch({ headless: false });
    await use(browser);
    await browser.close();
  },
});

export { expect } from '@playwright/test';