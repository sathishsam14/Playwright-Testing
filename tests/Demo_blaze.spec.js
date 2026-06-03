import { test } from "@playwright/test";

test("Demo Blaze", async ({ page }) => {
  await page.goto("https://www.demoblaze.com/index.html");

  await page.locator("//a[@id='signin2']").click();
  await page.waitForTimeout(2000);
  await page.locator("//input[@id='sign-username']").fill("testuser");
  await page.waitForTimeout(2000);
  await page.locator("//input[@id='sign-password']").fill("testpassword");
  await page.waitForTimeout(2000);
  await page.locator("//button[@onclick='register()']").click();
  await page.waitForTimeout(2000);

  await page.close();
});


test.only("Login", async ({ page }) => {

  await page.goto("https://www.demoblaze.com/index.html");

  await page.locator("//a[@id='login2']").click();
  await page.waitForTimeout(2000);
  await page.locator("//input[@id='loginusername']").fill("testuser");
  await page.waitForTimeout(2000);
  await page.locator("//input[@id='loginpassword']").fill("testpassword");
  await page.waitForTimeout(2000);
  await page.locator("//button[@onclick='logIn()']").click();
  await page.waitForTimeout(2000);

  await page.close();
});


