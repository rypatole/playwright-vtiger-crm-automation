import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';

test('User should be able to login successfully', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login('admin', 'admin');

    await expect(page).toHaveURL(/index\.php/);

    await expect(page.getByText('Welcome admin')).toBeVisible();
});


test('User should not be able to login with invalid password', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login('admin', 'wrongpassword');

    await expect(loginPage.loginError).toBeVisible();
});

test('User should not be able to login with invalid username', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login('wronguser', 'admin');

    await expect(loginPage.loginError).toBeVisible();
});

test('User should not be able to login with invalid username and password', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login('wronguser', 'wrongpassword');

    await expect(loginPage.loginError).toBeVisible();
});