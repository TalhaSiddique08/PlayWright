/*
Playwright performs a range of actionability checks on the elements before making actions to ensure these actions behave as expected. 
It auto-waits for all the relevant checks to pass and only then performs the requested action. 
If the required checks do not pass within the given timeout, action fails with the TimeoutError. 

For example, for locator.click(), Playwright will ensure that:
locator resolves to exactly one element
element is Visible
element is Stable, as in not animating or completed animation
element Receives Events, as in not obscured by other elements
element is Enabled
element is Not Inert

Forcing Actions:
Some actions like locator.click() support force option that disables non-essential actionability checks, for example passing truthy force to locator.click() method will not check that the target element actually receives click events.

Timeouts:
Default - Tests:30sec
          Expect:5sec
 */

import {test, expect} from "@playwright/test";

test("Autowaiting, forcing actions and Timeout", async ({page}) => {

    //test.setTimeout(60000); // 60 seconds timeout ( Local Timeout )
    //To set global timeout then change in configuration file.

    //test.slow(); // 90 secs (3x of default)
    await page.goto("https://demowebshop.tricentis.com/");
    
    // Assertions - Auto wait works
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/",{timeout:10000}); // Local assertion timeout
    await expect(page.locator('text=Welcome to our store')).toBeVisible({timeout:10000}); // Local
    
    // Actions - Auto wait works
    await page.locator('#small-searchterms').fill('Laptop',{force:true}); // Search box - Force Action (It will not perfom actionability checks)
    await page.locator('.button-1.search-box-button').click({force:true}); //clicking on search button - Force Action

})