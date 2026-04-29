import{test, expect} from "@playwright/test";
test('verify radio button', async ({ page }) => {
    await page.goto('https://demo.automationtesting.in/Register.html');
    await page.locator('input[value="Male"]').click();
    await page.pause();
    await expect(page.locator('input[value="Male"]')).toBeChecked();    
});
test('verify checkbox', async ({ page }) => {
    await page.goto('https://demo.automationtesting.in/Register.html');
    await page.locator('input[value="Cricket"]').click();
    await page.pause();
    await expect(page.locator('input[value="Cricket"]')).toBeChecked();
});
test('verify logo visible', async ({ page }) => {
    await page.goto('https://demo.automationtesting.in/Register.html');
   const logo=page.locator('//*[@id="imagetrgt"]');
   await expect(logo).toBeVisible();
});

test('verify skills dropdown', async ({ page }) => {
    await page.goto('https://demo.automationtesting.in/Register.html');
    await page.pause();
    const skills=page.locator('#Skills');
    await skills.selectOption('Android');
});
test('verify alert handing', async ({ page }) => {
    await page.goto('https://demo.automationtesting.in/Alerts.html');
    await page.getByRole('link', { name: 'Alert with OK & Cancel' }).click();
     page.on('dialog', async dialog => {
        await dialog.dismiss();
    });
    await page.getByRole('button', { name: 'click the button to display a' }).click();
   
    await expect(page.getByText('You Pressed Cancel')).toBeVisible();
}
);


    

