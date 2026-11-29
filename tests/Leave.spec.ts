import { test } from '../fixtures/ClassInitialiseFixture';

test('Leave page loads at the expected route', async ({ leavepage }) => {
    await leavepage.verifyRoute();
});

test('Leave page displays the leave list', async ({ leavepage }) => {
    await leavepage.verifyMainContent();
});

test('Leave page exposes search control', async ({ leavepage }) => {
    await leavepage.verifyPrimaryControl();
});
