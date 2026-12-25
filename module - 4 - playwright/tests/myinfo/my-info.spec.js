import {test, expect} from '@playwright/test'
import path from 'node:path';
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
        await loginPage.login('Admin','admin123');
        await expect(page).toHaveURL(/dashboard/);
        await myInfoPage.openMyInfo();
        await expect(page).toHaveURL(/pim\/viewPersonalDetails/);
        await expect(myInfoPage.personalDetailsHeading).toBeVisible();
    });

    test('TC01 - Verify MyInfopage Elements', async () =>{
        await expect(myInfoPage.personalDetailsHeading).toBeVisible();
        await expect(myInfoPage.attachmentsHeading).toBeVisible();
        await expect(myInfoPage.addAttachmentButton).toBeVisible();
        
    });

    test('TC02 - upload attachement successfully', async ({page}) =>{
        await myInfoPage.clickAddAttachment();

        // await expect(myInfoPage.fileInput).toBeVisible();

        await myInfoPage.uploadFile(path.resolve(__dirname, '../test-data/cat.jpg'));
        await myInfoPage.clickSave();
        await expect(page.getByText('Successfully Saved', { exact: true })).toBeVisible();
        await expect(page.getByText('cat.jpg', { exact: true })).toBeVisible();
    });

    test('TC03 - download uploaded attachment', async ({page}) =>{
        const row = myInfoPage.getAttachmentRow('cat.jpg');
        await expect(row).toBeVisible();

        const downloadPromise = page.waitForEvent('download');
        await row.locator('button').last().click();
        const download = await downloadPromise;
        expect(download.suggestedFilename()).toContain('cat');
    });

    test('TC04 - Delete the given test attachment', async ({page}) => {
        const row = myInfoPage.getAttachmentRow('cat.jpg');
        await expect(row).toBeVisible();
        await row.locator('button').nth(1).click();
        await page.getByRole('button', { name: /Yes, Delete/ }).click();

        await expect(page.getByText(/Successfully\s+Deleted/)).toBeVisible();
        await expect(myInfoPage.getAttachmentRow('cat.jpg')).toHaveCount(0);
    });

    test('TC05 - Update one safe Personal Detail and restore it', async ({page}) => {
        const field = page.getByRole('textbox', { name: 'Middle Name' });
        const originalValue = await field.inputValue();

        await field.fill('AutomationTest');
        await page.getByRole('button', { name: 'Save' }).first().click();
        await expect(page.getByText(/Successfully Updated|Successfully Saved/)).toBeVisible();

        await field.fill(originalValue);
        await page.getByRole('button', { name: 'Save' }).first().click();
        await expect(page.getByText(/Successfully Updated|Successfully Saved/)).toBeVisible();
        await expect(field).toHaveValue(originalValue);
    });

    test('TC06 - Verify required-field validation', async ({page}) => {
        const requiredField = page.getByRole('textbox', { name: 'First Name' });
        const originalValue = await requiredField.inputValue();

        await requiredField.fill('');
        await requiredField.press('Tab');
        await page.getByRole('button', { name: 'Save' }).first().click();
        await expect(page.getByText(/Successfully Updated|Successfully Saved/)).toHaveCount(0);

        if (originalValue) {
            await requiredField.fill(originalValue);
            await page.getByRole('button', { name: 'Save' }).first().click();
        }
    });

    test('TC07 - Navigate to Contact Details', async ({page}) => {
        await myInfoPage.openContactDetailsTab();
        await expect(page).toHaveURL(/contactDetails/i);
        await expect(page.getByRole('heading', { name: 'Contact Details', exact: true })).toBeVisible();
    });

    test('TC08 - Verify Emergency Contacts Add form and cancel', async ({page}) => {
        await myInfoPage.openEmergencyContactsTab();
        await expect(page.getByText('Emergency Contacts', { exact: true }).first()).toBeVisible();
        await page.getByRole('button', { name: 'Add' }).first().click();
        await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
        await page.getByRole('button', { name: 'Cancel' }).click();
    });

    test('TC09 - Verify browsefile upload using file chooser event', async ({page}) => {
        await myInfoPage.openEmergencyContactsTab();
        await page.getByRole('button', { name: 'Add'}).last().click();
        const fileChooserPromise = page.waitForEvent('filechooser');
        await page.getByText('Browse', { exact: true }).click();
        const fileChooser = await fileChooserPromise;
        await fileChooser.setFiles(path.resolve(__dirname, '../test-data/Flowers.jpg'));

        await expect(page.getByText('Flowers.jpg', { exact: true })).toBeVisible();
        await page.getByRole('button', { name: 'Save' }).last().click();
        await expect(page.getByText('Successfully Saved', { exact: true })).toBeVisible();
       // await expect(myInfoPage.getAttachmentRow('Flowers.jpg')).toBeVisible();
    });

})