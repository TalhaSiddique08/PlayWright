import {test,expect, Page} from '@playwright/test';

/*
A hook is a function that Playwright runs before or after your tests.
Hooks hold the steps that many tests share, like opening a page or adding test data, so you do not repeat them in every test.
Types of hooks:
test.beforeEach()	Before each test
test.afterEach()	After each test
test.beforeAll()	Once, before the first test in the file (or group)
test.afterAll()	Once, after the last test in the file (or group)
*/

/*test.beforeAll('BeforeAll',async() =>{
    console.log("This is Before all test")
})
test.afterEach('Aftereach',async() =>{
    console.log("This is After all test")
})
test.beforeEach('Beforeeach',async() =>{
    console.log("This is Before each test")
})
test.afterEach('Aftereach',async() =>{
    console.log("This is After each test")
})
test('Test1', async ({}) => {
    console.log("This is Test1");
});

test('Test2', async ({}) => {
    console.log("This is Test2");
});

test('Test3', async ({}) => {
    console.log("This is Test3");
});

test('Test4', async ({}) => {
    console.log("This is Test4");
});
*/

/*
Running 4 tests using 1 worker
[chromium] › tests\hooks.spec.ts:25:1 › Test1
This is Before all test
This is Before each test
This is Test1
This is After all test
This is After each test
[chromium] › tests\hooks.spec.ts:29:1 › Test2
This is Before each test
This is Test2
This is After all test
This is After each test
[chromium] › tests\hooks.spec.ts:33:1 › Test3
This is Before each test
This is Test3
This is After all test
This is After each test
[chromium] › tests\hooks.spec.ts:37:1 › Test4
This is Before each test
This is Test4
This is After all test
This is After each test
*/

/*
Goto web app
login
find products
logout

login
add product to cart
logout

close app
*/

let page:Page;
test.beforeAll('Open Website', async({browser})=>{
    page = await browser.newPage();

    await page.goto('https://demoblaze.com/');
})

test.afterAll('Open Website', async()=>{
    await page.close();
})

test.beforeEach('Login', async() => {
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('pavamol');
  await page.locator('#loginpassword').fill('test@123');
  await page.getByRole('button', { name: 'Log in' }).click();
})

test.beforeEach("Logout", async()=>{
    await page.getByRole('link', { name: 'Log out' }).click();
})

test('Find Number of Products', async()=>{
    const products = page.locator('#tbodyid .hrefch');
    await page.waitForTimeout(2000);
    console.log(await products.count());
    await expect(products).toHaveCount(9);
})

test('Add Product to Cart', async()=>{
    await page.locator("text='Samsung galaxy s6'").click();

    // Handle alert before click
    page.once('dialog',async(dialog)=>{
        expect(dialog.message()).toContain('Product added');
        await dialog.accept();
    });
    await page.locator('.btn.btn-success.btn-lg').click();
})