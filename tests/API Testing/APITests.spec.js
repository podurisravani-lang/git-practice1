import { test, expect } from '@playwright/test';

let bookingId;
let token;

test('Generate Token', async ({ request }) => {
  const response = await request.post(
    'https://restful-booker.herokuapp.com/auth',
    {
      data: {
        username: 'admin',
        password: 'password123'
      }
    }
  );
  const body = await response.json();
  token = body.token;

    // store token globally
  console.log('Token:', token);
  expect(token).toBeTruthy();
});



test('Create Booking - POST', async ({ request }) => {

  const response = await request.post(
    'https://restful-booker.herokuapp.com/booking',
    {
      data: {
        firstname: 'Abhi',
        lastname: 'B',
        totalprice: 150,
        depositpaid: true,
        bookingdates: {
          checkin: '2024-02-01',
          checkout: '2024-02-05'
        },
        additionalneeds: 'Breakfast'
      }
    }
  );

  // ✅ ASSERTION must be inside test
  expect(response.status()).toBe(200);

  const body = await response.json();
  bookingId = body.bookingid;

  console.log('Booking ID:', bookingId);
  expect(bookingId).toBeTruthy();

});


test('Get Booking - GET', async ({ request }) => {
  const response = await request.get(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`
  );

  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  console.log('GET Booking Response:', responseBody);

  expect(responseBody.firstname).toBe('Abhi');
  expect(responseBody.lastname).toBe('B');
});



test('Update Booking - PUT', async ({ request }) => {

  console.log('Using bookidId:', bookingId);
  console.log('Using token:', token);

  const response = await request.put(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`,
    {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Cookie': `token=${token}`
      },
      data: {
        firstname: 'UpdatedFirstName',
        lastname: 'UpdatedLastName',
        totalprice: 999,
        depositpaid: true,
        bookingdates: {
          checkin: '2025-01-01',
          checkout: '2025-01-10'
        },
        additionalneeds: 'Dinner'
      }
    }
  );
console.log ('PUT Status:' , response.status());
expect (response.status()).toBe(200);
 
  const responseBody = await response.json();
  console.log('PUT Response:', responseBody);

  expect(responseBody.firstname).toBe('UpdatedFirstName');
  expect(responseBody.lastname).toBe('UpdatedLastName');
});

test('Partial Update Booking - PATCH', async ({ request }) => {

  const response = await request.patch(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`,
    {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Cookie': `token=${token}`
      },
      data: {
        firstname: 'PatchedName'
      }
    }
  );

  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  console.log('PATCH Response:', responseBody);

  expect(responseBody.firstname).toBe('PatchedName');
});

test('Delete Booking - DELETE', async ({ request }) => {

  const response = await request.delete(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`,
    {
      headers: {
        'Cookie': `token=${token}`
      }
    }
  );

  expect(response.status()).toBe(201);

  console.log('Booking deleted successfully');
});
