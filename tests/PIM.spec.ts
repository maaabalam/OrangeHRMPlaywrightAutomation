import { expect, test } from '../fixtures/ClassInitialiseFixture';

test('PIM page loads at the expected route', async ({ pimpage }) => {
    await pimpage.verifyRoute();
});

test('PIM page displays employee information', async ({ pimpage }) => {
    await pimpage.verifyMainContent();
});

test('PIM page exposes employee search control', async ({ pimpage }) => {
    await pimpage.verifyPrimaryControl();
});

test('Add an employee', async ({ page, pimpage }) => {
    await pimpage.goToAddEmployee();
    await pimpage.addEmployees();
    await pimpage.saveEmployee();
    await expect(page.getByText('Successfully Saved')).toBeVisible();
    await pimpage.verifyAddedEmployeeDetails();
    await pimpage.deleteAddedEmployee();
});