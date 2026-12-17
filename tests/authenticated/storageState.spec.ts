// To achieve the below test case without login page navigation we need to create authentiction with help of userjson
//To create user.json,  run the userjson.spec.ts test 
 
import { test } from "@playwright/test";
test("verify url of my application", async ({ page }) => {
 
  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index", { waitUntil: "domcontentloaded" });
  //{ waitUntil: "domcontentloaded" } :::: Waits until the HTML document is parsed
  await page.getByAltText("profile picture", { exact: true }).click();
})
 
test("verify url of my application2", async ({ page }) => {
  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
  await page.getByAltText("profile picture").click();
  await page.getByText("About", { exact: true }).click();
})
