import {test,expect,Locator} from "@playwright/test";

test("Comparing Methods", async ({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");

    const products:Locator = page.locator('.product-title');

    // innertext() vs textcontent()
    console.log(await products.nth(1).innerText()); // Returns the exact text displayed on webpage eliminating spaces and line breaks
    console.log(await products.nth(1).textContent()); // Returns the text with hidden spaces, chars, white spaces, line breaks.

    //allinnerText() vs allTextContent()
    const prodname:String[]=await products.allInnerTexts(); // Clean array of values
    console.log(prodname);

    const prodname1:String[]=await products.allTextContents(); // Adds linebreaks and spaces. Needs map then trim
    console.log(prodname1.map(text=>text.trim()));
    
    // all(): Converts Locator into Locator[]
    const prodloc:Locator[]=await products.all();
    console.log(prodloc);

    for(let p of prodloc){
        console.log(await p.innerText());
    }
})

