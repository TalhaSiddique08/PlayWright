import {test,expect,chromium} from "@playwright/test";

// Browser ---> Context ---> Pages

// Browser ---> Chromium, WebKit, Firefox

// Context ---> We can have multiple contexts for multiple users/apps for the same browser. It provides a way to operate multiple independent browser sessions.

// Pages --> New Tab, Window, Popup

test("Browser Context", async ({})=>{
    
    const browser = await chromium.launch(); //If nothing is passed.
    const context = await browser.newContext(); // If browser is passed
    //const page = await context.newPage(); // If Context is passed
    //await page.goto("https://testautomationpractice.blogspot.com/"); // If page is passed

    // Creating multiple pages from a single context
    const page1 = await context.newPage();
    const page2 = await context.newPage();
    console.log("No. of Pages created:",context.pages().length)

    await page1.goto("https://playwright.dev/");
    await expect(page1).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright")
    //await page1.goto("https://www.selenium.dev/"); // Both Url still works on one page
    await page2.goto("https://www.selenium.dev/"); // For different pages
    await expect(page2).toHaveTitle("Selenium");
})