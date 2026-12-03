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

    getRow(index){
        return this.rows.nth(index);
    }

}