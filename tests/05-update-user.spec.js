const { test, expect } = require('@playwright/test');

test('PUT - Actualizar usuario', async ({ request }) => {

    const usuarioActualizado = {
        name: 'Melina Actualizada',
        email: 'melina.actualizada@test.com'
    };

    const response = await request.put(
        'https://jsonplaceholder.typicode.com/users/1',
        {
            data: usuarioActualizado
        }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    console.log('Usuario actualizado:');
    console.log(body);

    expect(body.name).toBe('Melina Actualizada');
    expect(body.email).toBe('melina.actualizada@test.com');
    expect(body.id).toBe(1);

});