import { expect, test } from '@playwright/test';

test('shows the privacy statement in both languages', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1, name: 'SchenkiBär' })).toBeVisible();
	await expect(page.locator('section[lang="de"]')).toContainText('keinerlei Daten');
	await expect(page.locator('section[lang="en"]')).toContainText('does not collect any data');
});

test('shows the app icon', async ({ page }) => {
	await page.goto('/');
	const loaded = await page.locator('header img').evaluate((img: HTMLImageElement) => img.decode().then(() => img.naturalWidth > 0));
	expect(loaded).toBe(true);
});

test('stays dark when the system prefers light', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto('/');
	await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(21, 16, 13)');
});

test('shows the contact address without a mailto link', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByText('5h4ex8oa7')).toBeVisible();
	await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
});
