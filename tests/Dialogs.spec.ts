/* alert(), confirm(), prompt() dialogs/JSalerts

1. By default, dialogs are auto-mated by playwright
2. However, we can register a dialog handler before the action that triggers the dialog to either 
dialog.accept() or dialog.dismiss() it.
*/

import {test,expect,Locator} from "@playwright/test";

test("Simple Dialog", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    //Dialog Handler
    page.on('dialog',(dialog)=>{
        console.log("Dialog type is:",dialog.type());
        expect(dialog.type()).toContain('alert');
        console.log("Dialog Text:",dialog.message());
        expect(dialog.message()).toContain("I am an alert box!");
        dialog.accept();
    })

    await page.locator("#alertBtn").click(); //Opens Dialog

    await page.waitForTimeout(2000);
})

test("Confirmation Dialog", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    //Dialog Handler
    page.on('dialog',(dialog)=>{
        console.log("Dialog type is:",dialog.type());
        expect(dialog.type()).toContain('confirm');
        console.log("Dialog Text:",dialog.message());
        expect(dialog.message()).toContain("Press a button!");
        //dialog.accept(); // Close dialog by accepting
        dialog.dismiss(); // Close dialog by dismissing
    })

    await page.locator("#confirmBtn").click(); //Opens Confirmation Dialog

    expect(page.locator('#demo')).toHaveText("You pressed Cancel!");
    //expect(page.locator('#demo')).toHaveText("You pressed OK!");

    await page.waitForTimeout(2000);
})

test.only("Prompt Dialog", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    //Dialog Handler
    page.on('dialog',(dialog)=>{
        console.log("Dialog type is:",dialog.type());
        expect(dialog.type()).toContain('prompt');
        console.log("Dialog Text:",dialog.message());
        expect(dialog.message()).toContain("Please enter your name:");

        expect(dialog.defaultValue()).toContain("Harry Potter"); // Checks default value of a dialog

        dialog.accept('John'); // Close dialog by accepting and passing value.
        //dialog.dismiss(); // Close dialog by dismissing
    })

    await page.locator("#promptBtn").click(); //Opens Confirmation Dialog

    //expect(page.locator('#demo')).toHaveText("User cancelled the prompt.");
    expect(page.locator('#demo')).toHaveText("Hello John! How are you today?");

    await page.waitForTimeout(2000);
})