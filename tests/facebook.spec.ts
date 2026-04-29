import{test, expect} from "@playwright/test";
test('verify title', async ({ page }) => {
    await page.goto('https://www.facebook.com/login.php');
    await expect(page).toHaveTitle(/Facebook/);
});

test('verify Url', async ({ page }) => {
    await page.goto('https://www.facebook.com/login.php');
    await expect(page).toHaveURL('https://www.facebook.com/login.php');
});