import { test, expect } from '@playwright/test';

test('Understanding Screenshot', async ({ page }) => {
/*
In config file screenshot can be manually assigned
screenshot options:
off -> Default. No screenshot
on -> Always take screenshot
on-first-failure -> Captures on first failure (flaky test)
only-on-failure -> Whenever a test fails screenshot is captured
It stores the screenshot in test-results
Screenshots are not stored permanently they keep on updating with newest info 
*/

/*
In confid file video can be manually assigned with selecting option
*/

  await page.goto('https://demowebshop.tricentis.com/');

  const timestamp = Date.now()

  // page screenshot
  //await page.screenshot({path:'screenshots/'+'homepage'+timestamp+'.png'});

  //full page screenshot
  //await page.screenshot({path:'screenshots/'+'Fullhomepage'+timestamp+'.png', fullPage:true});

  // Element Screenshot
  await page.locator("img[alt='Tricentis Demo Web Shop']").screenshot({path:'screenshots/'+'Logo'+timestamp+'.png'});
})

test.only("Screenshot from configs", async ({page}) =>{
  await page.goto('https://demoblaze.com/');
  await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('pavamol');
  await page.locator('#loginpassword').fill('test@1234');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.locator('#nameofuser')).toContainText('Welcome pavamol');
  await page.getByRole('link', { name: 'Log out' }).click();
})
