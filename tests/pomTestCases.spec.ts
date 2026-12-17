    import {test,Page,expect} from "@playwright/test";
import { LoginPage } from "./pages/LoginPage";
import dotenv from "dotenv";
import testdata from "./testdata/testdata.json";
import { DashboardPage } from "./pages/DashboardPage";
dotenv.config({ path: './tests/testdata/.env' });

test.use({
    storageState: {
        cookies: [],
        origins: []
    }
});
test("verifylogin to orangeHrm app",async ({page})=>{
   
  const loginpage=new LoginPage(page);

 const baseUrl= process.env.baseUrl;
 const dashboardUrl=process.env.dashboardUrl;

  if (!baseUrl) {
    throw new Error("baseUrl is not set in the environment");
  }

  if (!dashboardUrl) {
    throw new Error("dashboardUrl is not set in the environment");
  }

await loginpage.enterUrl(baseUrl);
await loginpage.loginToApp(testdata.userdata.username,testdata.userdata.password);
await expect(page).toHaveURL(dashboardUrl, { timeout: 15000 });


})

test("verify aboutUS CTA functionality in hrm dashboard",async ({page})=>{
   
  const loginpage=new LoginPage(page);
  const dashbaordpage=new DashboardPage(page);
  
 const baseUrl= process.env.baseUrl;
 const dashboardUrl=process.env.dashboardUrl;

  if (!baseUrl) {
    throw new Error("baseUrl is not set in the environment");
  }

  if (!dashboardUrl) {
    throw new Error("dashboardUrl is not set in the environment");
  }

await loginpage.enterUrl(baseUrl);
await loginpage.loginToApp(testdata.userdata.username,testdata.userdata.password);
await expect(page).toHaveURL(dashboardUrl,{timeout: 15000});
await dashbaordpage.clickProfilePic();
await dashbaordpage.clickAboutCTA();
await page.waitForTimeout(5000);

})

