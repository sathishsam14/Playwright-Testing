const { test, expect } = require("@playwright/test");

test("Locator", async ({ page }) => {
  await page.goto("https://www.demoblaze.com/");

  // using the property
  await page.click("id=login2");

//   using the css for the username field
await page.fill("#loginusername", "sam14");

// using the css for the password field
await page.fill("id=loginpassword", "sam14");

//  using the x-path  for login button
await page.click("//button[normalize-space()='Log in']");

//for identifiying the logout text present in the page after login

let logoutText = await page.locator("//button[normalize-space()='Log in']");

await expect.toBeVisible(logoutText);

await page.close();
  
});
