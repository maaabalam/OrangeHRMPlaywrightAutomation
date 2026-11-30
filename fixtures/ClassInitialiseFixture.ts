import { expect, test as baseTest } from '@playwright/test';
import type { Page } from '@playwright/test';
import { AdminPage } from '../pages/AdminPage';
import { DashboardPage } from '../pages/DashboardPage';
import { DirectoryPage } from '../pages/DirectoryPage';
import { HomePage } from '../pages/HomePage';
import { LeavePage } from '../pages/LeavePage';
import { MaintenancePage } from '../pages/MaintenancePage';
import { MyInfoPage } from '../pages/MyInfoPage';
import { PerformancePage } from '../pages/PerformancePage';
import { PIMPage } from '../pages/PIMPage';
import { RecruitmentPage } from '../pages/RecruitmentPage';
import { TimePage } from '../pages/TimePage';
import {webutilities} from '../Utility/BasicUtility';
import type { ModulePage } from '../pages/ModulePage';

type PageFixtures = {
    webutilities: webutilities;
    adminpage: AdminPage;
    dashboardpage: DashboardPage;
    directorypage: DirectoryPage;
    homepage: HomePage;
    leavepage: LeavePage;
    maintenancepage: MaintenancePage;
    myinfopage: MyInfoPage;
    performancepage: PerformancePage;
    pimpage: PIMPage;
    recruitmentpage: RecruitmentPage;
    timepage: TimePage;
};

async function openPageObject<T extends ModulePage>(
    page: Page,
    navigate: (homePage: HomePage) => Promise<void>,
    createPageObject: (page: Page) => T,
): Promise<T> {
    const homePage = new HomePage(page);
    await page.goto('', {
        waitUntil: 'domcontentloaded',
    });
    await navigate(homePage);
    return createPageObject(page);
}

export const test = baseTest.extend<PageFixtures>({
    webutilities : ({}, use) => {
        use(new webutilities());
    },
    adminpage: async ({ page }, use) => {
        await use(await openPageObject(page, home => home.goToAdminPage(), page => new AdminPage(page)));
    },
    dashboardpage: async ({ page }, use) => {
        await use(await openPageObject(page, home => home.goToDashboardPage(), page => new DashboardPage(page)));
    },
    directorypage: async ({ page }, use) => {
        await use(await openPageObject(page, home => home.goToDirectoryPage(), page => new DirectoryPage(page)));
    },
    homepage: async ({ page }, use) => {
        await use(new HomePage(page));
    },
    leavepage: async ({ page }, use) => {
        await use(await openPageObject(page, home => home.goToLeavePage(), page => new LeavePage(page)));
    },
    maintenancepage: async ({ page }, use) => {
        await use(await openPageObject(page, home => home.goToMaintenancePage(), page => new MaintenancePage(page)));
    },
    myinfopage: async ({ page }, use) => {
        await use(await openPageObject(page, home => home.goToMyInfoPage(), page => new MyInfoPage(page)));
    },
    performancepage: async ({ page }, use) => {
        await use(await openPageObject(page, home => home.goToPerformancePage(), page => new PerformancePage(page)));
    },
    pimpage: async ({ page }, use) => {
        await use(await openPageObject(page, home => home.goToPIMPage(), page => new PIMPage(page)));
    },
    recruitmentpage: async ({ page }, use) => {
        await use(await openPageObject(page, home => home.goToRecruitmentPage(), page => new RecruitmentPage(page)));
    },
    timepage: async ({ page }, use) => {
        await use(await openPageObject(page, home => home.goToTimePage(), page => new TimePage(page)));
    },
});

export { expect };
