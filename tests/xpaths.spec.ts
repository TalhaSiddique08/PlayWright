import {test, expect, Locator} from "@playwright/test";

test("XPath demo", async ({page}) => {

    await page.goto("https://demowebshop.tricentis.com/");

    //Absolute Path
    const logo: Locator = page.locator("//html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]");
    await expect(logo).toBeVisible();

    //Relative Path
    const logo2: Locator = page.locator("//img[@alt='Tricentis Demo Web Shop']");
    await expect(logo2).toBeVisible();

    //Multiple elements using contains()
    const products:Locator=page.locator("//h2/a[contains(@href,'computer')]");
    const productcount:number= await products.count();
    console.log("Number of products found: "+productcount);
    expect(productcount).toBeGreaterThan(0);

    //console.log("Product names: " + await products.textContent()); //Error strict mode violation:
    console.log(await products.first().textContent()); //Prints the first product name
    console.log(await products.last().textContent()); //Prints the last product name
    console.log(await products.nth(2).textContent()); //Prints the 3rd product name

    let productnames:string[] = await products.allTextContents();

    for (let pt of productnames) {
        console.log("Product name: " + pt);
    }

    //starts-with()
    const prod:Locator=page.locator("//h2/a[starts-with(@href,'/simple')]");
    await expect(prod).toBeVisible();

    //text() -> It is like getbytext() in playwright locators. ". or normalize-space() can also be used to locate the element by its text content"
    const prod2:Locator=page.locator("//a[text()='Register']");
    await expect(prod2).toBeVisible();

    //last() -> It is used to locate the last element in a list of elements
    const prod3:Locator=page.locator("//div[@class='column follow-us']//li[last()]");
    await expect(prod3).toBeVisible();

    //position() -> It is used to locate the element at a specific position in a list of elements
    const prod4:Locator=page.locator("//div[@class='column follow-us']//li[position()=2]");
    await expect(prod4).toBeVisible();
    console.log("Footer link: " + await prod4.textContent());

    /*Dynamic XPath -> It is used to locate the element based on its dynamic attributes. It can use or, contains, starts-with, text, last, position, etc. to locate the element
    Create loop to click button
    //button[text()="STOP" or text()="START"];
    //button[contains(text(),"st"))];
    //button[@name="start" or @name="stop"];
    //button[starts-with(@name,"st")];

    await button.click(); //Click the button

    Using CSS
    const button:Locator=page.locator("button[name='start'],button[name='stop']"); //Locate the button using CSS selector

    Using Playwright locators
    const button:Locator=page.getByRole("button", { name: /Start|Stop/ }); //Locate the button using Playwright locators
    */
})