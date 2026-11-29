import { Locator, Page } from '@playwright/test';
import { ModulePage } from './ModulePage';

export class LeavePage extends ModulePage {
    readonly LEAVE_LIST_HEADING: Locator;
    readonly SEARCH_BUTTON: Locator;
    readonly APPLY_BUTTON: Locator;

    constructor(page: Page) {
        const leaveListHeading = page.getByRole('heading', { name: 'Leave List' });
        const searchButton = page.getByRole('button', { name: 'Search' });
        super(page, /\/leave\/viewLeaveList$/, leaveListHeading, searchButton);
        this.LEAVE_LIST_HEADING = leaveListHeading;
        this.SEARCH_BUTTON = searchButton;
        this.APPLY_BUTTON = page.getByRole('button', { name: 'Apply' });
    }
}
