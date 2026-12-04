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

    test('TC08 - Add a new User Successfully', async({page}) =>{
        await userManagementPage.clickAdd();

        await expect(page).toHaveURL(/saveSystemUser/);
        await expect(page.getByRole('heading',{name : 'Add User'})).toBeVisible();

        await expect(userManagementPage.cancelButton).toBeVisible();
        await expect(userManagementPage.cancelButton).toBeEnabled();

        await userManagementPage.selectAddUserRole('ESS');

        await userManagementPage.selectEmployee('Tomas Araya');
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