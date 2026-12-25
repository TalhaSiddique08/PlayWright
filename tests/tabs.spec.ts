import {test,expect,Locator, chromium} from "@playwright/test";

test("Handling Tabs", async ({})=>{
    
    const browser = await chromium.launch();
    const context = await browser.newContext();

    const parentpage = await context.newPage();

    await parentpage.goto("https://testautomationpractice.blogspot.com/");

    const [childpage] = await Promise.all([context.waitForEvent('page'),parentpage.locator("button[onclick='myFunction()']").click()]); //It runs both the promises in parallel

    // Approach 1: Switching between pages
    const pages = context.pages(); // Returns an array of pages
    console.log("Number of pages:", pages.length);
    
    console.log(await pages[0].title());
    console.log(await pages[1].title());

    // Approach 2: Alternative
    console.log(await parentpage.title());
    console.log(await childpage.title());

    // If there are many pages go with Approach 1 else opt for 2 
})