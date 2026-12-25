import {test, expect} from "@playwright/test";

test("Understanding Assertions", async ({page}) => {

    await page.goto("https://demowebshop.tricentis.com/");
    
    // 1. Auto-retrying assertion (automatically retries until it passes or timeout)
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/"); // // waits for correct URL

    //Auto-retry: waits for element to be visible and have expected value
    await expect(page.locator('text=Welcome to our store')).toBeVisible();
    await expect(page.locator("div[class='product-grid home-page-product-grid'] div[class='title']")).toHaveText('Featured products');
    
    // 2. Non - retrying assertion (executes immediately, no retry)
    const title = await page.title();
    expect(title.includes('Demo Web Shop')).toBeTruthy(); // Passes if true
    
    const text = await page.locator('text=Welcome to our store').textContent();
    expect(text).toContain('Welcome');

    // 3. Negating matcher
    await expect(page.locator('text=Welcome to party')).not.toBeVisible();
    expect(text).not.toContain('Hello');
})

test.only("Hard vs Soft Assertions",async ({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");

    // Hard Assertions : If anyone assertions fail in the order the upcoming assertions will not be validated. Test is terminated.
    /*await expect(page).toHaveTitle('Demo Web Shop')
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/");

    const logo = page.locator("img[alt='Tricentis Demo Web Shop']");
    await expect(logo).toBeVisible();
    */

    // Soft assertions
    await expect.soft(page).toHaveTitle('Demo Web Shop1')
    await expect.soft(page).toHaveURL("https://demowebshop.tricentis.com/");

    const logo = page.locator("img[alt='Tricentis Demo Web Shop']");
    await expect.soft(logo).toBeVisible();
})