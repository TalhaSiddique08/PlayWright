import {test,expect} from '@playwright/test';

//Syntax
/*
test('test name',()=>{
    //test steps
}) 
*/

test("Verify the title of the page", async ({ page }) => {
  await page.goto("https://www.google.com/"); //Launch the browser and navigate to the URL
  
  let title:string = await page.title();
  console.log("Title of the page is : " + title);
  
  await expect(page).toHaveTitle("Google"); 
});