const { test, expect } = require('@playwright/test');

test('GET - Obtener listado de usuarios', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/users'
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    console.log('Listado de usuarios:');
    console.log(body);

    expect(body.length).toBeGreaterThan(0);

    expect(body[0]).toHaveProperty('id');
    expect(body[0]).toHaveProperty('name');
    expect(body[0]).toHaveProperty('email');

});