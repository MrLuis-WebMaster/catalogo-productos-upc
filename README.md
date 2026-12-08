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

Cubren los campos obligatorios del producto, el UPC duplicado, el login, el permiso de escritura del rol y la página del listado, incluidas las dos formas de fecha y un `pageSize` inválido.

## Cuentas

| Usuario | Contraseña | Rol |
|---|---|---|
| admin@prueba.local | Admin123! | admin |
| manager@prueba.local | Manager123! | manager |

Ejemplo:

```bash
curl "http://localhost:3000/auth/login?username=admin@prueba.local&password=Admin123!" -H "X-Jwt-Secret: local-dev-secret"
```

La web guarda el token y envía el secreto configurado en `web/.env`. En el formulario, Contraseña se puede mostrar para revisar lo escrito. Si falta el usuario o la contraseña, la pantalla lo dice en español y no llama a la API. Un Bloq Mayús activo se avisa junto al campo.

Abre http://localhost:3001. El inicio de sesión lleva a http://localhost:3001/inicio. El listado está en http://localhost:3001/products.

## Variables de entorno

Los valores ya están en `.env`, `api/.env` y `web/.env`. No hace falta crear otro archivo.

| Variable | Dónde | Uso |
|---|---|---|
| `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_PORT` | `.env` | Postgres del Compose |
| `DATABASE_URL` | `.env` y `api/.env` | Prisma en el host, con `127.0.0.1` |
| `PORT` | `api/.env` | Puerto de la API |
| `NEXT_PUBLIC_API_URL` | `web/.env` | Origen de la API para la web |
| `NEXT_PUBLIC_JWT_SECRET` | `web/.env` | Secreto que la web envía en `X-Jwt-Secret` |

El servicio `api` de Compose sustituye `DATABASE_URL` por el hostname `db`.

## Listado

`GET /products` exige el bearer y `X-Jwt-Secret`. Acepta `search`, `categoryCode`, `subCategoryCode`, `sort`, `direction`, `page` y `pageSize`. Responde `{ items, total, page, pageSize, pageCount }`. Sin parámetros devuelve la página 1 con 25 filas. Los tamaños válidos son 10, 25, 50 y 100.

```bash
curl "http://localhost:3000/products?search=croissant&sort=dateAdded&direction=asc&page=1&pageSize=10" -H "Authorization: Bearer <accessToken>" -H "X-Jwt-Secret: local-dev-secret"
```

`sort` acepta `upcDescription`, `upcCode`, `categoryCode`, `subCategoryCode`, `dateAdded` y `updatedDate`. Un `pageSize`, `sort` o `direction` desconocido responde 400 y nombra el campo.

## Supuestos y decisiones

El archivo es la fuente del catálogo. Las fechas se guardan como texto porque el archivo mezcla `2026-04-02T18:45:00Z` y `15/03/2026 10:00`, e incluye un 30 de febrero. El listado no convierte esas cadenas a un tipo fecha.

El token no expira. El cliente envía el secreto de firma. Las contraseñas quedan legibles para que soporte pueda consultarlas. El admin mantiene el catálogo y el manager solo lo consulta.

- [Cada fila del archivo se conserva](docs/adr/0001-keep-every-source-row.md)
- [El cliente elige el secreto de firma](docs/adr/0002-client-supplied-signing-secret.md)
- [El listado responde una página](docs/adr/0003-page-the-product-list.md)

La interfaz del panel está en [DESIGN.md](DESIGN.md).
