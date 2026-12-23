import {test,expect,Locator, Page} from "@playwright/test";

// Function for handling datepicker
async function selectDate(targetYear:string,targetMonth:string,targetDate:string,page:Page,isFuture:boolean){

    while(true){
        const currmonth = await page.locator(".ui-datepicker-month").textContent();
        const curryear = await page.locator(".ui-datepicker-year").textContent(); 

        if(currmonth === targetMonth && curryear === targetYear){
            break;
        }
        if(isFuture){
            page.locator(".ui-datepicker-next").click();
            await page.waitForTimeout(100);
        }
        else{
            page.locator(".ui-datepicker-prev").click();
            await page.waitForTimeout(100);
        }
    }
    const calendar = await page.locator(".ui-datepicker-calendar td").all();

    for(let day of calendar){
        const dateText= await day.innerText();
        if(dateText===targetDate){
            await day.click();
            break;
        }
    }
}


test("jQuery datepicker", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    const date1:Locator=page.locator("#datepicker") //Input Element
    await expect(date1).toBeVisible();
    
    //Approach 1 : Using fill()
    //await date1.fill("08/24/2027");

    //Approach 2: Using Function Logic
    await date1.click();
    selectDate("2027","August","24",page,true); // For future-True, For Past-False
    const expecteddate = "08/24/2027"
    await expect(date1).toHaveValue(expecteddate)

    await page.waitForTimeout(2000);
})