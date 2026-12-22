/*
Static Dropdown (select tag)
Dynamic/Auto suggest drop down (options keeps changing dynamically)
Hidden drop down (Bootstrapped Dropdown)
*/


import {test,expect,Locator} from "@playwright/test";

test("Single Select Dropdown", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    
    //1. Select option from dropdown
    await page.locator("#country").selectOption("India"); //Select the desired option using the visible text of the option
    // await page.locator("#country").selectOption({value:"uk"}); //Select the desired option by value attribute
    // await page.locator("#country").selectOption({label:"USA"}); //Select the desired option by label attribute
    // await page.locator("#country").selectOption({index:3}); //Select the desired option by index attribute
    await expect(page.locator("#country")).toHaveValue("india"); //Verify the selected option is "India"

    //2.Count the number of options in dropdown
    const options:Locator=page.locator("#country option");
    await expect(options).toHaveCount(10); //Verify the number of options in dropdown is 10
    
    //3. Check an Option present in dropdown
    const optionsText:string[] = (await options.allTextContents()).map(text=>text.trim()); //Get all the text contents of the options in dropdown. Map the text contents to trim any leading or trailing whitespace
    expect(optionsText).toContain("Japan"); //Verify the option "Japan" is present in the dropdown

    await page.waitForTimeout(2000); //Wait for 2 seconds
})


test("Multi Select Dropdown", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    //1. Select Options from dropdown
    //await page.locator('#colors').selectOption(["Red", "Blue"]); //Select the desired options using the visible text of the options
    //await page.locator('#colors').selectOption([{label:"Green"}, {label:"Yellow"}]); //Select the desired options using the label attribute of the options
    //await page.locator('#colors').selectOption(["red","blue"]); //Select the desired options using the value attribute of the options
    //await page.locator('#colors').selectOption([{index:0}, {index:2}]); //Select the desired options using the index attribute of the options

    //2. Count the number of options in dropdown
    const options:Locator=page.locator("#colors option");
    await expect(options).toHaveCount(7); //Verify the number of options in dropdown is 7

    //3. Check an Option present in dropdown
    const optionsText:string[] = (await options.allTextContents()).map(text=>text.trim()); //Get all the text contents of the options in dropdown. Map the text contents to trim any leading or trailing whitespace
    expect(optionsText).toContain("Green"); //Verify the option "Green" is present in the dropdown
    
    await page.waitForTimeout(2000); //Wait for 2 seconds
})

test("Sorted Dropdown", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    
    const options:Locator = page.locator('#animals option');
    //const options:Locator = page.locator('#colors option'); //Not sorted dropdown
    const optionsText:string[] = (await options.allTextContents()).map(text=>text.trim()); //Get all the text contents of the options in dropdown. Map the text contents to trim any leading or trailing whitespace
    const sortedList:string[] = [ ...optionsText ].sort(); //Create a copy of the original list of options and sort it in ascending order

    expect(optionsText).toEqual(sortedList); //Verify the options in the dropdown are sorted in ascending order

})

test("Duplicate Options in Dropdown", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    
    const dropdown:Locator = page.locator('#colors option'); //having duplicates
    //const dropdown:Locator = page.locator('#animals option'); //no duplicates
    
    const optionsText:string[] = (await dropdown.allTextContents()).map(text=>text.trim()); //Get all the text contents of the options in dropdown. Map the text contents to trim any leading or trailing whitespace
    const uniqueOptions:string[] = Array.from(new Set(optionsText)); //Create a new array with unique options using Set

    expect(uniqueOptions).toHaveLength(optionsText.length); //Verify the number of unique options in the dropdown
})

test("Dynamic/Auto-Suggest Dropdowns", async({page})=> {

    await page.goto("https://www.flipkart.com/");
    await page.locator("form[class='lilxh_ header-form-search'] input[placeholder='Search for Products, Brands and More']").fill("Smart");

    //Get all the suggested options --> Ctrl+Shift+P on DOM --> Emulate Focused page

    const options:Locator = page.locator("ul>li");

    await page.waitForTimeout(2000);
    const count = await options.count();
    console.log("Number of suggested options:"+count);
    console.log(await options.allTextContents());

    //Select or click on the smartphone option
    for(let i=0;i<count;i++)
    {
        const text = await options.nth(i).textContent();
        if(text==='smart tv')
        {
            options.nth(i).click();
            break;
        }
    }

    await page.waitForTimeout(5000);
})

test("Bootstrap Hidden Dropdown", async({page})=>{
   
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.locator("input[placeholder='Username']").fill("Admin");
    await page.locator("input[placeholder='Password']").fill("admin123");
    await page.locator("button[type='submit']").click();

    await page.getByText("PIM").click();

    //Click on Job title dropdown
    await page.locator('form i').nth(2).click();
    await page.waitForTimeout(3000);
    
    //Capture all the options from dropdown
    const options:Locator = page.locator("div[role='listbox'] span");

    const count:number = await options.count();
    console.log(count);

    for(let i=0;i<count;i++)
    {
        console.log(await options.nth(i).innerText());
    }

    //Select/click an option
    for(let i=0;i<count;i++){
        const text = await options.nth(i).innerText();
        if(text==="Automaton Tester"){
            await options.nth(i).click();
            break;
        }
    }
    await page.waitForTimeout(2000);
})