import { test, expect } from '@playwright/test';

test('Vtiger CRM - Lead End to End Workflow', async ({ page }) => {

    // =====================================================
    // 1. LOGIN
    // =====================================================

    await page.goto('http://localhost:100/');

    await page.locator('//input[@name="user_name"]').fill('admin');

    await page.locator('//input[@name="user_password"]').fill('admin');

    await page.locator('//input[@name="Login"]').click();

    // Verify successful login
    await expect(page).toHaveURL(/action=index/);
    await expect(page.locator('body')).toContainText('Welcome admin');


    // =====================================================
    // 2. CREATE LEAD
    // =====================================================

    await page.getByText('New Lead').click();

    // Test data
    const lastName = 'Patil';
    const company = 'Moneykarma';
    const email = 'abc@xyz.com';

    // Lead details
    await page.locator('//select[@name="salutationtype"]').selectOption('Mr.');

    await page.locator('//input[@name="lastname"]').fill(lastName);

    await page.locator('//input[@name="company"]').fill(company);

    await page.locator('//input[@name="phone"]').fill('020-234567');

    await page.locator('//input[@name="mobile"]').fill('9803758501');

    await page.locator('//input[@name="designation"]').fill('Director');

    await page.locator('//input[@name="fax"]').fill('020-234568');

    await page.locator('//input[@name="email"]').fill(email);

    await page.locator('//select[@name="leadsource"]').selectOption({ label: 'Employee' });

    await page.locator('//select[@name="industry"]').selectOption({ index: 2 });

    await page.locator('//input[@name="website"]').fill('www.moneykarma.in');

    await page.locator('//select[@name="leadstatus"]').selectOption('Cold');

    await page.locator('//select[@name="rating"]').selectOption('Acquired');

    await page.locator('//input[@value="T"]').click();

    // Save
    await page.locator('//input[@name="button"]').nth(2).click();


    // =====================================================
    // 3. VALIDATE CREATED LEAD
    // =====================================================

    await expect(page.locator("//td[text()='Last Name:']/following::td[1]")).toHaveText(lastName);

    await expect(page.locator('//td[text()="Company:"]/following::td[1]')).toHaveText(company);


    // =====================================================
    // 4. SEARCH LEAD
    // =====================================================

    await page.locator('//a[text()="Leads"]').nth(0).click();

    await page.locator('//input[@name="lastname"]').nth(1).fill(lastName);

    await page.locator('//input[@value="Search"]').nth(1).click();


    // =====================================================
    // 5. VALIDATE SEARCH RESULT
    // =====================================================

    await expect(page.locator(`//td[text()="${company}"]`).last()).toBeVisible();


    // =====================================================
    // 6. EDIT LEAD
    // =====================================================

    await page.locator('//a[text()="edit"]').first().click();

    const updatedCompany = 'Moneykarmadotcom';

    await page.locator('//input[@name="company"]').fill(updatedCompany);

    await page.locator('//input[@name="button"]').nth(2).click();


    // =====================================================
    // 7. SEARCH UPDATED LEAD
    // =====================================================

    await page.locator('//input[@name="lastname"]').nth(1).fill(lastName);

    await page.locator('//input[@value="Search"]').nth(1).click();


    // =====================================================
    // 8. VALIDATE UPDATE
    // =====================================================

    await expect(page.locator(`//td[text()="${updatedCompany}"]`).first()).toBeVisible();


    // =====================================================
    // 9. DELETE LEAD
    // =====================================================

    await page.locator('//a[text()="Leads"]').nth(0).click();

    await page.locator('//input[@name="lastname"]').nth(1).fill(lastName);

    await page.locator('//input[@value="Search"]').nth(1).click();

    // Verify record exists before deleting
    await expect(page.locator(`//td[text()="${updatedCompany}"]`).last()).toBeVisible();

    // Select record
    await page.locator('//input[@type="checkbox"]').nth(2).click();

    // Delete
    await page.locator('//input[@value="Delete"]').click();


    // =====================================================
    // 10. VALIDATE DELETION
    // =====================================================

    await expect(page.locator(`//td[text()="${updatedCompany}"]`).first()).toBeHidden();

});