import { test } from "@playwright/test";

// test("moveOperation", async ({ page }) => {
//   await page.goto("https://www.amazon.in/");
//   await page.waitForTimeout(3000);
//   await page.hover('//a[@data-csa-c-content-id="nav_cs_primelink_nonmember"]');
//   await page.waitForTimeout(3000);
//   await page.click('//a[@class="a-button-text"]');

// //   await page.goto("https://demoqa.com/droppable");
// //   await page.waitForTimeout(3000);
// //   const source = page.locator("#draggable");
// //   const target = page.locator("#droppable");

// //   await source.dragTo(target);
// });

// test("drag and drop", async ({ page }) => {

//   await page.goto("https://demoqa.com/droppable");

//   const source = page.locator("//div[@id='draggable']");
//   const target = page.locator("//div[@id='droppable']");

//   await source.dragTo(target);

// });

// test("Read all table data", async ({ page }) => {
//   await page.goto("https://demoqa.com/webtables");

//   const rows = page.locator("table tbody tr");
//   const rowCount = await rows.count();

//   for (let i = 0; i < rowCount; i++) {
//     const rowData = await rows.nth(i).locator("td").textContent();
//     console.log(rowData);
//   }
// });

test("tablecreation", async ({ page }) => {
  let stores = {
    Chocloate: "available",
    vegetables: 55,
    snacks: "crunch",
    employee:{
        age:25,
        Designation:"Tester",
    }
  };
  console.table(stores)
});
