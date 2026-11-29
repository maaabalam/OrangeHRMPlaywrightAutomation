import { test } from '../fixtures/ClassInitialiseFixture';

test('Recruitment page loads at the expected route', async ({ recruitmentpage }) => {
    await recruitmentpage.verifyRoute();
});

test('Recruitment page displays candidates', async ({ recruitmentpage }) => {
    await recruitmentpage.verifyMainContent();
});

test('Recruitment page exposes the Add control', async ({ recruitmentpage }) => {
    await recruitmentpage.verifyPrimaryControl();
});
