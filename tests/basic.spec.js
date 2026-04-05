import { test, expect } from '@playwright/test';

test ('open example page ', async ({page}) => {


    await page.goto('https://example.com');

    await expect(page) .toHaveTitle(/Example/);
});


