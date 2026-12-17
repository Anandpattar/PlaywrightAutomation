import {test,expect,chromium} from "@playwright/test";
test.only('file download scenario', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/download');
  const [downloadpages]=await Promise.all([
    page.waitForEvent("download"),
    page.getByText("sample.csv",{exact:true}).click()
  ])
    
await downloadpages.saveAs("src/" + downloadpages.suggestedFilename());
 
  await page.waitForTimeout(5000);
 
});