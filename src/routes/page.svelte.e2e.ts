import { expect, test } from '@playwright/test';

test('shows the privacy statement in both languages', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1, name: 'SchenkiBär' })).toBeVisible();
	await expect(page.locator('section[lang="de"]')).toContainText('keinerlei Daten');
	await expect(page.locator('section[lang="en"]')).toContainText('does not collect any data');
});

test('remembers switching from dark to light', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'dark' });
	await page.goto('/');
	const html = page.locator('html');
	await expect(html).toHaveAttribute('data-theme', 'dark');

	await page.getByRole('button', { name: 'Light Mode' }).click();
	await expect(html).toHaveAttribute('data-theme', 'light');
	await page.reload();
	await expect(page.getByRole('button', { name: 'Dark Mode' })).toBeVisible();
});

test('follows a system preference for light', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});
