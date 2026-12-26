import { test, expect } from '@playwright/test';

/*
test('Test1', async ({}) => {
    console.log("This is Test1");
});

test('Test2', async ({}) => {
    console.log("This is Test2");
});

test('Test3', async ({}) => {
    console.log("This is Test3");
});

Output : 
Running 3 tests using 3 workers
[chromium] › tests\grouping.spec.ts:11:1 › Test3
This is Test3
[chromium] › tests\grouping.spec.ts:7:1 › Test2
This is Test2
[chromium] › tests\grouping.spec.ts:3:1 › Test1
This is Test1
  3 passed (975ms)

The test executes in parallel so sequence in not maintain.
It can be changed by making
fullyParallel : false in config file
  */

// Descibe box have multiple tests. It is use to group tests.
// For executing specific group execution : npx playwright test grouping.spec.ts --grep Group1
test.describe('Group1', async () =>{
    test('Test1', async ({}) => {
    console.log("This is Test1");
});

test('Test2', async ({}) => {
    console.log("This is Test2");
});
})

test.describe('Group2', async () =>{
    test('Test3', async ({}) => {
    console.log("This is Test3");
});

test('Test4', async ({}) => {
    console.log("This is Test4");
});
})

