// import {test} from "@playwright/test"



// test("minimumValue",async({page})=>{
//     await page.goto("https://www.myntra.com/boy-tshirts");
//     const product= await page.locator("//li[@class='product-base']//descendant::span[@class='product-discountedPrice']");
//     const result = await product.count();
//     console.log(result);
     
//     const priceLocating = await product.allTextContents();
//     console.log(priceLocating);

//     let minVlaue = Infinity;
//     for(let i = 0;i <result;i++){
//         const n =await priceLocating[i].match(/[0-9]+/g);
//         const value = Number(n);
//         if(value<minVlaue){
//             minVlaue = value;

//         }

//     }

// console.log("Minimum value of product",minVlaue)

// });

import {test} from "@playwright/test";

test("minimuPrice",async({page})=>{
    await page.goto("https://www.myntra.com/boy-tshirts");
    const name =await page.locator('//li[@class="product-base"]//descendant::span[@class="product-discountedPrice"]').allTextContents();
    const brand  = await page.locator('//li[@class="product-base"]//descendant::h3[@class="product-brand"]').allTextContents();
   

    let minPrice= Infinity;

    for(let i = 0;i< name.length;i++){

    }
})