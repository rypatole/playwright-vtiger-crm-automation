import { Page, expect } from '@playwright/test';

export class LeadPage {

    constructor(private page: Page) {}

    // Navigate to New Lead
    async clickNewLead() {await this.page.getByText('New Lead').click();
    }

    // Create Lead
    async createLead(data: any) {

        await this.page
            .locator('//select[@name="salutationtype"]')
            .selectOption('Mr.');

        await this.page
            .locator('//input[@name="lastname"]')
            .fill(data.lastName);

        await this.page
            .locator('//input[@name="company"]')
            .fill(data.company);

        await this.page
            .locator('//input[@name="phone"]')
            .fill(data.phone);

        await this.page
            .locator('//input[@name="mobile"]')
            .fill(data.mobile);

        await this.page
            .locator('//input[@name="designation"]')
            .fill(data.designation);

        await this.page
            .locator('//input[@name="fax"]')
            .fill(data.fax);

        await this.page
            .locator('//input[@name="email"]')
            .fill(data.email);

        await this.page
            .locator('//select[@name="leadsource"]')
            .selectOption({ label: data.leadSource });

        await this.page
            .locator('//select[@name="industry"]')
            .selectOption({ index: 2 });

        await this.page
            .locator('//input[@name="website"]')
            .fill(data.website);

        await this.page
            .locator('//select[@name="leadstatus"]')
            .selectOption(data.leadStatus);

        await this.page
            .locator('//select[@name="rating"]')
            .selectOption(data.rating);

        await this.page
            .locator('//input[@value="T"]')
            .click();

        await this.page
            .locator('//input[@name="button"]')
            .nth(2)
            .click();
    }

    // Validate created lead
    async validateLead(data: any) {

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

    // Search lead
    async searchLead(lastName: string) {

        await this.page
            .locator('//a[text()="Leads"]')
            .nth(0)
            .click();

        await this.page
            .locator('//input[@name="lastname"]')
            .nth(1)
            .fill(lastName);

        await this.page
            .locator('//input[@value="Search"]')
            .nth(1)
            .click();
    }

    // Validate search result
    async validateSearchResult(company: string) {

        await expect(
            this.page.locator(`//td[text()="${company}"]`).last()
        ).toBeVisible();
    }

    // Edit lead
    async editLead(updatedCompany: string) {

        await this.page
            .locator('//a[text()="edit"]')
            .first()
            .click();

        await this.page
            .locator('//input[@name="company"]')
            .fill(updatedCompany);

        await this.page
            .locator('//input[@name="button"]')
            .nth(2)
            .click();
    }

    // Validate updated lead
    async validateUpdatedLead(updatedCompany: string) {

        await expect(
            this.page.locator(`//td[text()="${updatedCompany}"]`).first()
        ).toBeVisible();
    }

    // Delete lead
    async deleteLead(lastName: string, company: string) {

        await this.searchLead(lastName);

        await expect(
            this.page.locator(`//td[text()="${company}"]`).last()
        ).toBeVisible();

        await this.page
            .locator('//input[@type="checkbox"]')
            .nth(2)
            .click();

        await this.page
            .locator('//input[@value="Delete"]')
            .click();
    }

    // Validate deletion
    async validateDeletion(company: string) {

        await expect(
            this.page.locator(`//td[text()="${company}"]`).first()
        ).toBeHidden();
    }
}