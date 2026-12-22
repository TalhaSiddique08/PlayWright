/*
Built-in locators are available on the page object and can be used to locate elements in a variety of ways:
page.getByRole() to locate by explicit and implicit accessibility attributes.
page.getByText() to locate by text content.
page.getByLabel() to locate a form control by associated label's text.
page.getByPlaceholder() to locate an input by placeholder.
page.getByAltText() to locate an element, usually image, by its text alternative.
page.getByTitle() to locate an element by its title attribute.
page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).
*/

import { test, expect, Locator } from "@playwright/test";

test("Verify Playwright locators", async ({ page }) => {
    
    await page.goto("https://automationexercise.com/"); //Launch the browser and navigate to the URL

    const logo:Locator = page.getByAltText("Website for automation practice"); //Locate the element by its alt text
    await expect(logo).toBeVisible(); //Verify the element is visible

    await expect(page.getByText("Category")).toBeVisible(); 

    /*await page.getByRole("button", { name: "Test Cases" }).click();
    await expect(page.getByRole("heading", { name: "Below" })).toBeVisible();
*/

    // await page.getByLabel("Name").fill("John"); //Locate the input field by its label and fill it with text usually used for forms

    await page.getByRole("link", { name: "Signup / Login" }).click(); //Locate the button by its role and name and click it
    await page.getByPlaceholder("Name").fill("John");  
})