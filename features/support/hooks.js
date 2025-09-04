const { Before, After, setDefaultTimeout } = require('@cucumber/cucumber');

setDefaultTimeout(60 * 1000); // 60 seconds

Before(async function () {
  this.browser = await this.launchBrowser();
  this.page = await this.browser.newPage(); // ✅ Now works
  await this.page.goto('https://rahulshettyacademy.com/seleniumPractise/#/', { timeout: 30000 });
});

After(async function () {
  if (this.page) {
    await this.page.close();
  }
  await this.closeBrowser();
});
