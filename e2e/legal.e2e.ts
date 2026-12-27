import { expect, test } from '@playwright/test';

test('the home screen leads to the privacy and legal page, and that page back to the game', async ({ page }) => {
  await page.goto('.');
  await page.getByRole('link', { name: 'Privacidad y aviso legal' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Privacidad y aviso legal' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Política de privacidad' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Aviso legal', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Ir al juego' }).click();
  await expect(page.getByRole('button', { name: /^Jugar/ })).toBeVisible();
});
