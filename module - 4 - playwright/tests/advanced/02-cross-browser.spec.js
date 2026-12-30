// browser : Application which is used to open websites
// browser engine : component responsivble for interpreting website code and rendering the webpage


// Playwright browser type                     related browser                 rendering engine 
// chromium                                    chrome , edge                  blink 
// firefox                                     firefox                         Gecko
// webkit                                      safari                          webkit 

import {test,expect} from '@playwright/test';
import {LoginPage} from '../../pages/LoginPage';

test('TC01 - Verfiy successful login', async ({page})=>{
    const loginPage = new LoginPage(page);
    await loginPage.open();

    await loginPage.login('Admin','admin123');

    await expect(page).toHaveURL(/dashboard/)

    await expect(page.getByRole('heading',{ name: 'Dashboard'})).toBeVisible();
});

// TC02 : INVALID LOGIN 
// TC03 : SEARCH ADMIN USER 
// TC04 : SELECT USER ROLE 
// TC05 : OPEN MY INFO 

// TO enable parallel execution for this file only use 
// test.describe.configure({mode: 'parallel'});