import { test, expect } from '@playwright/test';

test('Understanding TraceViewer', async ({ page,context }) => {

/*
Approach 1: 
Go to config file (use)
There are multiple options of trace like off,on,on-all-retries,etc.
retain-on-failure: It retains the trace of failure until next failure.
Trace file is created in test-results
The trace file will be part of report.
The file can be open in trace viewer.
It provides timetravel feature which gives all actions performed.
In Trace viewer:- 
Action: Each and every action is recorded. It also contains (After and Before feature)
Metadata: Captures data like viewport, time, etc.

Locator: It locates matching element in the trace view page and highlights it.
Call: It shows Time, Parameters used in corresponding action
Log: It shows corresponding action background processes
Errors: Shows errors
Console
Network: Shows API calls
Source: Test Code
Attachments: Shows attachments used 

Approach 2: Local Trace through terminal
Specific Trace:
npx playwright test tracing.spec.ts --headed --trace on

Approach 3: In code
context.tracing.start({screenshot:true, snapshots:true});
context.tracing.stop({path:'trace.zip'});
To access the file: npx playwright show-trace trace.zip
Or upload on https://trace.playwright.dev/   
*/

  context.tracing.start({screenshots:true,snapshots:true});
  await page.goto('https://demoblaze.com/');
  await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('pavamol');
  await page.locator('#loginpassword').fill('test@123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.locator('#nameofuser')).toContainText('Welcome pavamol');
  await page.getByRole('link', { name: 'Log out' }).click();
  context.tracing.stop({path:'trace.zip'});
})