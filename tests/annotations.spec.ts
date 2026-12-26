/*
Playwright supports tags and annotations that are displayed in the test report.
Annotations can be added to a single test or a group of tests.
Built-in annotations can be conditional, in which case they apply when the condition is truthy, and may depend on test fixtures. 
There could be multiple annotations on the same test, possibly in different configurations.

Built-in annotations:
test.skip() marks the test as irrelevant. Playwright does not run such a test. Use this annotation when the test is not applicable in some configuration.
test.fail() marks the test as failing. Playwright will run this test and ensure it does indeed fail. If the test does not fail, Playwright will complain.
test.fixme() marks the test as failing. Playwright will not run this test, as opposed to the fail annotation. Use fixme when running the test is slow or crashes.
test.slow() marks the test as slow and triples the test timeout.
test.only() runs only this test in the entire project
*/

import {test, expect} from '@playwright/test';

test('test1',async ({page})=>{
    await page.goto('https://google.com/');
    await expect(page).toHaveTitle('Google');
});

/*
//only
test.only('test2',async ({page})=>{
    await page.goto('https://google.com/');
    await expect(page).toHaveTitle('Google');
})
*/

//skip
test.skip('test3',async ({page})=>{
    await page.goto('https://google.com/');
    await expect(page).toHaveTitle('Google');
});

//Skip based on Condition
test('test4',async ({page,browserName})=>{
    test.skip(browserName==='chromium','this test skipped if browser is firefox');
    await page.goto('https://google.com/');
    await expect(page).toHaveTitle('Google');
});

// Fail
test.fail('test5',async ({page})=>{
    await page.goto('https://google.com/');
    await expect(page).toHaveTitle('Google');
});

//Fixme (It gets skips)
test.fixme('test6',async ({page})=>{
    await page.goto('https://google.com/');
    // No assertion
});

//slow
test('test7',async ({page})=>{
    test.slow(); // 3x the default time (90sec)
    await page.goto('https://google.com/');
    await expect(page).toHaveTitle('Google');
});