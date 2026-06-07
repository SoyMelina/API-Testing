API Testing con Playwright

Proyecto de práctica orientado a API Testing utilizando Playwright y JavaScript.

Objetivo

El objetivo de este proyecto es practicar la automatización de pruebas sobre APIs REST, validando respuestas, códigos de estado HTTP, estructuras JSON, operaciones CRUD y escenarios negativos.

Tecnologías utilizadas
JavaScript
Node.js
Playwright
Git
GitHub

Estructura del proyecto

API-Testing
│
├── data
│
├── tests
│   ├── 01-get-users.spec.js
│   ├── 02-get-single-user.spec.js
│   ├── 03-create-user.spec.js
│   ├── 04-user-not-found.spec.js
│   ├── 05-update-user.spec.js
│   └── 06-delete-user.spec.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md

Casos implementados

01 - Get Users: npx playwright test tests/01-get-users.spec.js

Obtiene el listado de usuarios desde la API.

Validaciones:

Status Code 200
Existencia de registros
Validación de campos obligatorios
Visualización de respuesta en consola
----------------------------------------------------
02 - Get Single User: npx playwright test tests/02-get-single-user.spec.js

Obtiene un usuario específico mediante su ID.

Validaciones:

Status Code 200
ID esperado
Nombre esperado
Email esperado
Visualización de respuesta en consola
----------------------------------------------------
03 - Create User: npx playwright test tests/03-create-user.spec.js

Crea un nuevo usuario utilizando una petición POST.

Validaciones:

Status Code 201
Validación de datos enviados
Generación automática de ID
Visualización de respuesta en consola
----------------------------------------------------
04 - User Not Found: npx playwright test tests/04-user-not-found.spec.js

Prueba negativa para validar la búsqueda de un usuario inexistente.

Validaciones:

Status Code 404
Respuesta vacía
Manejo correcto de errores
----------------------------------------------------
05 - Update User: npx playwright test tests/05-update-user.spec.js

Actualiza la información de un usuario existente.

Validaciones:

Status Code 200
Validación de datos modificados
Validación de ID
Visualización de respuesta en consola
----------------------------------------------------
06 - Delete User: npx playwright test tests/06-delete-user.spec.js

Elimina un usuario existente.

Validaciones:

Status Code 200
Respuesta esperada
Confirmación de eliminación
----------------------------------------------------
07 - Invalid Endpoint: npx playwright test tests/07-invalid-endpoint.spec.js

Prueba negativa para validar el comportamiento ante un endpoint inexistente.

Validaciones:

Status Code 404
Respuesta de error
Manejo de rutas inválidas
----------------------------------------------------
08 - Response Time: npx playwright test tests/08-response-time.spec.js

Valida el tiempo de respuesta de la API.

Validaciones:

Status Code 200
Tiempo de respuesta menor a 2000 ms
Registro del tiempo obtenido en consola
----------------------------------------------------
Conceptos trabajados
API Testing
Automatización con Playwright
Métodos HTTP
GET
POST
PUT
DELETE
Status Codes
Payloads
JSON
Assertions
Casos positivos
Casos negativos
Validación de rendimiento
Validación de respuestas
----------------------------------------------------
Durante la capacitación estuve desarrollando un proyecto de API Testing automatizado utilizando Playwright y JavaScript, con el objetivo de aprender los fundamentos de pruebas sobre servicios REST y la automatización de validaciones sobre endpoints.

El proyecto fue construido desde cero, configurando el entorno con Node.js y Playwright, organizando la estructura de carpetas y documentando cada caso implementado para comprender no solo cómo automatizar una prueba, sino también el concepto detrás de cada tipo de validación.

Se implementaron pruebas sobre los principales métodos HTTP:

GET para obtener información.
POST para crear recursos.
PUT para actualizar información existente.
DELETE para eliminar recursos.

Además de los escenarios funcionales básicos, también se incorporaron pruebas negativas para validar el comportamiento de la API ante situaciones inesperadas, como la consulta de usuarios inexistentes o el acceso a endpoints inválidos.

Dentro de las validaciones realizadas se incluyeron:

Verificación de Status Codes (200, 201, 404).
Validación de estructuras JSON.
Validación de campos obligatorios.
Verificación de datos específicos retornados por la API.
Validación de respuestas ante errores.
Medición de tiempos de respuesta para evaluar aspectos básicos de rendimiento.

Como resultado, se construyó un conjunto de pruebas automatizadas que cubren operaciones CRUD completas, casos positivos y negativos, y validaciones funcionales comunes en proyectos de API Testing.

Este ejercicio me permitió reforzar conceptos de automatización, entender el ciclo de comunicación entre cliente y API, interpretar respuestas HTTP y aplicar buenas prácticas de validación que son utilizadas en entornos reales de testing.