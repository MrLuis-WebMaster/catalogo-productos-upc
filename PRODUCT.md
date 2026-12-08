# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dos personas entran con usuario y contraseña al mismo catálogo.

- **Admin** mantiene el catálogo: crea, edita y elimina productos.
- **Manager** solo consulta. No tiene acciones de escritura.

Confirmado por el equipo el 7 de diciembre de 2026. Las cuentas de desarrollo están en el README (`admin@prueba.local`, `manager@prueba.local`).

## Product Purpose

Cargar el archivo de productos UPC y consultarlo o mantenerlo según el rol. El éxito es que el admin deje el catálogo correcto y el manager encuentre un producto sin poder alterarlo.

## Positioning

El mismo archivo de productos sirve para consultar y para mantener, y el permiso de escritura vive solo en el rol admin. Volver a cargar el archivo no duplica las filas.

## Operating Context

La persona entra en la web, ve el catálogo y abre un producto. El admin guarda altas, cambios y bajas desde esa misma tarea. La carga del archivo ocurre en la API (`npm run load`), no en la pantalla.

Cada producto tiene UPC, descripción, categoría, subcategoría, fecha de alta, fecha de modificación y quién lo dio de alta o lo modificó. La interfaz habla en español.

## Capabilities and Constraints

- Inicio de sesión con usuario y contraseña.
- Listado de productos con orden, detalle, alta, edición y baja.
- Categorías y subcategorías ligadas al producto. La subcategoría tiene que pertenecer a la categoría.
- El UPC no se repite.
- El manager no ve acciones de escritura.
- El inicio del panel muestra cifras reales del catálogo: totales, categorías y cambios recientes. El listado de productos sigue siendo la pantalla de trabajo.
- No hay ventas, stock ni otras cifras de negocio. No se inventan.
- La web tiene que poder usarse en pantalla estrecha y en pantalla ancha.
- La interfaz se compone con el kit compartido de `web/src/shared/ui`. Las pantallas no llaman a la red por su cuenta.

## Brand Commitments

El nombre en pantalla es «Catálogo de productos». La voz es operativa y en español: producto, UPC, categoría, subcategoría, rol. No hay logotipo ni manual de marca.

## Evidence on Hand

- Cuentas, arranque y decisiones en `README.md`.
- Pantalla actual: listado oscuro de productos, con cierre de sesión y aviso de solo consulta para el manager.
- Datos de productos, categorías y subcategorías salen de la carga del archivo.
- No hay testimonios, casos, prensa ni métricas comerciales. No se fabrican.

## Product Principles

- El permiso se ve: el admin mantiene; el manager consulta.
- Las cifras del inicio salen de productos, categorías y fechas que ya existen.
- El listado es el trabajo. Buscar, abrir y mantener un producto queda a un paso del inicio.
- Una sola interfaz compartida. No aparece un segundo lenguaje visual dentro de una pantalla.
- El texto sigue el vocabulario del catálogo, en español.
