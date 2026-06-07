const { test, expect } = require('@playwright/test');

test('DELETE - Eliminar usuario', async ({ request }) => {

    const response = await request.delete(
        'https://jsonplaceholder.typicode.com/users/1'
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    console.log('Respuesta eliminación:');
    console.log(body);

    expect(body).toEqual({});

});