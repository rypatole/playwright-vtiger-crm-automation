import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { loginData } from '../test-data/loginData';

test('Vtiger Login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    // Navigate to Vtiger CRM
    await loginPage.navigate();

    // Verify application title
    await expect(page).toHaveTitle(
        'vtiger CRM - Commercial Open Source CRM'
    );

    // Login
    await loginPage.login(
        loginData.validUser.username,
        loginData.validUser.password
        
    );

    //Verify Successful Login
    await expect(page.getByText('Welcome admin')).toBeVisible();
});