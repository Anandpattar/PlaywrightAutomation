import {test,expect} from "@playwright/test";
test("verify url of my application",async ({page})=>{
    
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByPlaceholder("Username").fill("admin");
     await page.getByPlaceholder("Password").fill("admin123");
     await page.getByText(" Login ",{exact:true}).nth(1).click();
     await page.getByAltText("profile picture").click();
   //getByText,getByPlaceholder,getByLabel,getByAltText,
 
    await page.waitForTimeout(5000);
 

})