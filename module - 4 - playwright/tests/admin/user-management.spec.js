import {test, expect} from '@playwright/test'
import { AdminPage } from '../../pages/admin/AdminPage';
import { UserManagementPage } from '../../pages/admin/userManagementPage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Admin - User Manangement',()=>{
        let loginPage;
        let adminPage;
        let userManagementPage;

    test.beforeEach(async ({page})=>{

        loginPage = new LoginPage(page);
        adminPage = new AdminPage(page);
        userManagementPage = new UserManagementPage(page);

        //Login
        await loginPage.open();
        await loginPage.login('Admin','admin123')
        await expect(page).toHaveURL(/dashboard/)
        await adminPage.openAdmin();
        await expect(page).toHaveURL(/admin/)
    });

    test('TC01 - Verify page Elements', async () =>{
        await expect(userManagementPage.searchButton).toBeVisible();
        await expect(userManagementPage.resetButton).toBeVisible();
        await expect(userManagementPage.addButton).toBeVisible();
        await expect(userManagementPage.systemUsersHeading).toBeVisible();
    });

    test('TC02 - Search User by username', async () =>{
        await userManagementPage.enterUsername('Admin');
        await userManagementPage.clickSearch();
        await expect(userManagementPage.recordsFound).toBeVisible();
    });

    test('TC03 - Search User by status', async () =>{
        const rowCount = await userManagementPage.getRowCount();

        console.log(rowCount)
    });

    test('TC04 - Search User by multiple filters', async () =>{
        await userManagementPage.enterUsername('Admin');
        await userManagementPage.selectUserRole('Admin');
        await userManagementPage.selectStatus('Enabled');

        await userManagementPage.clickSearch();
        
        await expect(userManagementPage.recordsFound).toBeVisible();

        const rowCount = await userManagementPage.getRowCount();
        expect(rowCount).toBeGreaterThan(0);
    });

    test('TC05 - verify Reset functionality', async () =>{
        await userManagementPage.enterUsername('Admin');
        await userManagementPage.selectUserRole('Admin');
        await userManagementPage.selectStatus('Enabled');
        await userManagementPage.selectEmployeeName('a')

        await expect(userManagementPage.usernameInput).toHaveValue('Admin')
        await expect(userManagementPage.userRoleDropdown).toContainText('Admin')
        await expect(userManagementPage.statusDropdown).toContainText('Enabled')
        await expect(userManagementPage.employeeNameInput).not.toBeEmpty()

        await userManagementPage.clickReset();

        await expect(userManagementPage.usernameInput).toBeEmpty();
        await expect(userManagementPage.userRoleDropdown).toContainText('-- Select --')
        await expect(userManagementPage.statusDropdown).toContainText('-- Select --')
        await expect(userManagementPage.employeeNameInput).toBeEmpty();


    });

    test('TC06 - Verify add button navigates to add user page', async ({page}) =>{
        await userManagementPage.clickAdd();

        await expect(page).toHaveURL(/saveSystemUser/)

        await expect(page.getByRole('heading',{name : 'Add User'})).toBeVisible();
    });

    test('TC07 - Verfify cancel button on Add User Page', async({page}) =>{
        await userManagementPage.clickAdd();

        await expect(page).toHaveURL(/saveSystemUser/);
        await expect(page.getByRole('heading',{name : 'Add User'})).toBeVisible();

        await expect(userManagementPage.cancelButton).toBeVisible();
        await expect(userManagementPage.cancelButton).toBeEnabled();

        await userManagementPage.clickCancel();
        await expect(page).toHaveURL(/viewSystemUser/);

    });

    test('TC08 - Add a new User Successfully with visible State', async({page}) =>{
        await userManagementPage.clickAdd();

        await expect(page).toHaveURL(/saveSystemUser/);
        await expect(page.getByRole('heading',{name : 'Add User'})).toBeVisible();

        await expect(userManagementPage.cancelButton).toBeVisible();
        await expect(userManagementPage.cancelButton).toBeEnabled();

        await userManagementPage.selectAddUserRole('ESS');

        await userManagementPage.selectEmployeeVisible('a');
        
        await userManagementPage.selectAddUserStatus('Enabled');

        const username = `testuser_${Date.now()}`;

        await userManagementPage.enterNewUsername(username);
        const password = 'Test@12345';
        await userManagementPage.enterPasswords(password,password);

        await userManagementPage.clickSave();

        const successMessage = page.getByText('Successfully Saved',{
            exact: true
        });
        await expect(successMessage).toBeVisible();
        await expect(page).toHaveURL(/viewSystemUser/);
        await userManagementPage.enterUsername(username);
        await userManagementPage.clickSearch();

        await expect(page.getByText(username,{exact: true})).toBeVisible();


    });

    test('TC09 - password mismatch', async({page}) =>{
        await userManagementPage.clickAdd();

        await expect(page).toHaveURL(/saveSystemUser/);
        await expect(page.getByRole('heading',{name : 'Add User'})).toBeVisible();

        await expect(userManagementPage.cancelButton).toBeVisible();
        await expect(userManagementPage.cancelButton).toBeEnabled();

        await userManagementPage.selectAddUserRole('ESS');

        await userManagementPage.selectEmployeeVisible('Tomas Araya');
        await userManagementPage.selectAddUserStatus('Enabled');

        const username = `testuser_${Date.now()}`;

        await userManagementPage.enterNewUsername(username);
        const password = 'Test@12345';
        const password2 = 'Test@1234567'
        await userManagementPage.enterPasswords(password,password2);

        await userManagementPage.clickSave();

        await expect(page.getByText('Passwords do not match',{exact: true})).toBeVisible();


    });


    test('TC10 - clear username with keyboard', async({page}) =>{
         await userManagementPage.enterUsername('Admin');

         await expect(userManagementPage.usernameInput).toHaveValue('Admin');

         await userManagementPage.page.waitForTimeout(1500)

         await userManagementPage.usernameInput.press('Control+A');

         await userManagementPage.page.waitForTimeout(1500)

         await userManagementPage.usernameInput.press('Backspace')

         await userManagementPage.page.waitForTimeout(1500)

         await expect(userManagementPage.usernameInput).toBeEmpty();

    });

    test('TC11 - verfiy help tooltip using hover', async({page}) =>{

        const helpIcon = page.getByTitle('Help');

        await expect(helpIcon).toBeVisible();

        await helpIcon.hover();

        await userManagementPage.page.waitForTimeout(2000)

        await expect(helpIcon).toHaveAttribute('title','Help')

    });

    test('TC12 - delete any user except Admin', async({page}) =>{

        await expect(userManagementPage.rows.first()).toBeVisible();
        const rowCount = await userManagementPage.getRowCount();
        console.log('row count : ', rowCount)
        let deletedUsername = null;
        await userManagementPage.page.waitForTimeout(3000)

        for(let i = 0; i< rowCount;i++){
            const row = userManagementPage.getRow(i);
            console.log("Row : ", row);

            const cells  = row.locator('.oxd-table-cell')
             console.log("cell : ", cells);


            const username = (await cells.nth(1).innerText()).trim();
            console.log("Deleting user : ", deletedUsername);
            await userManagementPage.page.waitForTimeout(3000)

            
            if(username !== 'Admin'){
                deletedUsername = username
                console.log("Deleting user : ", deletedUsername);

                const deleteButton  = row.locator('button').first();
                await deleteButton.click();
                await userManagementPage.page.waitForTimeout(3000)

                await expect(page.getByText('Are you sure?')).toBeVisible();
                await page.getByRole('button',{
                    name: /Yes, Delete/
                }).click();

                await userManagementPage.page.waitForTimeout(2000)
                await expect(page.getByText('Successfully Deleted',{exact: true})).toBeVisible();

                break;
            }
        }

        expect(deletedUsername).not.toBeNull();

        await userManagementPage.enterUsername(deletedUsername);

        await userManagementPage.clickSearch();

        await expect(page.getByText(deletedUsername, {
            exact:true
        })).toHaveCount(0)

    });

    test('TC13 - Add a new User Successfully with Attached State', async({page}) =>{
        await userManagementPage.clickAdd();

        await expect(page).toHaveURL(/saveSystemUser/);
        await expect(page.getByRole('heading',{name : 'Add User'})).toBeVisible();

        await expect(userManagementPage.cancelButton).toBeVisible();
        await expect(userManagementPage.cancelButton).toBeEnabled();

        await userManagementPage.selectAddUserRole('ESS');

        await userManagementPage.selectEmployeeAttached('a');
        
        await userManagementPage.selectAddUserStatus('Enabled');

        const username = `testuser_${Date.now()}`;

        await userManagementPage.enterNewUsername(username);
        const password = 'Test@12345';
        await userManagementPage.enterPasswords(password,password);

        await userManagementPage.clickSave();

        const successMessage = page.getByText('Successfully Saved',{
            exact: true
        });
        await expect(successMessage).toBeVisible();
        await expect(page).toHaveURL(/viewSystemUser/);
        await userManagementPage.enterUsername(username);
        await userManagementPage.clickSearch();

        await expect(page.getByText(username,{exact: true})).toBeVisible();


    });

    test('TC14 - Add a new User Successfully with hidden State', async({page}) =>{
        await userManagementPage.clickAdd();

        await expect(page).toHaveURL(/saveSystemUser/);
        await expect(page.getByRole('heading',{name : 'Add User'})).toBeVisible();

        await expect(userManagementPage.cancelButton).toBeVisible();
        await expect(userManagementPage.cancelButton).toBeEnabled();

        await userManagementPage.selectAddUserRole('ESS');

        await userManagementPage.selectEmployeeAttached('a');
        
        await userManagementPage.selectAddUserStatus('Enabled');

        const username = `testuser_${Date.now()}`;

        await userManagementPage.enterNewUsername(username);
        const password = 'Test@12345';
        await userManagementPage.enterPasswords(password,password);

        await userManagementPage.clickSave();

        const successMessage = page.getByText('Successfully Saved',{
            exact: true
        });
        await expect(successMessage).toBeVisible();
        await expect(page).toHaveURL(/viewSystemUser/);
        await userManagementPage.enterUsername(username);
        await userManagementPage.clickSearch();

        await expect(page.getByText(username,{exact: true})).toBeVisible();


    });



})