import { Page, Locator, expect } from '@playwright/test';
import { LeadData } from '../test-data/leadData';

export class LeadPage {

    // Locators
    readonly companyInput: Locator;
    readonly lastNameSearchInput: Locator;
    readonly leadsLink: Locator;
    readonly searchButton: Locator;

    readonly salutationDropdown: Locator;
    readonly lastNameInput: Locator;
    readonly phoneInput: Locator;
    readonly mobileInput: Locator;
    readonly designationInput: Locator;
    readonly faxInput: Locator;
    readonly emailInput: Locator;
    readonly leadSourceDropdown: Locator;
    readonly industryDropdown: Locator;
    readonly websiteInput: Locator;
    readonly leadStatusDropdown: Locator;
    readonly ratingDropdown: Locator;
    readonly leadTypeRadio: Locator;
    readonly saveButton: Locator;

    readonly editLink: Locator;
    readonly deleteCheckbox: Locator;
    readonly deleteButton: Locator;

    constructor(private page: Page) {

        // Create Lead
        this.salutationDropdown =
            page.locator('//select[@name="salutationtype"]');

        this.lastNameInput =
            page.locator('//input[@name="lastname"]');

        this.companyInput =
            page.locator('//input[@name="company"]');

        this.phoneInput =
            page.locator('//input[@name="phone"]');

        this.mobileInput =
            page.locator('//input[@name="mobile"]');

        this.designationInput =
            page.locator('//input[@name="designation"]');

        this.faxInput =
            page.locator('//input[@name="fax"]');

        this.emailInput =
            page.locator('//input[@name="email"]');

        this.leadSourceDropdown =
            page.locator('//select[@name="leadsource"]');

        this.industryDropdown =
            page.locator('//select[@name="industry"]');

        this.websiteInput =
            page.locator('//input[@name="website"]');

        this.leadStatusDropdown =
            page.locator('//select[@name="leadstatus"]');

        this.ratingDropdown =
            page.locator('//select[@name="rating"]');

        this.leadTypeRadio =
            page.locator('//input[@value="T"]');

        this.saveButton =
            page.locator(
                '//input[@name="button" and normalize-space(@value)="Save"]'
            ).last();

        // Search Lead
        this.leadsLink =
            page.locator('//a[text()="Leads"]').nth(0);

        this.lastNameSearchInput =
            page.locator('//input[@name="lastname"]').nth(1);

        this.searchButton =
            page.locator(
                '//input[@type="submit" and @value="Search"]'
            );

        // Edit Lead
        this.editLink =
            page.getByText('edit', { exact: true }).first();

        // Delete Lead
        this.deleteCheckbox =
            page.locator('//input[@type="checkbox"]').nth(2);

        this.deleteButton =
            page.locator('//input[@value="Delete"]');
    }

    // Navigate to New Lead
    async clickNewLead() {

        await this.page
            .getByText('New Lead')
            .click();
    }

    // Create Lead
    async createLead(data: LeadData) {

        await this.salutationDropdown.selectOption('Mr.');

        await this.lastNameInput.fill(data.lastName);

        await this.companyInput.fill(data.company);

        await this.phoneInput.fill(data.phone);

        await this.mobileInput.fill(data.mobile);

        await this.designationInput.fill(data.designation);

        await this.faxInput.fill(data.fax);

        await this.emailInput.fill(data.email);

        await this.leadSourceDropdown
            .selectOption({ label: data.leadSource });

        await this.industryDropdown
            .selectOption({ label: data.industry });

        await this.websiteInput.fill(data.website);

        await this.leadStatusDropdown
            .selectOption(data.leadStatus);

        await this.ratingDropdown
            .selectOption(data.rating);

        await this.leadTypeRadio.click();

        await this.saveButton.click();
    }

    async createLeadExpectingValidation(data: LeadData, expectedMessage: string) {

    this.page.once('dialog', async dialog => {
        await expect(dialog.message()).toBe(expectedMessage);
        await dialog.accept();
    });

    await this.createLead(data);
}

    // Validate created lead
    async validateLead(data: LeadData) {

        await expect(
            this.page.locator(
                "//td[text()='Last Name:']/following::td[1]"
            )
        ).toHaveText(data.lastName);

        await expect(
            this.page.locator(
                '//td[text()="Company:"]/following::td[1]'
            )
        ).toHaveText(data.company);
    }

    // Search Lead
    async searchLead(lastName: string) {

        await this.leadsLink.click();

        await this.lastNameSearchInput.fill(lastName);

        await this.searchButton.click();
    }

    // Validate Search Result
    async validateSearchResult(company: string) {

        await expect(
            this.page.locator(`//td[text()="${company}"]`).last()
        ).toBeVisible();
    }

    async validateNoSearchResults(lastName: string) {
    await expect(
        this.page.locator('td').filter({ hasText: lastName })
    ).toHaveCount(0);
}

    // Edit Lead
    async editLead(updatedCompany: string) {

        await this.editLink.click();

        await this.companyInput.fill(updatedCompany);

        await this.saveButton.click();
    }

    // Validate Updated Lead
    async validateUpdatedLead(updatedCompany: string) {
    await expect(
        this.page.locator(`//td[text()="${updatedCompany}"]`).first()
    ).toBeVisible();
}

    // Delete Lead
    async deleteLead(lastName: string, company: string) {

        await this.searchLead(lastName);

        await expect(
            this.page.locator(`//td[text()="${company}"]`).last()
        ).toBeVisible();

        await this.deleteCheckbox.click();

        await this.deleteButton.click();
    }

    // Delete Lead If Exists
async deleteLeadIfExists(lastName: string, company: string) {

    await this.searchLead(lastName);

    const lead = this.page.locator(
        `//td[text()="${company}"]`
    ).last();

    if (await lead.isVisible()) {
        await this.deleteCheckbox.click();
        await this.deleteButton.click();
    }
}

    // Validate Deletion
    async validateDeletion(company: string) {

        await expect(
            this.page.locator(`//td[text()="${company}"]`).first()
        ).toBeHidden();
    }
}