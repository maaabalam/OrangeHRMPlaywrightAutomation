import { test } from '../fixtures/ClassInitialiseFixture';

test('Directory loads at the expected route', async ({ directorypage }) => {
    await directorypage.verifyRoute();
});

test('Directory displays its employee directory', async ({ directorypage }) => {
    await directorypage.verifyMainContent();
});

test('Directory exposes search control', async ({ directorypage }) => {
    await directorypage.verifyPrimaryControl();
});
