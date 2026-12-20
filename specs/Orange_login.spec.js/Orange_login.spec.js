const { test, expect } = require('@playwright/test');

test.describe('OrangeHRM login', () => {
  test('logs in with valid credentials and lands on dashboard', async ({
    page,
  }) => {
    await page.goto(
      'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
    );

    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index$/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });
});
