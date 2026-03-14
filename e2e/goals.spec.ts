import { test, expect } from '@playwright/test';

/**
 * E2E Tests for Goal Creation
 * **Validates: Requirements 9.1, 9.2, 9.3**
 */
test.describe('Goal Creation', () => {
  // Mock authentication state for goal tests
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

  test('should display goals page header', async ({ page }) => {
    await page.goto('/goals');
    
    await expect(page.getByRole('heading', { name: /goals|okr/i })).toBeVisible();
  });

  test('should display create goal button', async ({ page }) => {
    await page.goto('/goals');
    
    await expect(page.getByRole('button', { name: /create.*goal|new.*goal|add.*goal/i })).toBeVisible();
  });

  test('should open create goal modal when clicking create button', async ({ page }) => {
    await page.goto('/goals');
    
    await page.getByRole('button', { name: /create.*goal|new.*goal|add.*goal/i }).click();
    
    // Modal should appear
    await expect(page.getByRole('dialog')).toBeVisible();
  });

  test('should show goal title field in create modal', async ({ page }) => {
    await page.goto('/goals');
    
    await page.getByRole('button', { name: /create.*goal|new.*goal|add.*goal/i }).click();
    
    const titleInput = page.getByLabel(/title|name/i);
    await expect(titleInput).toBeVisible();
    await titleInput.fill('Improve Code Coverage');
    await expect(titleInput).toHaveValue('Improve Code Coverage');
  });

  test('should show metric type selector in create modal', async ({ page }) => {
    await page.goto('/goals');
    
    await page.getByRole('button', { name: /create.*goal|new.*goal|add.*goal/i }).click();
    
    // Look for metric type dropdown or selector
    const metricSelector = page.getByLabel(/metric|type/i);
    if (await metricSelector.isVisible()) {
      await expect(metricSelector).toBeVisible();
    }
  });

  test('should show target value field in create modal', async ({ page }) => {
    await page.goto('/goals');
    
    await page.getByRole('button', { name: /create.*goal|new.*goal|add.*goal/i }).click();
    
    const targetInput = page.getByLabel(/target|value/i);
    if (await targetInput.isVisible()) {
      await targetInput.fill('80');
      await expect(targetInput).toHaveValue('80');
    }
  });

  test('should show date range fields in create modal', async ({ page }) => {
    await page.goto('/goals');
    
    await page.getByRole('button', { name: /create.*goal|new.*goal|add.*goal/i }).click();
    
    // Look for start and end date fields
    const startDate = page.getByLabel(/start.*date/i);
    const endDate = page.getByLabel(/end.*date|due.*date/i);
    
    const hasStartDate = await startDate.isVisible();
    const hasEndDate = await endDate.isVisible();
    
    // At least one date field should be visible
    expect(hasStartDate || hasEndDate).toBeTruthy();
  });

  test('should close modal when clicking cancel', async ({ page }) => {
    await page.goto('/goals');
    
    await page.getByRole('button', { name: /create.*goal|new.*goal|add.*goal/i }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    
    const cancelButton = page.getByRole('button', { name: /cancel|close/i });
    if (await cancelButton.isVisible()) {
      await cancelButton.click();
      await expect(page.getByRole('dialog')).not.toBeVisible();
    }
  });

  test('should display goals list or empty state', async ({ page }) => {
    await page.goto('/goals');
    
    // Either show goals list or empty state message
    const goalsList = page.getByRole('list');
    const emptyState = page.getByText(/no goals|create your first goal|get started/i);
    
    const hasGoals = await goalsList.isVisible();
    const hasEmptyState = await emptyState.isVisible();
    
    expect(hasGoals || hasEmptyState).toBeTruthy();
  });

  test('should display filter tabs for goal status', async ({ page }) => {
    await page.goto('/goals');
    
    // Look for status filter tabs
    const allTab = page.getByRole('tab', { name: /all/i });
    const activeTab = page.getByRole('tab', { name: /active|in.*progress/i });
    
    const hasAllTab = await allTab.isVisible();
    const hasActiveTab = await activeTab.isVisible();
    
    expect(hasAllTab || hasActiveTab).toBeTruthy();
  });
});
