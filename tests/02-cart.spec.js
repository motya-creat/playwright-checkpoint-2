import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage.js';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('Задание 1', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.addProduct('Red Lipstick');
  await page.getByRole('link', { name: 'Cart', exact: true }).click();

  await expect(page.getByRole('link', { name: 'Red Lipstick' })).toBeVisible();
  // END
});

test('Задание 2', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.open();

  await expect(page).toHaveURL(/\/cart$/);
  await expect(page.getByRole('link', { name: 'Continue shopping' })).toBeVisible();
  // END
});

test('Задание 3', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await page.locator('.card', { hasText: 'Red Lipstick' })
    .getByRole('button', { name: 'Add to cart' })
    .click();
  await page.locator('.card', { hasText: 'Apple' })
    .getByRole('button', { name: 'Add to cart' })
    .click();

  await page.getByRole('link', { name: 'Cart', exact: true }).click();

  await expect(page.getByRole('link', { name: 'Red Lipstick' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Apple' })).toBeVisible();

  await model.removeProduct('Red Lipstick');

  await expect(page.getByRole('link', { name: 'Red Lipstick' })).toBeHidden();
  await expect(page.getByRole('link', { name: 'Apple' })).toBeVisible();
  // END
});

test('Задание 4', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await page.locator('.card', { hasText: 'Red Lipstick' })
    .getByRole('button', { name: 'Add to cart' })
    .click();
  await page.locator('.card', { hasText: 'Apple' })
    .getByRole('button', { name: 'Add to cart' })
    .click();

  await page.getByRole('link', { name: 'Cart', exact: true }).click();

  await expect(page.getByRole('link', { name: 'Red Lipstick' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Apple' })).toBeVisible();

  await model.clear();

  await expect(page.getByRole('link', { name: 'Red Lipstick' })).toBeHidden();
  await expect(page.getByRole('link', { name: 'Apple' })).toBeHidden();
  // END
});