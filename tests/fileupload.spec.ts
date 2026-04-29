import { test, expect } from '@playwright/test';

test('launch guru99 upload demo site', async ({ page }) => {
  await page.goto('https://demo.guru99.com/test/upload/');
    // Upload a file
    const filePath = 'C:/Users/Edure/Desktop/new.txt'; 
    await page.setInputFiles('input#uploadfile_0', filePath);
  
});
