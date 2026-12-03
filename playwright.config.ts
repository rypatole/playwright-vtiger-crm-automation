import { defineConfig } from '@playwright/test';
import { env } from 'node:process';

export default defineConfig({
    testDir: './tests',

    fullyParallel: false,

    forbidOnly: !!env.CI,

    retries: env.CI ? 2 : 0,

    workers: env.CI ? 1 : undefined,

    use: {
        baseURL: process.env.BASE_URL || 'http://localhost:100',
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure'
    },

    reporter: 'html'
});