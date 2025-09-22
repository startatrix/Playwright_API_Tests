import { test, expect } from '@playwright/test';
//https://www.youtube.com/watch?v=EEjyLfp6DoQ&list=PLhW3qG5bs-L9sJKoT1LC5grGT77sfW0Z8&index=14
//https://playwright.dev/docs/api/class-apirequestcontext

//https://playwright.dev/docs/api-testing
//https://playwright.dev/docs/api/class-apirequestcontext
//https://playwright.dev/docs/api/class-apiresponseassertions


//use  the following so you can see the network in UI
//  npx playwright test --ui
test('API GET Request', async ({ request }) => {
  
    const response = await request.get('https://reqres.in/api/users?page=2');

    expect(response.status()).toBe(200);

    const test = await response.text();

    expect(test).toContain('Rachel');

    console.log(await response.json());
});


test('API POST Request', async ({ request }) => {
  
   
    const response = await request.post('https://reqres.in/api/users', { 
        data  : {
                "email": "eve.holt@reqres.in",
    "password": "pistol"
                }
        });

    expect(await response.status()).toBe(201);

    const test = await response.text();

    //expect(test).toContain('morpheus');

    console.log(await response.json());
});


test('API PUT Request', async ({ request }) => {
  
   
    const response = await request.put('https://reqres.in/api/users/2', { 
        data  : {
                  "name": "morpheus",
    "job": "resident"
                }
        });

    expect(await response.status()).toBe(200);

    const test = await response.text();

    //expect(test).toContain('morpheus');

    console.log(await response.json());
});



test('API DELETE Request', async ({ request }) => {
  
   
    const response = await request.delete('https://reqres.in/api/users/2');

    expect(await response.status()).toBe(204);

    const test = await response.text();

    console.log(await response.json());
});