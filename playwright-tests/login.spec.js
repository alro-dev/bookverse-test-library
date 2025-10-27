const { test, expect } = require('@playwright/test');

test('Login API works', async ({ request }) => {
  const response = await request.post('/users/login', {
    data: { username: 'test', password: '1234' }
  });
  expect(response.ok()).toBeTruthy();
});
