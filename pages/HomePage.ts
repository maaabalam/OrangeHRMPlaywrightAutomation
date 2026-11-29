import { Locator, Page } from "@playwright/test";

export class HomePage{
    readonly page: Page
    readonly ADMIN_PAGE: Locator;
    readonly PIM_PAGE: Locator;
    readonly LEAVE_PAGE: Locator;
    readonly TIME_PAGE: Locator;
    readonly RECRUITMENT_PAGE: Locator;
    readonly MYINFO_PAGE: Locator;
    readonly PERFORMANCE_PAGE: Locator;
    readonly DASHBOARD_PAGE: Locator;
    readonly DIRECTORY_PAGE: Locator;
    readonly MAINTENANCE_PAGE: Locator;

    constructor(page: Page){
        this.page = page;
        this.ADMIN_PAGE = page.getByRole('link', { name: 'Admin' });
        this.PIM_PAGE = page.getByRole('link', { name: 'PIM' });
        this.LEAVE_PAGE = page.getByRole('link', { name: 'Leave' });
        this.TIME_PAGE = page.getByRole('link', { name: 'Time' });
        this.RECRUITMENT_PAGE = page.getByRole('link', { name: 'Recruitment' });
        this.MYINFO_PAGE = page.getByRole('link', { name: 'My Info' });
        this.PERFORMANCE_PAGE = page.getByRole('link', { name: 'Performance' });
        this.DASHBOARD_PAGE = page.getByRole('link', { name: 'Dashboard' })
        this.DIRECTORY_PAGE = page.getByRole('link', { name: 'Directory' });
        this.MAINTENANCE_PAGE = page.getByRole('link', { name: 'Maintenance' });
    }

    async navigateToUrl(){
        await this.page.goto('', {
            waitUntil: 'domcontentloaded',
        });
    }

    async goToPIMPage(){
        await this.PIM_PAGE.click();
    }

    async goToAdminPage(){
        await this.ADMIN_PAGE.click();
    }

    async goToLeavePage(){
        await this.LEAVE_PAGE.click();
    }

    async goToTimePage(){
        await this.TIME_PAGE.click();
    }

    async goToRecruitmentPage(){
        await this.RECRUITMENT_PAGE.click();
    }

    async goToMyInfoPage(){
        await this.MYINFO_PAGE.click();
    }

    async goToPerformancePage(){
        await this.PERFORMANCE_PAGE.click();
    }

    async goToDashboardPage(){
        await this.DASHBOARD_PAGE.click();
    }

    async goToDirectoryPage(){
        await this.DIRECTORY_PAGE.click();
    }

    async goToMaintenancePage(){
        await this.MAINTENANCE_PAGE.click();
    }
}