import { Locator, Page } from '@playwright/test';
import { ModulePage } from './ModulePage';

export class PerformancePage extends ModulePage {
    readonly EMPLOYEE_REVIEWS_HEADING: Locator;
    readonly SEARCH_BUTTON: Locator;

    constructor(page: Page) {
        const employeeReviewsHeading = page.getByText('Employee Reviews', { exact: true });
        const searchButton = page.getByRole('button', { name: 'Search' });
        super(page, /\/performance\/searchEvaluatePerformanceReview$/, employeeReviewsHeading, searchButton);
        this.EMPLOYEE_REVIEWS_HEADING = employeeReviewsHeading;
        this.SEARCH_BUTTON = searchButton;
    }
}
