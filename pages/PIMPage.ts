import { expect, Locator, Page } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { ModulePage } from './ModulePage';

export class PIMPage extends ModulePage {
    readonly CONFIGURATION: Locator;
    readonly EMPLOYEE_LIST: Locator;
    readonly ADD_EMPLOYEE: Locator;
    readonly REPORTS: Locator;
    readonly ADDEMPLOYEE_FIRSTNAME: Locator;
    readonly ADDEMPLOYEE_MIDDLENAME: Locator;
    readonly ADDEMPLOYEE_LASTNAME: Locator;
    readonly ADDEMPLOYEE_ID:Locator;
    readonly SAVE_BUTTON: Locator;
    readonly SEARCH_EMPLOYEE_ID: Locator;
    readonly SEARCH_BUTTON: Locator;
    readonly RESET_BUTTON: Locator;

    readonly EmployeeDetails = {
        FirstName: faker.person.firstName(),
        MiddleName: faker.person.middleName(),
        LastName: faker.person.lastName(),
        EmployeeId: `E2E${Date.now().toString().slice(-7)}`,
    };

    constructor(page: Page){
        super(
            page,
            /\/pim\/viewEmployeeList$/,
            page.getByRole('heading', { name: 'Employee Information' }),
            page.getByRole('button', { name: 'Search' }),
        );
        this.CONFIGURATION =  page.getByRole('listitem').filter({ hasText: 'Configuration' });
        this.EMPLOYEE_LIST =  page.getByRole('listitem').filter({ hasText: 'Employee List' });
        this.ADD_EMPLOYEE =  page.getByRole('listitem').filter({ hasText: 'Add Employee' });
        this.REPORTS =  page.getByRole('listitem').filter({ hasText: 'Reports' });
        this.ADDEMPLOYEE_FIRSTNAME = page.getByRole('textbox', { name: 'First Name' });
        this.ADDEMPLOYEE_MIDDLENAME = page.getByRole('textbox', { name: 'Middle Name' });
        this.ADDEMPLOYEE_LASTNAME = page.getByRole('textbox', { name: 'Last Name' });
        this.ADDEMPLOYEE_ID = page.getByRole('textbox').nth(4);
        this.SAVE_BUTTON = page.getByRole('button', { name: 'Save' });
        this.SEARCH_EMPLOYEE_ID = page.locator("//label[text() = 'Employee Id']/../following-sibling::div/input");
        this.SEARCH_BUTTON = page.getByRole('button', { name: 'Search' });
        this.RESET_BUTTON = page.getByRole('button', { name: 'Reset' });
    }

    async goToConfiguration(){
        await this.CONFIGURATION.click();
    }

    async goToEmployeeList(){
        await this.EMPLOYEE_LIST.click();
    }
    
    async goToAddEmployee(){
        await this.ADD_EMPLOYEE.click();
    }

    async goToReports(){
        await this.REPORTS.click();
    }

    async addEmployees(){
        await this.ADDEMPLOYEE_FIRSTNAME.fill(this.EmployeeDetails.FirstName);
        await this.ADDEMPLOYEE_MIDDLENAME.fill(this.EmployeeDetails.MiddleName);
        await this.ADDEMPLOYEE_LASTNAME.fill(this.EmployeeDetails.LastName);
        await this.ADDEMPLOYEE_ID.fill(this.EmployeeDetails.EmployeeId);
    }

    async saveEmployee(){
        await this.SAVE_BUTTON.click();
    }

    async searchEmployeeById(employeeId: string = this.EmployeeDetails.EmployeeId){
        await this.goToEmployeeList();
        await this.SEARCH_EMPLOYEE_ID.fill(employeeId);
        await this.SEARCH_BUTTON.click();
    }

    async verifyAddedEmployeeDetails(){
        await this.searchEmployeeById();
        const employeeTable = this.page.getByRole('table');
        const employeeRow = employeeTable
            .getByRole('row')
            .filter({
                has: this.page.getByRole('cell', {
                    name: this.EmployeeDetails.EmployeeId,
                    exact: true,
                }),
            });

        await expect(employeeRow).toHaveCount(1);
        await expect(employeeRow).toBeVisible();

        const cells = employeeRow.getByRole('cell');

        await expect(cells.nth(1)).toHaveText(this.EmployeeDetails.EmployeeId);
        await expect(cells.nth(2)).toHaveText(
            `${this.EmployeeDetails.FirstName} ${this.EmployeeDetails.MiddleName}`,
        );
        await expect(cells.nth(3)).toHaveText(this.EmployeeDetails.LastName);
    }

    async resetEmployeeSearch(){
        await this.RESET_BUTTON.click();
    }

    async deleteAddedEmployee(){
        const employeeRow = this.page
            .getByRole('row')
            .filter({ hasText: this.EmployeeDetails.EmployeeId });

        await expect(employeeRow).toHaveCount(1);
        await employeeRow.getByRole('button').nth(1).click();

        const confirmationDialog = this.page.getByRole('dialog');
        await expect(confirmationDialog).toContainText('Are you Sure?');
        await confirmationDialog.getByRole('button', { name: 'Yes, Delete' }).click();
        await expect(employeeRow).toHaveCount(0);
    }
}