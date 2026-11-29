import { Locator, Page } from '@playwright/test';
import { ModulePage } from './ModulePage';

export class AdminPage extends ModulePage {
    readonly SYSTEM_USERS_HEADING: Locator;
    readonly SEARCH_BUTTON: Locator;
    readonly ADD_BUTTON: Locator;

    constructor(page: Page) {
        const systemUsersHeading = page.getByRole('heading', { name: 'System Users' });
        const searchButton = page.getByRole('button', { name: 'Search' });
        super(page, /\/admin\/viewSystemUsers$/, systemUsersHeading, searchButton);
        this.SYSTEM_USERS_HEADING = systemUsersHeading;
        this.SEARCH_BUTTON = searchButton;
        this.ADD_BUTTON = page.getByRole('button', { name: 'Add' });
    }
}
