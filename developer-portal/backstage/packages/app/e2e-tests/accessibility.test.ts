import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  const enter = page.getByRole('button', { name: 'Enter', exact: true });
  await expect(enter).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(enter).toBeFocused();
  await page.keyboard.press('Enter');
});

test('the sidebar provides one keyboard destination for notifications', async ({
  page,
}) => {
  const sidebar = page.getByRole('navigation', { name: 'sidebar nav' });
  const notifications = sidebar.getByRole('link', {
    name: 'Notifications',
    exact: true,
  });
  await expect(notifications.first()).toBeVisible();
  await expect(notifications).toHaveCount(1);
  await notifications.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/notifications\/?(?:\?.*)?$/);
});

test('Escape returns global search focus to its sidebar button', async ({
  page,
}) => {
  const trigger = page.getByRole('navigation').getByRole('button', {
    name: 'Search',
    exact: true,
  });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Search', exact: true });
  await expect(dialog.getByRole('textbox')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('the catalog retains its query after returning from an entity', async ({
  page,
}) => {
  const search = page.getByRole('textbox', { name: 'Search', exact: true });
  await search.fill('Demo gRPC');
  await expect(page).toHaveURL(
    url => url.searchParams.get('filters[text]') === 'Demo gRPC',
  );
  const service = page.getByRole('link', { name: 'Demo gRPC Service' });
  await service.press('Enter');
  await expect(page).toHaveURL(/\/catalog\/default\/component\/demo-grpc$/);
  await expect(page.getByText('About', { exact: true })).toBeVisible();
  await page.goBack();
  await expect(search).toHaveValue('Demo gRPC');
  await expect(service).toBeVisible();
});

test('the service name gives a valid example and receives invalid form focus', async ({
  page,
}) => {
  const catalog = page.getByRole('navigation').getByRole('link', {
    name: 'Catalog',
    exact: true,
  });
  await expect(catalog).toBeVisible();
  await page.goto('/create/templates/default/go-grpc-service');
  const name = page.getByRole('textbox', { name: /Service name.*demo-grpc/ });
  await expect(name).toBeVisible();
  await page.getByRole('button', { name: 'Next', exact: true }).press('Enter');
  await expect(name).toBeFocused();
  await expect(name).toHaveJSProperty('required', true);
});
