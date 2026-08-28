# TP Final - Backend III

Proyecto final de Backend III para la Diplomatura en Desarrollo Full Stack Web de Coderhouse.

Continuación del proyecto de Backend II: API REST con Node.js, Express y MongoDB para la
gestión de usuarios, mascotas y adopciones (AdoptMe), con autenticación JWT, documentación
Swagger, tests funcionales e imagen de Docker.

## Índice

- [Tecnologías](#tecnologías)
- [Módulos y endpoints](#módulos-y-endpoints)
- [Documentación con Swagger](#documentación-con-swagger)
- [Tests funcionales](#tests-funcionales)
- [Imagen de Docker](#imagen-de-docker)
  - [Link a Dockerhub](#link-a-dockerhub)
  - [Ejecutar el proyecto con Docker](#ejecutar-el-proyecto-con-docker)
  - [Construir la imagen localmente](#construir-la-imagen-localmente)
- [Ejecutar en local sin Docker](#ejecutar-en-local-sin-docker)
- [Variables de entorno](#variables-de-entorno)

## Tecnologías

- Node.js + Express
- MongoDB + Mongoose
- Passport JWT (autenticación)
- Swagger (swagger-jsdoc + swagger-ui-express)
- Mocha + Chai + Supertest (tests funcionales)
- Docker

## Módulos y endpoints

| Módulo | Router | Descripción |
|---|---|---|
| Sessions | `/api/sessions` | Registro, login, usuario actual, recuperación de contraseña |
| Users | `/api/users` | Listado y consulta de usuarios |
| Pets | `/api/pets` | Listado, consulta y alta de mascotas |
| Adoptions | `/api/adoptions` | Listado, consulta y alta de adopciones |
| Mocks | `/api/mocks` | Generación de datos de prueba (usuarios/mascotas) |

Detalle completo de cada endpoint (parámetros, body y respuestas) disponible en Swagger
(`/api/docs`). Resumen:

### Sessions

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/sessions/register` | Registra un nuevo usuario |
| POST | `/api/sessions/login` | Inicia sesión (devuelve JWT + cookie `jwtCookie`) |
| GET | `/api/sessions/current` | Usuario autenticado actual (requiere cookie) |
| POST | `/api/sessions/forgot-password` | Solicita el envío de un correo de recuperación |
| POST | `/api/sessions/reset-password/:token` | Restablece la contraseña con el token recibido |

### Users

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/users` | Lista todos los usuarios |
| GET | `/api/users/:uid` | Obtiene un usuario por id |

### Pets

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/pets` | Lista todas las mascotas |
| GET | `/api/pets/:pid` | Obtiene una mascota por id |
| POST | `/api/pets` | Crea una mascota |

### Adoptions

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/adoptions` | Lista todas las adopciones |
| GET | `/api/adoptions/:aid` | Obtiene una adopción por id |
| POST | `/api/adoptions/:uid/:pid` | Adopta la mascota `pid` a nombre del usuario `uid` |

### Mocks

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/mocks/mockingpets` | Genera 100 mascotas de prueba (no persiste) |
| GET | `/api/mocks/mockingusers` | Genera 50 usuarios de prueba (no persiste) |
| POST | `/api/mocks/generateData` | Genera e inserta usuarios/mascotas en la base de datos |

## Documentación con Swagger

Todos los módulos de la API (Users, Pets, Adoptions, Sessions, Mocks) están documentados con
Swagger (OpenAPI 3.0). Con el proyecto corriendo (local o en Docker), la documentación
interactiva está disponible en:

```
http://localhost:3000/api/docs
```

## Tests funcionales

Se desarrollaron tests funcionales (Mocha + Chai + Supertest), casos de éxito y de error,
para todos los routers de la API:

| Router | Archivo |
|---|---|
| Adoptions | `src/test/adoption.router.test.js` |
| Users | `src/test/users.router.test.js` |
| Pets | `src/test/pets.router.test.js` |
| Sessions | `src/test/sessions.router.test.js` |
| Mocks | `src/test/mocks.router.test.js` |

Los tests necesitan una instancia de MongoDB disponible. La forma más simple es levantar
una temporal con Docker:

```bash
docker run -d --name mongo-test -p 27018:27017 mongo:7
```

Y luego correr:

```bash
npm install
npm test
```

Por defecto los tests usan `mongodb://127.0.0.1:27018/adoptme-test`. Se puede sobrescribir
con la variable de entorno `MONGO_URI_TEST`.

## Imagen de Docker

### Link a Dockerhub

📦 **https://hub.docker.com/r/fcampo7/proyecto-backend-iii**

```
docker pull fcampo7/proyecto-backend-iii:latest
```

### Ejecutar el proyecto con Docker

1. Tener una base de MongoDB accesible (local, en otro contenedor, o Atlas).
2. Ejecutar el contenedor de la imagen indicando las variables de entorno necesarias:

```bash
docker run -d \
  --name adoptme-app \
  -p 3000:3000 \
  -e MONGO_URI="mongodb://<host-de-tu-mongo>:27017/ecommerce" \
  -e JWT_SECRET="tu_secreto" \
  fcampo7/proyecto-backend-iii:latest
```

3. La API queda disponible en `http://localhost:3000` y la documentación Swagger en
   `http://localhost:3000/api/docs`.

Si tenés MongoDB corriendo en tu propia máquina (fuera de Docker), usá
`host.docker.internal` en vez de `localhost` en `MONGO_URI` para que el contenedor pueda
alcanzarlo.

### Construir la imagen localmente

```bash
docker build -t fcampo7/proyecto-backend-iii:latest .
```

## Ejecutar en local sin Docker

```bash
npm install
npm run dev   # o npm start
```

## Variables de entorno

Crear un archivo `.env` en la raíz (ver `.env` de ejemplo del repo) con:

| Variable | Descripción |
|---|---|
| `PORT` | Puerto donde escucha el servidor (default `3000`) |
| `MONGO_URI` | Cadena de conexión a MongoDB |
| `JWT_SECRET` | Secreto para firmar los JWT |
| `MAIL_USER` / `MAIL_PASS` | Credenciales de Nodemailer (recuperación de contraseña) |
| `TWILIO_ACCOUNT_SID` / `TWILIO_AUTH_TOKEN` / `TWILIO_PHONE_NUMBER` | Credenciales de Twilio (SMS) |
