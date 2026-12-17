import {test,expect} from "@playwright/test";
test("verify url of my application",async ({page})=>{
    
    await page.goto("https://webdriveruniversity.com/Contact-Us/contactus.html");
    await page.locator("//input[@type='submit']").click();
    expect(page).toHaveURL("https://webdriveruniversity.com/Contact-Us/contactus.html");
    await page.waitForTimeout(5000);
 
 
})