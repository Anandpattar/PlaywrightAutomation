import { test, expect } from "@playwright/test";

test.use({
    storageState: "playwright/.auth/user.json"
});

test("Verify saved authentication session", async ({ page }) => {

    await page.goto(
        "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index"
    );

    console.log("Current URL:", page.url());

    await expect(page).toHaveURL(
        /\/dashboard\/index/,
        { timeout: 15000 }
    );

    await expect(
        page.getByAltText("profile picture", { exact: true })
    ).toBeVisible();

});