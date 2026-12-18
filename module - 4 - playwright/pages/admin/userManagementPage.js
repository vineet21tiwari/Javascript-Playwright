export class UserManagementPage {
    constructor(page){
        this.page = page;

        this.userOption = page.getByText('Users',{exact: true})


        this.systemUsersHeading = page.getByRole('heading',{name: 'System Users'});

        // this.usernameInput = page.getByRole('textbox',{name: 'Username'});

        // Input fields
        // this.usernameInput = page.getByRole('textbox').first();
        this.usernameInput = page.locator('.oxd-input-group').filter({hasText: 'Username'}).locator('input');
        this.employeeNameInput = page.getByPlaceholder('Type for hints...');

        //dropdowns
        this.userRoleDropdown = page.locator('.oxd-select-text').first();
        this.statusDropdown = page.locator('.oxd-select-text').nth(1);

        //buttons
        this.searchButton = page.getByRole('button',{ name: 'Search'});
        this.resetButton = page.getByRole('button',{ name: 'Reset'});
        this.addButton = page.getByRole('button',{ name: 'Add'});

        this.recordsFound = page.getByText(/\(\d+\) Records Found/);

        this.rows = page.locator('.oxd-table-body .oxd-table-card');

        this.addUserHeading = page.getByRole('heading', {
            name : 'Add User'
        });

        this.addUserRoleDropdown = page.locator('.oxd-select-text').first();
        this.addUserStatusDropdown = page.locator('.oxd-select-text').nth(1);

        this.addUserEmployeeName = page.getByPlaceholder('Type for hints...');
        this.addUserUsername = page.locator('.oxd-input-group').filter({hasText: 'Username'}).locator('input')

        this.passwordInput = page.locator('input[type="password"]').first();
        this.confirmPasswordInput = page.locator('input[type="password"]').nth(1);

        this.saveButton = page.getByRole('button' , { name: 'Save'});

        this.cancelButton = page.getByRole('button' , { name: 'Cancel'});

    }

    async openUsers(){
        await this.userOption.click();
    }

    async enterUsername(username){
        await this.usernameInput.fill(username);
    }

    async enterEmployeeName(employeeName){
        await this.employeeNameInput.fill(employeeName);
    }

    // Employee Name is an autocomplete: typed text alone is "Invalid" until a suggestion is picked
    async selectEmployeeName(searchText){
        await this.employeeNameInput.fill(searchText);
        const option = this.page.locator('.oxd-autocomplete-option')
            .filter({ hasNotText: /Searching|No Records Found/ })
            .first();
        await option.click();
    }

    async clickSearch(){
        await this.searchButton.click();
    }

    async clickReset(){
        await this.resetButton.click();
    }

    async clickAdd(){
        await this.addButton.click();
    }

    async getRowCount(){
        return await this.rows.count();
    }

    async selectUserRole(role){
        await this.userRoleDropdown.click();
        await this.page.getByRole('option',{name : role}).click();
    }

    async selectStatus(status){
        await this.statusDropdown.click();
        await this.page.getByRole('option', {name: status}).click();
    }

    async selectAddUserRole(role){
        await this.addUserRoleDropdown.click();
        await this.page.getByRole('option',{name : role}).click();
    }

    async selectAddUserStatus(status){
        await this.addUserStatusDropdown.click();
        await this.page.getByRole('option', {name: status}).click();
    }

    async selectEmployeeVisible(searchText){
        await this.addUserEmployeeName.fill(searchText);
        const option = this.page.locator('.oxd-autocomplete-option').filter({
            hasNotText: /Searching| No Records Found/
        }).first();
        await option.waitFor({state: 'visible'});
        await option.click();
    }

    async selectEmployeeAttached(searchText){
        await this.addUserEmployeeName.fill(searchText);
        const option = this.page.locator('.oxd-autocomplete-option').filter({
            hasNotText: /Searching| No Records Found/
        }).first();
        await option.waitFor({state: 'attached'});
        await option.click();
    }

    async selectEmployeeHidden(searchText){
        await this.addUserEmployeeName.fill(searchText);
        const option = this.page.locator('.oxd-autocomplete-option').filter({
            hasNotText: /Searching| No Records Found/
        }).first();
        await option.waitFor({state: 'visible'});
        await option.click();
        await option.waitFor({
            state: 'hidden'
        })
    }

    async selectEmployeeDetached(searchText){
        await this.addUserEmployeeName.fill(searchText);
        const option = this.page.locator('.oxd-autocomplete-option').filter({
            hasNotText: /Searching| No Records Found/
        }).first();
        await option.waitFor({state: 'visible'});
        await option.click();
        await option.waitFor({
            state: 'detached'
        })
    }

    async enterNewUsername(username){
        await this.addUserUsername.fill(username);
    }

    async enterPasswords(password,confirmPassword){
        await this.passwordInput.fill(password);
        await this.confirmPasswordInput.fill(confirmPassword);
    }

    async clickSave(){
        await this.saveButton.click();
    }

    async clickCancel(){
        await this.cancelButton.click();
    }


    getRow(index){
        return this.rows.nth(index);
    }

}

// await locator.waitFor({state: 'state-name',timeout: timeInMilliSecpnds})

// state : visible -----------> element exists and is visible : example employee suggestion
// state : 'hidden' ----------> element exists but is hidden or disappears from visibility 
// state : 'attached' --------> element exists DOM  
// state : 'detached' --------> element is removed from DOM 