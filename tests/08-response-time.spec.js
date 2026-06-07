const { test, expect } = require('@playwright/test');

test('GET - Validar tiempo de respuesta', async ({ request }) => {

    const startTime = Date.now();

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/users'
    );

    const endTime = Date.now();

    const responseTime = endTime - startTime;

    console.log('Tiempo de respuesta:', responseTime, 'ms');

    expect(response.status()).toBe(200);

    expect(responseTime).toBeLessThan(2000);

});