import { Page, Locator } from '@playwright/test';

export class LoginPage {

    readonly loginError: Locator;

    constructor(private page: Page) {

        this.loginError = page.getByText(
            'You must specify a valid username and password.'
        );
    }

    async navigate() {

        await this.page.goto('/');
    }

    async login(username: string, password: string) {

        await this.page
            .locator("//input[@name='user_name']")
            .fill(username);

        await this.page
            .locator("//input[@name='user_password']")
            .fill(password);

        await this.page
            .locator('//input[@name="Login"]')
            .click();
    }
}