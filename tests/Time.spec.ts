import { test } from '../fixtures/ClassInitialiseFixture';

test('Time page loads at the expected route', async ({ timepage }) => {
    await timepage.verifyRoute();
});

test('Time page displays timesheet content', async ({ timepage }) => {
    await timepage.verifyMainContent();
});

test('Time page exposes the View control', async ({ timepage }) => {
    await timepage.verifyPrimaryControl();
});
