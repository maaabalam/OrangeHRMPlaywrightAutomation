import { expect, Locator, Page } from "@playwright/test";
import { ModulePage } from './ModulePage';
import type { EmployeeTestData } from '../Utility/ExcelTestData';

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

    async addEmployee(employeeDetails: EmployeeTestData){
        await this.ADDEMPLOYEE_FIRSTNAME.fill(employeeDetails['First Name']);
        await this.ADDEMPLOYEE_MIDDLENAME.fill(employeeDetails['Middle Name']);
        await this.ADDEMPLOYEE_LASTNAME.fill(employeeDetails['Last Name']);
        await this.ADDEMPLOYEE_ID.fill(employeeDetails['Employee ID']);
    }

    async saveEmployee(){
        await this.SAVE_BUTTON.click();
    }

    async searchEmployeeById(employeeId: string){
        await this.goToEmployeeList();
        await this.SEARCH_EMPLOYEE_ID.fill(employeeId);
        await this.SEARCH_BUTTON.click();
    }

    async verifyEmployee(employeeDetails: EmployeeTestData){
        await this.searchEmployeeById(employeeDetails['Employee ID']);
        const employeeTable = this.page.getByRole('table');
        const employeeRow = employeeTable
            .getByRole('row')
            .filter({
                has: this.page.getByRole('cell', {
                    name: employeeDetails['Employee ID'],
                    exact: true,
                }),
            });

        await expect(employeeRow).toHaveCount(1);
        await expect(employeeRow).toBeVisible();

        const cells = employeeRow.getByRole('cell');

        await expect(cells.nth(1)).toHaveText(employeeDetails['Employee ID']);
        await expect(cells.nth(2)).toHaveText(
            `${employeeDetails['First Name']} ${employeeDetails['Middle Name']}`,
        );
        await expect(cells.nth(3)).toHaveText(employeeDetails['Last Name']);
    }

    async resetEmployeeSearch(){
        await this.RESET_BUTTON.click();
    }

    async deleteEmployee(employeeId: string){
        const employeeRow = this.page
            .getByRole('row')
            .filter({ hasText: employeeId });

        await expect(employeeRow).toHaveCount(1);
        await employeeRow.getByRole('button').nth(1).click();

        const confirmationDialog = this.page.getByRole('dialog');
        await expect(confirmationDialog).toContainText('Are you Sure?');
        await confirmationDialog.getByRole('button', { name: 'Yes, Delete' }).click();
        await expect(employeeRow).toHaveCount(0);
    }
}