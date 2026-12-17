import {test,expect} from "@playwright/test";
test.only("verify alert scenario",async ({page})=>{
    
    await page.goto("https://webdriveruniversity.com/Popup-Alerts/index.html");
    page.on("dialog",async (alert) =>{
        console.log( await alert.type(),"+++",await alert.message());
         alert.accept();
      //   alert.dismiss();
        await page.waitForTimeout(5000);
 
 
    })
    // await page.locator("//*[@id='button4']").click()
    
    await page.waitForTimeout(5000);
 
 
})