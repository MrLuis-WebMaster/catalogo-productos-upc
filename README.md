# Catálogo de productos UPC

Aplicación para cargar el archivo de productos y consultarlo o mantenerlo según el rol.

## Arranque

Requisitos: Node.js 22, npm y Docker.

```bash
docker compose up -d --build
cd api
npm install
npx prisma generate
npm run load
```

`docker compose up -d --build` levanta Postgres y la API. El healthcheck del servicio `api` llama a `GET /health` dentro del contenedor. La migración corre al arrancar ese servicio. No ejecutes `npm run start:dev` mientras el contenedor ocupe el puerto 3000.

`generated/` no se versiona. `prisma generate` crea el cliente antes de migrar o cargar.

La cadena en `.env` usa `127.0.0.1`. En Windows, `localhost` puede resolverse por IPv6 y Prisma no alcanza el puerto que publica Docker.

En otra terminal:

```bash
cd web
npm install
npm run dev
```

La API escucha en http://localhost:3000 y la web en http://localhost:3001. `GET /health` responde `{ "api": "ok", "database": "ok" }`.

`npm run load` se puede ejecutar de nuevo. No duplica las filas del archivo y escribe un resumen con categorías, subcategorías y productos.

## Pruebas

En `api/`:

```bash
npm test
```

Cubren los campos obligatorios del producto, el UPC duplicado, el login y el permiso de escritura del rol.

## Cuentas

| Usuario | Contraseña | Rol |
|---|---|---|
| admin@prueba.local | Admin123! | admin |
| manager@prueba.local | Manager123! | manager |

Ejemplo:

```bash
curl "http://localhost:3000/auth/login?username=admin@prueba.local&password=Admin123!" -H "X-Jwt-Secret: local-dev-secret"
```

La web guarda el token y envía el secreto configurado en `web/.env`.

## Decisiones

- [Cada fila del archivo se conserva](docs/adr/0001-keep-every-source-row.md)
- [El cliente elige el secreto de firma](docs/adr/0002-client-supplied-signing-secret.md)
