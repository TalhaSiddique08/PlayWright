// Created using npx playwright codegen -o tests/codegen.spec.ts

/*
For specifying device
npx playwright codegen -o tests/codegen.spec.ts --device "device name" (eg. "iphone 15")

For specifying browser 
--browser firefox

For speciying browser size
--viewport-size "1280,720"

For debugging
--debug

For converting coding lang
Select lang from test runner in codegen window
*/

import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demoblaze.com/');
  await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('pavamol');
  await page.locator('#loginpassword').fill('test@123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.locator('#nameofuser')).toContainText('Welcome pavamol');
  await page.getByRole('link', { name: 'Log out' }).click();
});