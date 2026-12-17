import {test,expect} from "@playwright/test";
test("verify url of my application",async ({page})=>{
    
    await page.goto("https://www.google.com/");
    //await page.getByText("Images",{exact:true}).click();
   // await page.getByLabel("Gmail ").click();
  // await page.getByLabel("Search",{exact:true}).fill("biswa");//enter value in textbox
    //expect(page).toHaveURL("https://webdriveruniversity.com/Contact-Us/contactus.html");
    await page.waitForTimeout(5000);
 
 
})