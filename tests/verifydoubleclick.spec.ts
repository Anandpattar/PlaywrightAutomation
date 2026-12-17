import {test,expect} from "@playwright/test";
test.only("verify doubleclick scenario",async ({page})=>{
    
    await page.goto("https://webdriveruniversity.com/Actions/index.html");
    await page.getByText("Double Click Me!",{exact:true}).dblclick();
 
   
    await page.waitForTimeout(5000);
 
 
})