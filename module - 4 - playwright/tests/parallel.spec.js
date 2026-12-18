// 1 Worker, test1---> test2----> test3----> test4

// in case of multiple workers , playwright can run differnet tests at the same Time 
// worker1---> test1 
// workr2---> test2 
// worker3----> test3 
// woprker4 ----> test4 
// worker ---> sepaate playwright runner that executes tests 


import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Parallel execution - verify pages after login', () => {

    // run the tests of this file at the same time, each on its own worker
    test.describe.configure({ mode: 'parallel' });

    // every test gets its own page, so every test logs in separately
    test.beforeEach(async ({ page }, testInfo) => {
        console.log(`START  worker ${testInfo.parallelIndex + 1} ---> ${testInfo.title}`);

        const loginPage = new LoginPage(page);
        await loginPage.open();
        await loginPage.login('Admin', 'admin123');
        await expect(page).toHaveURL(/dashboard/, { timeout: 15000 });
    });

    test.afterEach(async ({}, testInfo) => {
        console.log(`FINISH worker ${testInfo.parallelIndex + 1} ---> ${testInfo.title}`);
    });

    test('TC01 - Verify Dashboard page', async ({ page }) => {
        await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();
    });

    test('TC02 - Verify Admin page', async ({ page }) => {
        await page.getByRole('link', { name: 'Admin', exact: true }).click();
        await expect(page).toHaveURL(/viewSystemUsers/);
        await expect(page.getByRole('heading', { name: 'Admin', exact: true })).toBeVisible();
    });

    test('TC03 - Verify PIM page', async ({ page }) => {
        await page.getByRole('link', { name: 'PIM', exact: true }).click();
        await expect(page).toHaveURL(/viewEmployeeList/);
        await expect(page.getByRole('heading', { name: 'PIM', exact: true })).toBeVisible();
    });

    test('TC04 - Verify Leave page', async ({ page }) => {
        await page.getByRole('link', { name: 'Leave', exact: true }).click();
        await expect(page).toHaveURL(/viewLeaveList/);
        await expect(page.getByRole('heading', { name: 'Leave', exact: true })).toBeVisible();
    });

});
