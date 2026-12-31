

// Method          purpose                 example
// GET             RETRIEVE DATA           search users 
// POST            CREATE DATA             add a new user 
// PUT             Update Data             edit an existing user 
// PATCH           partially update data   update users' status 
// DELETE          delete data             delete a user 

// HTTP Status code 
// status code                     Meaning
// 200 OK                          Request successful 
// 201 created                     Resource created 
// 204 no content                  successful without response body 
// 400 Bad request                 invalid request 
// 401 unauthorized                authentication required or invalid
// 403 forbidden                   permission denied 
// 404 not found                   resource not found 
// 500 internal server error       server-side error 
// 503 service unavailable         server temporarily unavailable 

import {test,expect} from '@playwright/test';
import {LoginPage} from '../../pages/LoginPage';

test('TC01 - capture netwrok requests', async ({page})=>{

    page.on('request', request =>{
            console.log('Method: ',request.method())
            console.log('URL: ',request.url())
    });
    const loginPage = new LoginPage(page);
    await loginPage.open();

    await loginPage.login('Admin','admin123');

    await expect(page).toHaveURL(/dashboard/)

    await expect(page.getByRole('heading',{ name: 'Dashboard'})).toBeVisible();
});
