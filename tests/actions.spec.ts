import {test,expect,Locator} from "@playwright/test";

// Text Input
test("Text Input", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    const nameInput:Locator=page.locator('#name');
    await expect(nameInput).toBeVisible();
    await expect(nameInput).toBeEnabled();
    const maxLength = await nameInput.getAttribute("maxlength");
    expect(maxLength).toBe("15");

    await nameInput.fill("Talha");
    const inputValue = await nameInput.inputValue();
    expect(inputValue).toBe("Talha");
})

//Radio Button
test("Radio Button", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    const maleRadioButton:Locator=page.locator("#male");
    await expect(maleRadioButton).toBeVisible();
    await expect(maleRadioButton).toBeEnabled(); //Verify the radio button is enabled
    await expect(maleRadioButton).not.toBeChecked(); //Verify the radio button is not checked
    await maleRadioButton.check(); //Check the radio button
    await expect(maleRadioButton).toBeChecked(); //Verify the radio button is checked
})

test.only("Checkbox", async ({page}) => {

    //Select specific checkbox by label
    await page.goto("https://testautomationpractice.blogspot.com/");
    const sundayCheckbox:Locator=page.getByLabel("Sunday");
    await sundayCheckbox.check();
    await expect(sundayCheckbox).toBeChecked();
    
    //Unselect specific checkbox by label
    await sundayCheckbox.uncheck();
    await expect(sundayCheckbox).not.toBeChecked();

    //Select all checkboxes
    const day:string[] = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const checkboxes:Locator[] = day.map(index => page.getByLabel(index));
    expect(checkboxes.length).toBe(7); //Verify the number of checkboxes is 7
    
    for(let checkbox of checkboxes){
        await checkbox.check();
        await expect(checkbox).toBeChecked();
    }
    
    //Unselect all checkboxes
    for(let checkbox of checkboxes){
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();
    }

    //Check last 3 checkboxes
    for(const checkbox of checkboxes.slice(-3)){
        await checkbox.check();
        await expect(checkbox).toBeChecked();
    }

    // If checked then uncheck else check
    for(const checkbox of checkboxes){
        if(await checkbox.isChecked()){
            await checkbox.uncheck();
        } else {
            await checkbox.check();
        }
    }

    await page.waitForTimeout(2000); //Wait for 2 seconds

})