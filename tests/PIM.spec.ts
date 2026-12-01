import { expect, test } from '../fixtures/ClassInitialiseFixture';
import { TestData } from '../Utility/ExcelTestData';

test('PIM page loads at the expected route', async ({ pimpage }) => {
    await pimpage.verifyRoute();
});

test('PIM page displays employee information', async ({ pimpage }) => {
    await pimpage.verifyMainContent();
});

test('PIM page exposes employee search control', async ({ pimpage }) => {
    await pimpage.verifyPrimaryControl();
});

test('Add an employee', async ({ page, pimpage }, testInfo) => {
    const employeeData = await new TestData().getTestCaseData(testInfo.title);
    await pimpage.goToAddEmployee();
    await pimpage.addEmployee(employeeData);
    await pimpage.saveEmployee();
    await expect(page.getByText('Successfully Saved')).toBeVisible();
    await pimpage.verifyEmployee(employeeData);
    await pimpage.deleteEmployee(employeeData['Employee ID']);
});