import { test as setup, expect } from '@playwright/test';

const authfile = "playwright/.auth/user.json";

// Start with a fresh browser session
setup.use({
    storageState: {
        cookies: [],
        origins: []
    }
});

setup("Generate authentication storage state", async ({ page }) => {

    // Navigate to the login page
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
        { waitUntil: 'domcontentloaded' }
    );

    // Enter login credentials
    await page.getByPlaceholder('Username').fill('Admin');

    await page.getByPlaceholder('Password').fill('admin123');

    await page.getByRole('button', { name: 'Login' }).click();

    // Verify successful login
    await expect(page).toHaveURL(
        'https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index',
        { timeout: 30000 }
    );

    // Verify dashboard is loaded
    await expect(
        page.getByAltText('profile picture')
    ).toBeVisible({ timeout: 30000 });

    // Save authenticated storage state
    await page.context().storageState({
        path: authfile
    });

    console.log('Storage state saved at:', authfile);

});