export class MyInfoPage{
    constructor(page){
        this.page = page;

        this.myInfoMenu= page.getByRole('link',{name: 'My Info'});

        
        this.personalDetailsHeading = page.getByRole('heading',{
            name: 'Personal Details'
        });

        this.attachmentsHeading = page.getByText('Attachments',{
            exact:true
        })

        this.addAttachmentButton = page.getByRole('button', {name: 'Add'});

        this.fileInput = page.locator('input[type="file"]');

        this.attachmentSaveButton = page.getByRole('button',{
            name: 'Save'
        }).last();
        this.attachmentRows = page.locator('.oxd-table-body .oxd-table-card');
        // My Info sub-navigation
        this.contactDetailsTab = page.getByText('Contact Details', { exact: true });
        this.emergencyContactsTab = page.getByText('Emergency Contacts', { exact: true });

        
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

    async saveAttachment() {
        await this.attachmentSaveButton.click();
    }

    getAttachmentRow(fileName) {
        return this.attachmentRows.filter({ hasText: fileName });
    }
    async openContactDetails() {
        await this.contactDetailsTab.click();
    }
    async openEmergencyContacts() {
        await this.emergencyContactsTab.click();
    }


}