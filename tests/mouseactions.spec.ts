import {test,expect} from '@playwright/test';

test('double click test',async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    const copyTextButton=page.getByRole('button', { name: 'Copy Text' });
    await copyTextButton.dblclick();
});