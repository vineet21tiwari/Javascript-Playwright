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

        this.saveButton = page.getByRole('button',{
            name: 'Save'
        }).last();

        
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
}