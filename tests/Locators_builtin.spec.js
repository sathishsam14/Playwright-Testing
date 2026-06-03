const {test,expect}= require("@playwright/test");

test("BuiltIN", async({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    const logo = await page.getByAltText("company-branding");

    await expect(logo).toBeVisible();

    await page.getByPlaceholder("Username").fill("Admin");
    await page.getByPlaceholder("PASSWORD").fill("admin123");

    await page.getByRole("button",{type:"submit"}).click();

    const dashboard = await page.locator("//p[@class='oxd-userdropdown-name']").textContent();
    await expect(page.getByText(dashboard)).toBeVisible();

    await page.waitForTimeout(3000);
})

