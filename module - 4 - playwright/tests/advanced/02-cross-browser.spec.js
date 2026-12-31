// browser : Application which is used to open websites
// browser engine : component responsivble for interpreting website code and rendering the webpage


// Playwright browser type                     related browser                 rendering engine 
// chromium                                    chrome , edge                  blink 
// firefox                                     firefox                         Gecko
// webkit                                      safari                          webkit 

import {test,expect} from '@playwright/test';
import {LoginPage} from '../../pages/LoginPage';

test.describe.configure({mode: 'parallel'})
test.describe('cross browser testing', ()=> {

    test('TC01 - Verfiy successful login', async ({page})=>{
        const loginPage = new LoginPage(page);
        await loginPage.open();

        await loginPage.login('Admin','admin123');

        await expect(page).toHaveURL(/dashboard/)

        await expect(page.getByRole('heading',{ name: 'Dashboard'})).toBeVisible();
    });

    // TC02 : INVALID LOGIN 
    test('TC02 - Invalid login', async ({page})=>{
        const loginPage = new LoginPage(page);
        await loginPage.open();

        await loginPage.login('Admin','wrongpassword');

        await expect(page.getByText('Invalid credentials')).toBeVisible();
    });
    // TC03 : SEARCH ADMIN USER 
    test('TC03 - Search admin user', async ({page})=>{
        const loginPage = new LoginPage(page);
        await loginPage.open();

        await loginPage.login('Admin','admin123');  
        await expect(page).toHaveURL(/dashboard/);
        await expect(page.getByRole('heading',{ name: 'Dashboard'})).toBeVisible();
        await page.getByRole('link', { name: 'Admin' }).click();
        await expect(page.getByRole('heading', { name: 'Admin' })).toBeVisible();

    });

});
// TC02 : INVALID LOGIN 
// TC03 : SEARCH ADMIN USER 
// TC04 : SELECT USER ROLE 
// TC05 : OPEN MY INFO 

// TO enable parallel execution for this file only use 
// test.describe.configure({mode: 'parallel'});