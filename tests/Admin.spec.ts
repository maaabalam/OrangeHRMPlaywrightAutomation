import { test } from '../fixtures/ClassInitialiseFixture';

test('Admin page loads at the expected route', async ({ adminpage }) => {
    await adminpage.verifyRoute();
});

test('Admin page displays system users', async ({ adminpage }) => {
    await adminpage.verifyMainContent();
});

test('Admin page exposes search control', async ({ adminpage }) => {
    await adminpage.verifyPrimaryControl();
});
