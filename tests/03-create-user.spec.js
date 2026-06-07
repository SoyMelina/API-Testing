const { test, expect } = require('@playwright/test');

test('POST - Crear usuario', async ({ request }) => {

    const nuevoUsuario = {
        name: 'Melina',
        email: 'melina@test.com'
    };

    const response = await request.post(
        'https://jsonplaceholder.typicode.com/users',
        {
            data: nuevoUsuario
        }
    );

    expect(response.status()).toBe(201);

    const body = await response.json();

    console.log('Usuario creado:');
    console.log(body);

    expect(body.name).toBe('Melina');
    expect(body.email).toBe('melina@test.com');
    expect(body).toHaveProperty('id');

});