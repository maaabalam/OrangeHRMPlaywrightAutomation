import { Locator, Page } from '@playwright/test';
import { ModulePage } from './ModulePage';

export class RecruitmentPage extends ModulePage {
    readonly CANDIDATES_HEADING: Locator;
    readonly ADD_BUTTON: Locator;

    constructor(page: Page) {
        const candidatesHeading = page.getByRole('heading', { name: 'Candidates' });
        const addButton = page.getByRole('button', { name: 'Add' });
        super(page, /\/recruitment\/viewCandidates$/, candidatesHeading, addButton);
        this.CANDIDATES_HEADING = candidatesHeading;
        this.ADD_BUTTON = addButton;
    }
}
