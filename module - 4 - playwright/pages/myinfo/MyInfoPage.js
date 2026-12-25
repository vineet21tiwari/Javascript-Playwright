export class MyInfoPage{
    constructor(page){
        this.page = page;

        this.myInfoMenu= page.getByRole('link',{name: 'My Info'});

        this.personalDetailsHeading = page.getByRole('heading',{
            name: 'Personal Details',
            exact: true
        });

        this.attachmentsHeading = page.getByText('Attachments',{
            exact:true
        });
        this.addAttachmentButton = page.getByRole('button', {name: 'Add'});
        this.fileInput = page.locator('input[type="file"]');
        this.saveButton = page.getByRole('button', { name: 'Save' }).last();
        this.attachmentRows = page.locator('.oxd-table-body .oxd-table-card');
        this.contactDetailsTab = page.getByRole('tab', { name: 'Contact Details' });
        this.emergencyContactsTab = page.getByRole('tab', { name: 'Emergency Contacts' });
    }

    async openMyInfo(){
            await this.myInfoMenu.click();
    }

    async clickAddAttachment(){
        await this.addAttachmentButton.click();
    }

    async uploadFile(filePath){
        await this.fileInput.setInputFiles(filePath);
    }

    async clickSave(){
        await this.saveButton.click();
    }

    getAttachmentRow(fileName) {
        return this.attachmentRows.filter({ hasText: fileName });
    }

    async openContactDetailsTab() {
        await this.contactDetailsTab.click();
    }

    async openEmergencyContactsTab() {
        await this.emergencyContactsTab.click();
    }

    async fileChooserPromise(){
        return this.page.waitForEvent('filechooser');
    }
}