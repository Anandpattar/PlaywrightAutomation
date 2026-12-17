import { test as setup, expect } from '@playwright/test';
 
//create playwright/.auth directory and create user.json file
//mention path of created file in playwrightconfig file
 
const authfile = "playwright/.auth/user.json";
setup("Storage state", async ({ page }) => {
 
 
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',{ waitUntil: 'domcontentloaded'});
 
  const cookies = await page.context().cookies();
 
  const sessionData = await page.evaluate(() => {
    return {
      localStorage: Object.keys(localStorage).map(key => ({
        key,
        value: localStorage.getItem(key)
      })),
 
      sessionStorage: Object.keys(sessionStorage).map(key => ({
        key,
        value: sessionStorage.getItem(key)
      }))
    };
  });
 
  console.log('Cookies:', cookies);
  console.log('Browser Storage:', sessionData);
 
  // Save authentication state
  await page.context().storageState({
    path: authfile
  });
 
  console.log('Storage state saved at:', authfile);
 
  console.log(JSON.stringify(sessionData, null, 2));
 
 
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(6000);
  await page.context().storageState({ path: authfile });
  console.log('Storage state saved at:', authfile);
})