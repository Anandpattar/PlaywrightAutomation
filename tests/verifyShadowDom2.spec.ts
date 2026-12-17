import {test,expect,chromium} from "@playwright/test";
test.only("verify Shadow Dom  scenario2",async ({page})=>{
 
    await page.goto("https://www.playwrightautomation.com/shadow-dom-lab.html?utm_source=chatgpt.com");
    await page.getByTestId("shadow-email").fill("test");
     await page.waitForTimeout(5000);
 
})