import {test, expect} from '@playwright/test';

/*
Approach 1
test('@sanity @ regression test1',async ({page})=>{
    await page.goto('https://google.com/');
    await expect(page).toHaveTitle('Google');
});

To execute:
npx playwright test tagging.spec.ts --grep "@sanity"

(?=*.@sanity) Checks if sanity present
(?=*.@regression) Checks if regression present
npx playwright test tagging.spec.ts --grep "(?=*.@sanity)(?=*.@regression)" Runs tests which are part of sanity and regression both at once 
npx playwright test tagging.spec.ts --grep "@sanity|@regression" Runs all test having either sanity or regression

All tests except sanity
npx playwright test tagging.spec.ts --grep-invert "@sanity"

Only sanity not regression
npx playwright test tagging.spec.ts --grep "@sanity" --grep-invert "@regression"

From config file:

grep : /@sanity/,
*/


test('Check title of page',{tag:'@sanity'},async ({page})=>{
    await page.goto('https://google.com/');
    await expect(page).toHaveTitle('Google');
});

test('Check nav to Store app',{tag:'@regression'},async ({page})=>{
    await page.goto('https://google.com/');
    await page.locator("text='Store'").click();
    await expect(page).toHaveTitle('Google Store for Google Made Devices & Accessories');
});

test('Check Store Product',{tag:['@sanity','@regression']},async ({page})=>{
    await page.goto('https://google.com/');
    await page.locator("text='Store'").click();
    await expect(page.locator(".u1Pyj.vSlm6c.sqp3le")).toHaveText('Popular on the Google Store.');
});