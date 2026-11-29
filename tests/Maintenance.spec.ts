import { test } from '../fixtures/ClassInitialiseFixture';

test('Maintenance page loads its administrator validation route', async ({ maintenancepage }) => {
    await maintenancepage.verifyRoute();
});

test('Maintenance page displays administrator access prompt', async ({ maintenancepage }) => {
    await maintenancepage.verifyMainContent();
});

test('Maintenance page exposes a safe Cancel control', async ({ maintenancepage }) => {
    await maintenancepage.verifyPrimaryControl();
});
