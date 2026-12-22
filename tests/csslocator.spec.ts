/*
    Types of CSS locators:
    1. Absolute CSS locator: It is used to locate the element using the complete path of the element in the DOM. It starts with the root element and goes down to the target element. It is not recommended to use absolute CSS locators as they are brittle and can break easily if there are any changes in the DOM structure.
    2. Relative CSS locator: It is used to locate the element using the relative path of the element in the DOM. It starts with the parent element and goes down to the target element. It is recommended to use relative CSS locators as they are more robust and less likely to break if there are any changes in the DOM structure.
    3. CSS locator using ID: It is used to locate the element using the ID attribute of the element. It is recommended to use CSS locators using ID as they are unique and less likely to break if there are any changes in the DOM structure. Syntax : tag#id or #id
    4. CSS locator using class: It is used to locate the element using the class attribute of the element. It is recommended to use CSS locators using class as they are unique and less likely to break if there are any changes in the DOM structure. Syntax : tag.class or .class
    5. CSS locator using attribute: It is used to locate the element using any attribute of the element. It is recommended to use CSS locators using attribute as they are unique and less likely to break if there are any changes in the DOM structure. Syntax : tag[attribute='value'] or [attribute='value']
    6. CSS locator using class and attribute: It is used to locate the element using both class and attribute of the element. It is recommended to use CSS locators using class and attribute as they are unique and less likely to break if there are any changes in the DOM structure. Syntax : tag.class[attribute='value'] or .class[attribute='value']
    
    page.locator("css=tag#id") -> Locate the element using ID
*/ 

import {test, expect, Locator} from "@playwright/test";

test("CSS locator demo", async ({page}) => {

    await page.goto("https://demowebshop.tricentis.com/");
    
    //tag#id -> Locate the element using ID
    const searchbox:Locator=page.locator("#small-searchterms"); // input#small-searchterms -> Locate the element using ID
    await expect(searchbox).toBeVisible();
    await searchbox.fill("computer"); //Fill the search box with text

    //tag.class -> Locate the element using class
    const searchbutton:Locator=page.locator("input.button-1.search-box-button"); // .button-1.search-box-button -> Locate the element using class
    await expect(searchbutton).toBeVisible();
    await searchbutton.click(); //Click the search button

    //tag[attribute='value'] -> Locate the element using attribute
    const product:Locator=page.locator("h2.product-title a[href='/build-your-own-computer']"); // .product-title a[href='/build-your-own-computer'] -> Locate the element using attribute
    await expect(product).toBeVisible();

    await page.waitForTimeout(2000); //Wait for 2 seconds

    /*
    Absolute Css Locator
    const search:Locator=page.locator("html body div.master-wrapper-content div.search-box");
    await expect(search).toBeVisible();

    Relative Css Locator
    const product3:Locator=page.locator("div.product-item div.details h2.product-title a");
    await expect(product3).toBeVisible();

    ^ -> Starts with
    $ -> Ends with
    * -> Contains
    const product2:Locator=page.locator("h2.product-title a[href^='/build-your-own-computer']"); // ^ -> Starts with
    await expect(product2).toBeVisible();

    :not() -> Negation
    const product4:Locator=page.locator("h2.product-title a:not([href^='/build-your-own-computer'])");
    await expect(product4).toBeVisible();

    + -> Adjacent sibling
    */
})