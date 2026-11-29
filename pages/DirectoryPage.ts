import { Locator, Page } from '@playwright/test';
import { ModulePage } from './ModulePage';

export class DirectoryPage extends ModulePage {
    readonly DIRECTORY_HEADING: Locator;
    readonly SEARCH_BUTTON: Locator;

    constructor(page: Page) {
        const directoryHeading = page.getByRole('heading', {
            name: 'Directory',
            exact: true,
            level: 5,
        });
        const searchButton = page.getByRole('button', { name: 'Search' });
        super(page, /\/directory\/viewDirectory$/, directoryHeading, searchButton);
        this.DIRECTORY_HEADING = directoryHeading;
        this.SEARCH_BUTTON = searchButton;
    }
}
