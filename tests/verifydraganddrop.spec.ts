import {test,expect} from "@playwright/test";
test.only("verify drag and drop scenario",async ({page})=>{
    
    await page.goto("https://webdriveruniversity.com/Actions/index.html");
    await page.getByText("DRAG ME TO MY TARGET!",{exact:true}).dragTo(page.getByText("DROP HERE!",{exact:true}));
    await page.waitForTimeout(5000);
 
 
})