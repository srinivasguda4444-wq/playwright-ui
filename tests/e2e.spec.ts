import { test, expect } from '@playwright/test';

// Reusable login function
async function login(page) {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible({ timeout: 30000 });
}


test('Login to OrangeHRM Demo', async ({ page }) => {
    await login(page);
});

test('Check dashboard widgets', async ({ page }) => {
    await login(page); // Call login before checking widgets
    // Wait for the dashboard to load
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible({ timeout: 30000 });
    const widgets = page.locator('#app > div.oxd-layout.orangehrm-upgrade-layout > div.oxd-layout-container > div.oxd-layout-context > div > div');
    const count = await widgets.count();
    console.log(`Found ${count} widgets on the dashboard.`);

    for (let i = 0; i < count; i++) {
        const widgetText = await widgets.nth(i).innerText();
        console.log(`Widget ${i + 1}: ${widgetText}`);
        expect(widgetText).not.toBe('');
    }

    expect(count).toBeGreaterThanOrEqual(0);
});