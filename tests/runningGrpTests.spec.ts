import {test,expect,chromium} from "@playwright/test";

//before executing this test execute createUserJson.spec.ts because here direct url used

test.describe('grp1', async ()=>{
//execution command :
// npx playwright test --headed --project=chromium tests/runningGrpTests.spec.ts -g "grp1"
test("verify clicking on profile",async ({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
    await page.getByAltText("profile picture",{exact:true}).click();
    await page.waitForTimeout(5000);

})

test("verify about section",async ({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
  await page.getByAltText("profile picture").click();
 await page.getByText("About",{exact:true}).click();
        
    await page.waitForTimeout(5000);
})

})

// Execute Commond:: npx playwright test --headed --project=chromium tests/runningGrpTests.spec.ts ---grep "@sanity"
test("verify clicking on profile2",{ tag:['@sanity']},async ({page})=>{  // another approach for tag name

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
    await page.getByAltText("",{exact:true}).click();
    await page.waitForTimeout(5000);


})

// Execute Commond:: npx playwright test --headed --project=chromium tests/runningGrpTests.spec.ts ---grep "@regression"
test("verify about section @regression",async ({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
  await page.getByAltText("profile picture").click();
 await page.getByText("About",{exact:true}).click();
    
    
    await page.waitForTimeout(5000);
})

