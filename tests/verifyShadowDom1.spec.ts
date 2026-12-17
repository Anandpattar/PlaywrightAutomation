import {test,expect,chromium} from "@playwright/test";
test("verify Shadow Dom scenario",async ()=>{
 
    
  const context = await chromium.launchPersistentContext(
        "C:/Users/hp/Documents/ChromeProfile",
        {
            channel: "chrome",
            headless: false
        }
    );
 
    const page=await context.newPage();
    await page.goto("chrome://settings/");
    await page.locator("#searchInput").fill("test");
     await page.waitForTimeout(5000);
 
})