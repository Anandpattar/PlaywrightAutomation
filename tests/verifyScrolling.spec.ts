import {test,expect} from "@playwright/test";
test.only("verify scrolling scenario",async ({page})=>{
    
    await page.goto("https://webdriveruniversity.com/Scrolling/index.html");
     await page.locator("//*[@id='zone4']").scrollIntoViewIfNeeded();
     await page.waitForTimeout(5000);
})