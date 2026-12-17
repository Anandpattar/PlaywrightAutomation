import {test,expect} from "@playwright/test";
test("verify click and hold",async ({page})=>{
    
    await page.goto("https://webdriveruniversity.com/Actions/index.html");
    await page.getByText("Click and Hold!",{exact:true}).click({delay:5000});
    await page.waitForTimeout(5000);
 
 
})