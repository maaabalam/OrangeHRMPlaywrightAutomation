import { Locator, Page } from '@playwright/test';
import { ModulePage } from './ModulePage';

export class MaintenancePage extends ModulePage {
    readonly ADMINISTRATOR_ACCESS_HEADING: Locator;
    readonly CANCEL_BUTTON: Locator;

    constructor(page: Page) {
        const accessHeading = page.getByRole('heading', { name: 'Administrator Access' });
        const cancelButton = page.getByRole('button', { name: 'Cancel' });
        super(page, /\/maintenance\/purgeEmployee$/, accessHeading, cancelButton);
        this.ADMINISTRATOR_ACCESS_HEADING = accessHeading;
        this.CANCEL_BUTTON = cancelButton;
    }
}
