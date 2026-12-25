import {test,expect,Locator} from "@playwright/test";

test("Handling Popups", async ({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");

    await Promise.all([page.waitForEvent('popup'),await page.locator("#PopUp").click()]);

    const allPages = context.pages();
    console.log("Number of Pages:",allPages.length);

    console.log(allPages[0].url());
    console.log(allPages[1].url());

    for(const p of allPages){
        const title = await p.title();
        if(title.includes('Playwright')){
            await p.locator('.getStarted_Sjon').click();
            await page.waitForTimeout(2000);
            await p.close(); // Close Playwright popup
        }
    }
    await page.waitForTimeout(5000);
})

test.only("Handling Authenticated Popups", async ({browser})=>{
    const context = await browser.newContext({httpCredentials:{username:'admin',password:'admin'}});
    const page = await context.newPage();
    
    /*
    // Approach 1 : Directly passing login along with url
    // https://the-internet.herokuapp.com/basic_auth/
    // https://username:password@the-internet.herokuapp.com/basic_auth/
    await page.goto("https://admin:admin@the-internet.herokuapp.com/basic_auth/");

    //await page.waitForLoadState();

    await expect(page.locator('text=Congratulations')).toBeVisible();
    */

    // Approach 2; Using browser context
    //const context = await browser.newContext({httpCredentials:{username:'admin',password:'admin'}});
    await page.goto("https://the-internet.herokuapp.com/basic_auth/")
    await expect(page.locator('text=Congratulations')).toBeVisible();

    await page.waitForTimeout(2000);
})

