import { Locator, Page } from '@playwright/test';
import { ModulePage } from './ModulePage';

export class MyInfoPage extends ModulePage {
    readonly PERSONAL_DETAILS_HEADING: Locator;
    readonly SAVE_BUTTON: Locator;

    constructor(page: Page) {
        const personalDetailsHeading = page.getByRole('heading', { name: 'Personal Details' });
        const saveButton = page.getByRole('button', { name: 'Save' });
        super(page, /\/pim\/viewPersonalDetails\/empNumber\/\d+$/, personalDetailsHeading, saveButton);
        this.PERSONAL_DETAILS_HEADING = personalDetailsHeading;
        this.SAVE_BUTTON = saveButton;
    }
}
