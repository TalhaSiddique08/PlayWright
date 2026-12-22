/* Xpath axes define relationship between current node and nodes in document. They aLlow you to navigate through elements and attributes in an XML document
Primary Xpath axes are:
1. ancestor: Selects all ancestors (parent, grandparent, etc.) of the current node
2. ancestor-or-self: Selects all ancestors (parent, grandparent, etc.) of the current node and the current node itself
3. child: Selects all children of the current node
4. descendant: Selects all descendants (children, grandchildren, etc.) of the current node
5. parent: Selects the parent of the current node
6. self: Selects the current node
7. following: Selects everything in the document after the closing tag of the current node
8. following-sibling: Selects all siblings after the current node
9. preceding: Selects all nodes that appear before the current node in the document
10. preceding-sibling: Selects all siblings before the current node
*/

import {test, expect, Locator} from "@playwright/test";

test("Xpath axes demo", async ({page}) => {

    await page.goto("https://www.w3schools.com/html/html_tables.asp");

    //self -> Selects the current node
    const gcell:Locator=page.locator("//td[text()='Germany']/self::td");
    await expect(gcell).toHaveText("Germany");

    //parent -> Selects the parent of the current node
    const gcellparent:Locator=page.locator("//td[text()='Germany']/parent::tr");
    await expect(gcellparent).toContainText("Maria Anders");

    //child -> Selects all children of the current node
    const secondrowcells:Locator=page.locator("//table[@id = 'customers' ]/tbody/tr[2]/child::td");
    await expect(secondrowcells).toHaveCount(3);

    //ancestor -> Selects all ancestors (parent, grandparent, etc.) of the current node
    const gcellancestor:Locator=page.locator("//td[text()='Germany']/ancestor::table");
    await expect(gcellancestor).toHaveAttribute("id","customers");

    //descendant -> Selects all descendants (children, grandchildren, etc.) of the current node
    const tabledescendants:Locator=page.locator("//table[@id = 'customers' ]/descendant::td");
    await expect(tabledescendants).toHaveCount(18);

    //following -> Selects everything in the document after the closing tag of the current node
    const gcellfollowing:Locator=page.locator("//td[text()='Germany']/following::td");
    console.log("Following cells: " + await gcellfollowing.allTextContents());
    await expect(gcellfollowing).toHaveCount(35);

    //following-sibling -> Selects all siblings after the current node
    const followingsibling:Locator=page.locator("//td[text()='Maria Anders']/following-sibling::td");
    await expect(followingsibling).toHaveCount(1);

    //preceding -> Selects all nodes that appear before the current node in the document1
    const gcellpreceding:Locator=page.locator("//td[text()='Germany']/preceding::td");
    console.log("Preceding cells: " + await gcellpreceding.allTextContents());
    await expect(gcellpreceding).toHaveCount(2);

    //preceding-sibling -> Selects all siblings before the current node
    const precedingsibling:Locator=page.locator("//td[text()='Maria Anders']/preceding-sibling::td");
    await expect(precedingsibling).toHaveCount(1);
})