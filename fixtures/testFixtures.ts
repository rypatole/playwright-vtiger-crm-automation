import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { LeadPage } from '../pages/leadPage';
import { createLeadData } from '../test-data/leadDataFactory';

type TestFixtures = {
    loginPage: LoginPage;
    leadPage: LeadPage;
    leadData: ReturnType<typeof createLeadData>;
};

export const test = base.extend<TestFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },

    leadPage: async ({ page }, use) => {
        const leadPage = new LeadPage(page);
        await use(leadPage);
    },

    leadData: async ({}, use) => {
        const leadData = createLeadData();
        await use(leadData);
    },
});

export { expect } from '@playwright/test';