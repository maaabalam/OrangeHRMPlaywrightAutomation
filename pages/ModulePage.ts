import { expect, Locator, Page } from '@playwright/test';

export abstract class ModulePage {
    protected constructor(
        readonly page: Page,
        private readonly route: RegExp,
        private readonly mainContent: Locator,
        private readonly primaryControl: Locator,
    ) {}

    async verifyRoute() {
        await expect(this.page).toHaveURL(this.route);
    }

    async verifyMainContent() {
        await expect(this.mainContent).toBeVisible();
    }

    async verifyPrimaryControl() {
        await expect(this.primaryControl.first()).toBeVisible();
    }
}
