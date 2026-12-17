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

        await myInfoPage.saveAttachment();

        await expect(page.getByText('Successfully Saved',{
            exact: true
        })).toBeVisible();

        await expect(page.getByText('cat.jpg',{
            exact:true
        })).toBeVisible();

    });

    test('TC03 - Download uploaded attachment', async ({ page }) => {

        const fileName = 'cat.jpg';
        const row = myInfoPage.getAttachmentRow(fileName);
        await expect(row).toBeVisible();
        // Inspect the row once and adjust the action-button index if needed.
        const downloadButton = row.locator('button').last();
        const downloadPromise = page.waitForEvent('download');
        await downloadButton.click();
        const download = await downloadPromise;
        expect(download.suggestedFilename()).toContain('cat');

    });

    test('TC04 - Delete only the given attachment', async ({ page }) => {
        const fileName = 'cat.jpg';
        const row = myInfoPage.getAttachmentRow(fileName);
        await expect(row).toBeVisible();
        // Inspect the row once and use the actual Delete action index/title.
        const deleteButton = row.locator('button').last();
        await deleteButton.click();
        await page.getByRole('button', { name: /Yes, Delete/ }).click();
        await expect(
        page.getByText('Successfully Deleted', { exact: true })
        ).toBeVisible();
        await expect(page.getByText(fileName, { exact: true })).toHaveCount(0);
    });


  
})