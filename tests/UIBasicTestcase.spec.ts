import { test, expect } from '@playwright/test';

test('Login Test', async ({page}) =>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
    const userName = page.locator('#username');
    const password = page.locator('#password');
    const dropdown = page.locator('select.form-control');
    await dropdown.selectOption('consult');
    await page.locator('.radiotextsty').nth(1).click();
    await page.locator('#okayBtn').click();
    await expect(page.locator('.radiotextsty').nth(1)).toBeChecked();
    await page.locator('#terms').check();
    await expect(page.locator('#terms')).toBeChecked();
    // expect(await expect(page.locator('#terms')).toBeChecked()).toBeFalsy();
    await expect(page.locator('[href*="documents-request"]')).toHaveAttribute("class", "blinkingText");
    await page.pause();

});

test('@child windown handle', async({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const documentLink = page.locator('[href*="documents-request"]')

    const [childPage] = await Promise.all([
        context.waitForEvent('page'),
        documentLink.click()
    ]);
    const text = await childPage.locator('.red').textContent();
    const domain = text?.split('@')[1]?.split(' ')[0];
    // await page.pause();
   

})