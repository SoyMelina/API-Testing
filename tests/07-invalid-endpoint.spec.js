const { test, expect } = require('@playwright/test');

test('GET - Endpoint inexistente', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/endpoint-inexistente'
    );

    expect(response.status()).toBe(404);

    const body = await response.text();

    console.log('Respuesta endpoint inexistente:');
    console.log(body);

});