import { test,expect } from "@playwright/test";

test('verify title', async ({ page }) => {
    //arrange
    await page.goto('https://practicetestautomation.com/practice-test-login/ ');
console.log(await page.title());
await expect(page).toHaveTitle('Test Login | Practice Test Automation');

});
test.only('verify login with valid credentials', async ({ page }) => {
    //arrange
    await page.goto('https://practicetestautomation.com/practice-test-login/ ');
    //act
    await page.getByLabel('Username').fill('student');
    await page.getByLabel('Password').fill('Password123');
    await page.getByRole('button', { name: 'Submit' }).click();
    //assert    
    await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/');
    
});
