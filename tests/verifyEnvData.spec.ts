import {test,expect} from "@playwright/test";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

const envPath = path.resolve(
    process.cwd(),
    'tests',
    'testdata',
    '.env'
);
const envResult = dotenv.config({ path: envPath });
 
//loading the dotenv file


test.only("verify url of my application with env data",async ({page})=>{
   
  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  
    const username=process.env.uname_hrm;
    console.log(username,"++++++");
    const password=process.env.password_hrm;
    console.log(password,"++++++");
    if (!username || !password) {
      throw new Error('uname_hrm and password_hrm must be set in the environment');
    }
 

 await page.getByPlaceholder('Username').fill(username);
await page.getByPlaceholder('Password').fill(password);
    await page.getByRole('button', { name: 'Login' }).click();
     await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
   await page.waitForLoadState('domcontentloaded');
})




