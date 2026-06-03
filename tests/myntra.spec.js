// import {test} from "@playwright/test";

// test("myntra", async ({page})=>{

//      await page.goto("https://www.myntra.com/");
//       await page.waitForTimeout(2000);

//     await page.locator("//a[@data-group='kids']").click();
//     await page.locator("//a[@data-reactid='345']").click();

//     const result = await page.locator("//li[@class='product-base']");
//     console.log(result)
//     await page.close();

// });

import { test } from "@playwright/test";
import { count } from "node:console";

test.beforeEach("myntra", async ({ page }) => {
  await page.goto("https://www.myntra.com/boy-tshirts");
});

test("ProductCount", async ({ page }) => {
  const result = await page.locator("//li[@class='product-base']");
  const count = await result.count();
  console.log("Product Count:", count);
});

test("minimumPrice", async ({ page }) => {
  const countValue = await page.locator(
    "//li[@class='product-base']//descendant::span[@class='product-discountedPrice']",
  );
  const productBrand = await page
    .locator(
      '//li[@class="product-base"]//descendant::span[@class="product-discountedPrice"]//ancestor::div[@class="product-productMetaInfo"]//h3[@class="product-brand"]',
    )
    .allTextContents();
  const result = await countValue.count();
  console.log("Product Count:", result);
  const priceLocating = await countValue.allTextContents();
  console.log(priceLocating);
  let minValue = Infinity;
  let productName = "";

  for (let i = 0; i < result; i++) {
    const prices = Number(priceLocating[i].match(/[0-9]+/g));
    if (prices < minValue) {
      minValue = prices;
      productName = productBrand[i];
    }
  }
  console.log(minValue);
  console.log(productName);
});
This is a Master branch