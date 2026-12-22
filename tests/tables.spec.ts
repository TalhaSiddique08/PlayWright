import {test,expect,Locator} from "@playwright/test";

test("Static web table", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    const table:Locator = page.locator("table[name='BookTable'] tbody");
    await expect(table).toBeVisible();

    // 1. Count Number of rows in a table

    const rows:Locator=page.locator("table[name='BookTable'] tbody tr"); // returns all rows including header
    // const rows:Locator=table.locator("tr"); //This is chaning of locators
    await expect(rows).toHaveCount(await rows.count()); // Approach 1
    await expect(rows).toHaveCount(7); // Approach 2

    // Count Number of headers/colums
    const cols:Locator=rows.locator("th"); // Chaining with rows locator
    await expect(cols).toHaveCount(4);

    // Read all data from specific row/s.
    console.log(await rows.nth(2).locator('td').allInnerTexts());
    await expect(rows.nth(2).locator('td')).toHaveText(['Learn Java', 'Mukesh', 'Java', '500']);

    // Read all data from table excluding tables
    const allrowloc=await rows.all()
    
    for(let row of allrowloc.slice(1)){ // slice(1) excludes headers
        console.log(await row.locator('td').allInnerTexts());
    }

    let bookcount = 0

    // Print Booknames were author is Mukesh
    for(let row of allrowloc.slice(1)){
        const cells=await row.locator('td').allInnerTexts();
        const author= cells[1];
        const books= cells[0];
        

        if(author ==='Mukesh'){
            bookcount++;
            console.log(books);
        }
    }
    expect(bookcount).toBe(2);

    let total = 0;

    //Claculate Total price of all books
    for(let row of allrowloc.slice(1)){
        const cells=await row.locator('td').allInnerTexts();
        const price=cells[3]

        total = total+parseInt(price);
    }
    console.log(total);
    expect(total).toBe(7100);
})

test("Dynamic tables", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    const dynamictb:Locator=page.locator("#taskTable");
    await expect(dynamictb).toBeVisible();

    const header:Locator = dynamictb.locator("thead");
    const data:Locator= dynamictb.locator("tbody tr");

    //Step1: Locate the Chrome process and get the CPU Load.
    const orgdata = await data.all();
    for(let d of orgdata){
        const processName:string = await d.locator("td").nth(0).innerText();
        if(processName==="Chrome"){
            const cpuload = await d.locator('td:has-text("%")').innerText(); //Css
            const cpu = await d.locator('td',{hasText:'%'}).innerText(); //Playwright
            console.log(cpuload);
            console.log(cpu);
            break;
        }
    }
})

test.only("Pagnation Tables", async ({page})=>{
    
    //Read data from all table pages.    
    await page.goto("https://testautomationpractice.blogspot.com/");

    const rows = await page.locator("#productTable tbody tr").all();
    const links = await page.locator("ul.pagination li").all();

    for(let link of links){
        console.log(await link.innerText());
        await link.click();
        await page.waitForTimeout(2000);
        for(let row of rows){
            console.log(await row.allInnerTexts());
            await row.locator("td input").click(); //Select
        }
    }
})