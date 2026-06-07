const { test, expect } = require('@playwright/test');

test('GET - Obtener un usuario específico', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/users/1'
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    console.log('Usuario obtenido:');
    console.log(body);

    expect(body.id).toBe(1);
    expect(body.name).toBe('Leanne Graham');
    expect(body.email).toBe('Sincere@april.biz');

});
