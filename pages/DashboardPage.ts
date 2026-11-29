import { Locator, Page } from '@playwright/test';
import { ModulePage } from './ModulePage';

export class DashboardPage extends ModulePage {
    readonly TIME_AT_WORK_PANEL: Locator;
    readonly MY_ACTIONS_PANEL: Locator;

    constructor(page: Page) {
        const timeAtWork = page.getByText('Time at Work', { exact: true });
        const myActions = page.getByText('My Actions', { exact: true });
        super(page, /\/dashboard\/index$/, timeAtWork, myActions);
        this.TIME_AT_WORK_PANEL = timeAtWork;
        this.MY_ACTIONS_PANEL = myActions;
    }
}
