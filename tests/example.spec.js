const { test, expect } = require('@playwright/test');

test('DemoQA carga correctamente', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/DEMOQA/);
});
