const { test, expect } = require('@playwright/test');

test('GET - Usuario inexistente', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/users/999999'
    );

    expect(response.status()).toBe(404);

    const body = await response.json();

    console.log('Respuesta usuario inexistente:');
    console.log(body);

    expect(body).toEqual({});

});