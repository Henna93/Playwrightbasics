import{test,expect}from'@playwright/test';
test('Amazon launch',async({page})=>{
    //arrange
    await page.goto('https://www.amazon.in/');
    //act
    //const searchfield=page.getByLabel('Search Amazon.in');
    const searchfield=page.getByPlaceholder('Search Amazon.in');
    await searchfield.fill('phone');    
    

});
















// const searchfield=page.getByLabel('Search Amazon.in');
  // const searchfield=page.getByPlaceholder('Search Amazon.in');
  // const searchfield=page.locator('#twotabsearchtextbox'); 
   // await page.pause();
   // await searchfield.fill('phone');
    // const searchBox=page.locator('nav-search-submit-button')
    // await expect(searchBox).toBeVisible();