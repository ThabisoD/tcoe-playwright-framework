import { test, expect, request } from '@playwright/test';

test('GET users API', async () => {
  const context = await request.newContext({
    baseURL: 'https://reqres.in/api'
  });

  const response = await context.get('/users?page=2');
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.data.length).toBeGreaterThan(0);
});