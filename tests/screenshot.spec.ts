import{test,expect}from'@playwright/test';
test('take screenshot',async({page})=>{
    await page.goto('https://edure.in/');
    await page.screenshot({path:'./screen/screenshot.png'});
});
test('take screenshot of element',async({page})=>{
    await page.goto('https://edure.in/');
    const startlearning=page.locator('#menu-main-menu').getByRole('link', { name: 'Start Learning' });
    await startlearning.screenshot({path:'./screen/screenshot1.png'});
});
   