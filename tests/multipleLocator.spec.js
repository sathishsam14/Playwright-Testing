const { test, expect } = require("@playwright/test");

test("multiple", async ({ page }) => {
    await page.goto("https://www.demoblaze.com/");

    // getting multiple ids

    // const links = await page.$$("a");

    // for (const link of links){
    //     const text = await link.textContent();
    //     console.log(text);
    // }

    const label = await page.$$("//div[@id='tbodyid']//h4/a");
     
    for (const name of label){
        const text = await name.textContent();
        console.log(text);
    }

    
  });
