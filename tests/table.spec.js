import {test} from "@playwright/test";


test.beforeEach("tabel",async({page})=>{
await page.goto("https://demoqa.com/webtables");
})


test('editRow', async({page})=>{
const data = page.locator('//table/tbody/tr');
const rowCount = await data.count();
for(let i = 0 ; i < rowCount;i++ ){
    const text =await data.nth(i).locator('td').allTextContents();
    await page.waitForTimeout(3000);
    if(text.includes("Alden")){
        await page.locator('//span[@id="edit-record-2"]').click();
        await page.waitForTimeout(3000);
        await page.locator('//input[@id="lastName"]').fill("Sam");
        await page.waitForTimeout(2000);
        await page.locator('//button[@id="submit"]').click();
    }
}
 await page.close();
})


test('deleteRow',async({page})=>{
const data =page.locator('//table/tbody/tr');
const rowCount = await data.count();
for (let i = 0;i<rowCount;i++){
    const text = await data.nth(i).locator('td').allTextContents();
    if(text.includes("Kierra")){
        await page.waitForTimeout(3000);
        await page.locator('//span[@id="delete-record-2"]').click();
        await page.waitForTimeout(2000);

    }
}
await page.close();
})


