import { expect, test } from '@playwright/test';

test('shows the privacy statement in both languages', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1, name: 'SchenkiBär' })).toBeVisible();
	await expect(page.locator('section[lang="de"]')).toContainText('keinerlei Daten');
	await expect(page.locator('section[lang="en"]')).toContainText('does not collect any data');
});
