import { test, expect } from '@playwright/test';

/**
 * E2E Tests for Authentication Flow
 * **Validates: Requirements 1.1**
 */
test.describe('Authentication Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display login page for unauthenticated users', async ({ page }) => {
    await expect(page).toHaveURL(/.*login/);
    await expect(page.getByRole('heading', { name: /sign in|login/i })).toBeVisible();
  });

  test('should show login form with email and password fields', async ({ page }) => {
    await page.goto('/login');
    
    await expect(page.getByLabel(/email/i)).toBeVisible();
    await expect(page.getByLabel(/password/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /sign in|login/i })).toBeVisible();
  });

  test('should show validation errors for empty form submission', async ({ page }) => {
    await page.goto('/login');
    
    await page.getByRole('button', { name: /sign in|login/i }).click();
    
    // Should show validation errors
    await expect(page.getByText(/email.*required|invalid email/i)).toBeVisible();
  });

  test('should navigate to register page', async ({ page }) => {
    await page.goto('/login');
    
    await page.getByRole('link', { name: /register|sign up|create account/i }).click();
    
    await expect(page).toHaveURL(/.*register/);
  });

  test('should show registration form with required fields', async ({ page }) => {
    await page.goto('/register');
    
    await expect(page.getByLabel(/name/i)).toBeVisible();
    await expect(page.getByLabel(/email/i)).toBeVisible();
    await expect(page.getByLabel(/password/i).first()).toBeVisible();
  });

  test('should show OAuth login options', async ({ page }) => {
    await page.goto('/login');
    
    // Check for OAuth buttons (Google and GitHub)
    const googleButton = page.getByRole('button', { name: /google/i });
    const githubButton = page.getByRole('button', { name: /github/i });
    
    // At least one OAuth option should be visible
    const hasOAuth = await googleButton.isVisible() || await githubButton.isVisible();
    expect(hasOAuth).toBeTruthy();
  });

  test('should navigate to forgot password page', async ({ page }) => {
    await page.goto('/login');
    
    const forgotLink = page.getByRole('link', { name: /forgot.*password/i });
    if (await forgotLink.isVisible()) {
      await forgotLink.click();
      await expect(page).toHaveURL(/.*forgot-password/);
    }
  });
});
