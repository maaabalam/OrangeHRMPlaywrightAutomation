import { test } from '../fixtures/ClassInitialiseFixture';

test('My Info page loads at the expected route', async ({ myinfopage }) => {
    await myinfopage.verifyRoute();
});

test('My Info page displays personal details', async ({ myinfopage }) => {
    await myinfopage.verifyMainContent();
});

test('My Info page exposes the Save control', async ({ myinfopage }) => {
    await myinfopage.verifyPrimaryControl();
});
