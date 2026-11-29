import { Locator, Page } from '@playwright/test';
import { ModulePage } from './ModulePage';

export class TimePage extends ModulePage {
    readonly TIMESHEETS_HEADING: Locator;
    readonly VIEW_BUTTON: Locator;

    constructor(page: Page) {
        const timesheetsHeading = page.getByRole('heading', {
            name: 'Timesheets Pending Action',
            exact: true,
        });
        const viewButton = page.getByRole('button', { name: 'View' });
        super(page, /\/time\/viewEmployeeTimesheet$/, timesheetsHeading, viewButton);
        this.TIMESHEETS_HEADING = timesheetsHeading;
        this.VIEW_BUTTON = viewButton;
    }
}
