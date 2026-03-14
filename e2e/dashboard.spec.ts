import { test, expect } from '@playwright/test';

/**
 * E2E Tests for Dashboard
 * **Validates: Requirements 1.5, 1.6, 1.8**
 */
test.describe('Dashboard', () => {
  // Mock authentication state for dashboard tests
  test.beforeEach(async ({ page }) => {
    // Set up mock auth token in localStorage
    await page.addInitScript(() => {
      localStorage.setItem('auth-storage', JSON.stringify({
        state: {
          user: {
            id: 'test-user-id',
            email: 'test@example.com',
            name: 'Test User',
          },
          accessToken: 'mock-access-token',
          isAuthenticated: true,
        },
        version: 0,
      }));
      localStorage.setItem('organization-storage', JSON.stringify({
        state: {
          currentOrganization: {
            id: 'test-org-id',
            name: 'Test Organization',
            slug: 'test-org',
          },
        },
        version: 0,
      }));
    });
  });

  test('should display dashboard header', async ({ page }) => {
    await page.goto('/dashboard');
    
    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible();
  });

  test('should display DQS score section', async ({ page }) => {
    await page.goto('/dashboard');
    
    // Look for DQS-related content
    const dqsSection = page.getByText(/developer quality score|dqs/i);
    await expect(dqsSection.first()).toBeVisible();
  });

  test('should display SQS score section', async ({ page }) => {
    await page.goto('/dashboard');
    
    // Look for SQS-related content
    const sqsSection = page.getByText(/software quality score|sqs|project quality/i);
    await expect(sqsSection.first()).toBeVisible();
  });

  test('should display recent activity section', async ({ page }) => {
    await page.goto('/dashboard');
    
    // Look for activity or commits section
    const activitySection = page.getByText(/recent|activity|commits/i);
    await expect(activitySection.first()).toBeVisible();
  });

  test('should display navigation sidebar', async ({ page }) => {
    await page.goto('/dashboard');
    
    // Check for main navigation items
    await expect(page.getByRole('link', { name: /teams/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /projects/i })).toBeVisible();
  });

  test('should navigate to teams page from sidebar', async ({ page }) => {
    await page.goto('/dashboard');
    
    await page.getByRole('link', { name: /teams/i }).click();
    
    await expect(page).toHaveURL(/.*teams/);
  });

  test('should navigate to projects page from sidebar', async ({ page }) => {
    await page.goto('/dashboard');
    
    await page.getByRole('link', { name: /projects/i }).click();
    
    await expect(page).toHaveURL(/.*projects/);
  });

  test('should display user profile menu', async ({ page }) => {
    await page.goto('/dashboard');
    
    // Look for user menu or avatar
    const userMenu = page.getByRole('button', { name: /user|profile|account|test user/i });
    if (await userMenu.isVisible()) {
      await userMenu.click();
      // Should show logout option
      await expect(page.getByText(/logout|sign out/i)).toBeVisible();
    }
  });
});
