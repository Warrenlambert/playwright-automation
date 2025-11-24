import { test, expect } from '@playwright/test';
import { bookingData } from './testData.js';

test('Create a new booking', async ({ request }) => {
  const response = await request.post('https://restful-booker.herokuapp.com/booking', {
    data: bookingData
  });

  
  expect(response.ok()).toBeTruthy();

  const body = await response.json();
  expect(body.booking.firstname).toBe(bookingData.firstname);

  test.info().annotations.push({
    type: "bookingId",
    description: body.bookingid
  });
});
