import { test } from '../fixtures/ClassInitialiseFixture';

test('Dashboard loads at the expected route', async ({ dashboardpage }) => {
    await dashboardpage.verifyRoute();
});

test('Dashboard displays the Time at Work panel', async ({ dashboardpage }) => {
    await dashboardpage.verifyMainContent();
});

test('Dashboard displays the My Actions panel', async ({ dashboardpage }) => {
    await dashboardpage.verifyPrimaryControl();
});
