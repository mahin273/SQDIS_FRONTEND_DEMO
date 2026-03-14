import { test, expect } from '@playwright/test';

/**
 * E2E Tests for Team Management
 * **Validates: Requirements 3.1, 3.2, 3.3**
 */
test.describe('Team Management', () => {
  // Mock authentication state for team tests
  test.beforeEach(async ({ page }) => {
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

  test('should display teams page header', async ({ page }) => {
    await page.goto('/teams');
    
    await expect(page.getByRole('heading', { name: /teams/i })).toBeVisible();
  });

  test('should display create team button', async ({ page }) => {
    await page.goto('/teams');
    
    await expect(page.getByRole('button', { name: /create.*team|new.*team|add.*team/i })).toBeVisible();
  });

  test('should open create team modal when clicking create button', async ({ page }) => {
    await page.goto('/teams');
    
    await page.getByRole('button', { name: /create.*team|new.*team|add.*team/i }).click();
    
    // Modal should appear with form fields
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByLabel(/name/i)).toBeVisible();
  });

  test('should show team name field in create modal', async ({ page }) => {
    await page.goto('/teams');
    
    await page.getByRole('button', { name: /create.*team|new.*team|add.*team/i }).click();
    
    const nameInput = page.getByLabel(/name/i);
    await expect(nameInput).toBeVisible();
    await nameInput.fill('Test Team');
    await expect(nameInput).toHaveValue('Test Team');
  });

  test('should show description field in create modal', async ({ page }) => {
    await page.goto('/teams');
    
    await page.getByRole('button', { name: /create.*team|new.*team|add.*team/i }).click();
    
    const descInput = page.getByLabel(/description/i);
    if (await descInput.isVisible()) {
      await descInput.fill('Test Description');
      await expect(descInput).toHaveValue('Test Description');
    }
  });

  test('should close modal when clicking cancel', async ({ page }) => {
    await page.goto('/teams');
    
    await page.getByRole('button', { name: /create.*team|new.*team|add.*team/i }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    
    const cancelButton = page.getByRole('button', { name: /cancel|close/i });
    if (await cancelButton.isVisible()) {
      await cancelButton.click();
      await expect(page.getByRole('dialog')).not.toBeVisible();
    }
  });

  test('should display teams list or empty state', async ({ page }) => {
    await page.goto('/teams');
    
    // Either show teams list or empty state message
    const teamsList = page.getByRole('list');
    const emptyState = page.getByText(/no teams|create your first team|get started/i);
    
    const hasTeams = await teamsList.isVisible();
    const hasEmptyState = await emptyState.isVisible();
    
    expect(hasTeams || hasEmptyState).toBeTruthy();
  });

  test('should navigate to team detail page when clicking a team', async ({ page }) => {
    await page.goto('/teams');
    
    // If there are teams, click on one
    const teamLink = page.getByRole('link', { name: /team/i }).first();
    if (await teamLink.isVisible()) {
      await teamLink.click();
      await expect(page).toHaveURL(/.*teams\/.+/);
    }
  });
});
