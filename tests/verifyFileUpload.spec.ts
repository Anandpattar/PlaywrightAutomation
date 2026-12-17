import { test, expect } from '@playwright/test';
 
test('file upload scenario', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');
  await page.setInputFiles("//*[@id='file-upload']", ["src/sample.csv"]);
  //await page.setInputFiles("//*[@id='file-upload']", ["tests/src/demo.txt","tests/src/demo2.txt"]);// for multiple file
  await page.locator("//*[@id='file-submit']").click();
  await page.waitForTimeout(5000);
 
});