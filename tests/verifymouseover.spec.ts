import {test,expect} from "@playwright/test";
test("verify mouseover scenario",async ({page})=>{
    
    await page.goto("https://www.amazon.com/");
    await page.locator("//*[@id='icp-nav-flyout']/a/span/span[2]/div").hover();
    await page.locator("//*[@id='nav-flyout-icp']/div[2]/ul/li[3]/a/span/span[1]").click();
   
    await page.waitForTimeout(5000);
 
 
})