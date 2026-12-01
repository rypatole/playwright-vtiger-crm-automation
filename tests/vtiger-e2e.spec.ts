import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { LeadPage } from '../pages/leadPage';
import { loginData } from '../test-data/loginData';
import { leadData } from '../test-data/leadData';

test('Vtiger CRM - Lead End to End Workflow', async ({ page }) => {

    // =====================================================
    // 1. LOGIN
    // =====================================================

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
          loginData.username,
          loginData.password
);

    await expect(page).toHaveURL(/action=index/);
    await expect(page.locator('body')).toContainText('Welcome admin');


    // =====================================================
    // 2. CREATE LEAD
    // =====================================================

    const leadPage = new LeadPage(page);

    await leadPage.clickNewLead();

    await leadPage.createLead(leadData);


    // =====================================================
    // 3. VALIDATE CREATED LEAD
    // =====================================================

    await leadPage.validateLead(leadData);


    // =====================================================
    // 4. SEARCH LEAD
    // =====================================================

    await leadPage.searchLead(leadData.lastName);


    // =====================================================
    // 5. VALIDATE SEARCH RESULT
    // =====================================================

    await leadPage.validateSearchResult(leadData.company);


    // =====================================================
    // 6. EDIT LEAD
    // =====================================================

    await leadPage.editLead(leadData.updatedCompany);


    // =====================================================
    // 7. SEARCH UPDATED LEAD
    // =====================================================

    await leadPage.searchLead(leadData.lastName);


    // =====================================================
    // 8. VALIDATE UPDATE
    // =====================================================

    await leadPage.validateUpdatedLead(
        leadData.updatedCompany
    );


    // =====================================================
    // 9. DELETE LEAD
    // =====================================================

    await leadPage.deleteLead(
        leadData.lastName,
        leadData.updatedCompany
    );


    // =====================================================
    // 10. VALIDATE DELETION
    // =====================================================

    await leadPage.validateDeletion(
        leadData.updatedCompany
    );
});