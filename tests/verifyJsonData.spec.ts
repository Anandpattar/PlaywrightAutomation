import {test,expect} from "@playwright/test";
import fs from "fs";
import path from "path";



 const filePath = path.resolve(process.cwd(), "tests/testdata/testdata.json");

const testData = JSON.parse(
    fs.readFileSync(filePath, "utf-8")
);
// Verify file path
console.log("File path:", filePath);


test.only("verify url of my application with json data",async ({page})=>{
   
  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  

  await page.getByPlaceholder('Username').fill(testData.userdata.username);
  await page.getByPlaceholder('Password').fill(testData.userdata.password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
  await page.waitForLoadState('domcontentloaded');
})
