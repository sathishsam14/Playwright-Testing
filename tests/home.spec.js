const {test,expect} = require('@playwright/test');


test('homePage', async({page})=>{

    await page.goto('https://www.demoblaze.com/');

    const pageTitle = await page.title();
    console.log(pageTitle);

    const pageUrl = page.url(); 
    console.log(pageUrl);

    await expect(page).toHaveTitle("STORE");
    await expect(page).toHaveURL("https://www.demoblaze.com/");
    await page.close();

})