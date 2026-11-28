import { test, expect } from '@playwright/test';

test('app loads and shows preview placeholder', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Vista Previa')).toBeVisible();
  await expect(page.getByText('Ingresa tu')).toBeVisible();
});

test('theme toggle switches data-theme', async ({ page }) => {
  await page.goto('/');
  const html = page.locator('html');
  const before = await html.getAttribute('data-theme');
  await page.getByRole('button', { name: /tema/i }).click();
  const after = await html.getAttribute('data-theme');
  expect(after).not.toBe(before);
});
