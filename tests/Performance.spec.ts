import { test } from '../fixtures/ClassInitialiseFixture';

test('Performance page loads at the expected route', async ({ performancepage }) => {
    await performancepage.verifyRoute();
});

test('Performance page displays employee reviews', async ({ performancepage }) => {
    await performancepage.verifyMainContent();
});

test('Performance page exposes search control', async ({ performancepage }) => {
    await performancepage.verifyPrimaryControl();
});
