import {test, expect} from '@playwright/test'
import { MyInfoPage } from '../../pages/myinfo/MyInfoPage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('My Info - Attachments',()=>{
        let loginPage;
        let myInfoPage;

    test.beforeEach(async ({page})=>{

        loginPage = new LoginPage(page);
        myInfoPage = new MyInfoPage(page);

        //Login
        await loginPage.open();
        await loginPage.login('Admin','admin123')
        await expect(page).toHaveURL(/dashboard/)
        await myInfoPage.openMyInfo();
        await expect(myInfoPage.personalDetailsHeading).toBeVisible();
    });

    test('TC01 - Verify MyInfopage Elements', async () =>{
        await expect(myInfoPage.personalDetailsHeading).toBeVisible();
        await expect(myInfoPage.attachmentsHeading).toBeVisible();
        await expect(myInfoPage.addAttachementButton).toBeVisible();
        
    });

    test('TC02 - upload attachement successfully', async ({page}) =>{
        await myInfoPage.clickAddAttachment();

        // await expect(myInfoPage.fileInput).toBeVisible();

        await myInfoPage.uploadFile('tests/test-data/cat.jpg');

        await myInfoPage.clickSave();

        await expect(page.getByText('Successfully Saved',{
            exact: true
        })).toBeVisible();

        await expect(page.getByText('cat.jpg',{
            exact:true
        })).toBeVisible();

    });


    


})