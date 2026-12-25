import { test, expect } from '@playwright/test';

/*
Playwright supports test retries. When enabled, failing tests will be retried multiple times until they pass, or until the maximum number of retries is reached. By default failing tests are not retried.

Aproach 1:
By adding retries in config file

Approach 2:
npx playwright test --retries=3
*/

test('Flaky test', async ({ page }) => {
  await page.goto('https://demoblaze.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('pavamol');
  await page.locator('#loginpassword').fill('test@123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.waitForTimeout(10000); // Manually creating disturbance to trigger test failure to test retry.
  await expect(page.locator('#nameofuser')).toContainText('Welcome pavamol');
  await page.getByRole('link', { name: 'Log out' }).click();
})