import { test, expect } from '@playwright/test';

test('Delete a booking', async ({ request }) => {
  
  const tokenRes = await request.post('https://restful-booker.herokuapp.com/auth', {
    data: { username: "admin", password: "password123" }
  });

  const token = (await tokenRes.json()).token;

  const deleteRes = await request.delete('https://restful-booker.herokuapp.com/booking/10', {
    headers: {
      Cookie: `token=${token}`
    }
  });

  expect(deleteRes.status()).toBe(201);
});
