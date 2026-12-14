# Menú digital

Web de menú para celulares, sin servidor ni base de datos. Todo el contenido vive en `data/menu.json` y las fotos en `img/`.

- `index.html`: la carta pública (logo, nombre, eslogan, dirección con botón a Google Maps, categorías filtrables, buscador, platos con foto, descripción y precio).
- `admin.html`: el panel de edición. Se abre en `tu-web/admin.html`.

## Publicar la web (GitHub Pages)

1. Sube esta carpeta a un repositorio de GitHub.
2. En el repositorio: Settings › Pages › Source: "Deploy from a branch" › rama `main`, carpeta `/ (root)`.
3. En un minuto la carta queda en `https://TU_USUARIO.github.io/NOMBRE_DEL_REPO/`.

> GitHub Pages gratis requiere que el repositorio sea público. Si lo quieres privado, puedes publicarlo con Netlify, Vercel o Cloudflare Pages conectando el mismo repositorio.

## Crear la carta de otro restaurante

Este repositorio es una plantilla. Para cada restaurante:

1. En GitHub, abre este repositorio y pulsa **Use this template › Create a new repository**. Ponle un nombre (ej. `menu-pizzeria`) y márcalo **Public**.
2. En el repositorio nuevo: **Settings › Pages** › rama `main`, carpeta `/ (root)` › Save.
3. Abre `https://TU_USUARIO.github.io/menu-pizzeria/admin.html`. El panel detecta solo el usuario y el repositorio; cada restaurante guarda su propio borrador.
4. El token: crea uno solo y en "Repository access" agrega todos los repositorios de tus restaurantes (o edita el token y súmale el nuevo). Se pega una vez y sirve para todos.

## Editar el menú

1. Abre `admin.html`. Los cambios se guardan como borrador en tu navegador mientras editas.
2. Usa **Vista previa** para ver cómo queda antes de publicar.
3. En la pestaña **Publicar**, escribe tu usuario, el repositorio, la rama y un token de GitHub (fine-grained, solo para este repositorio, permiso *Contents: Read and write*). Pulsa **Publicar cambios**: se crea un commit con `data/menu.json` y las fotos nuevas en `img/uploads/`.

El token queda guardado solo en ese navegador. Sin token nadie puede publicar, aunque abra `admin.html`.

Las fotos se reducen automáticamente (máx. 900 px) antes de subirlas para que la carta cargue rápido con datos móviles.

## Qué puedes cambiar desde el panel

- **Negocio**: tema de la carta (Barniz de Pasto, Letrero pintado o Clásica), logo, portada (foto de fondo de la cabecera), nombre, eslogan, dirección, enlace de Google Maps, teléfono, WhatsApp, horario.
- **Ofertas**: tarjetas grandes al inicio de la carta con imagen, etiqueta (2x1, Combo…), título, descripción, precio de oferta y precio anterior tachado. Se pueden ocultar sin borrarlas.
- **Categorías**: crear, renombrar, ordenar y borrar.
- **Platos**: foto, nombre, descripción, precio, categoría, "Recomendado" (el primero recomendado de cada categoría sale grande, con foto y marco de color) y "Disponible".

## Funciones extra

- **Pedido por WhatsApp**: botón + en cada plato y un carrito que envía el pedido (con mesa, tipo de entrega, nombre y nota) al WhatsApp del negocio. Se activa en Negocio › Pedidos por WhatsApp.
- **QR**: pestaña QR del panel. Imprime o descarga un QR general o uno por mesa (`?mesa=N`).
- **Etiquetas**: Nuevo, Picante, Vegetariano, Recomendado, Agotado y Ocultar.
- **Horario en vivo**: horario semanal y zona horaria; la carta muestra "Abierto ahora" o "Cerrado".
- **Fotos livianas**: se reducen y se comprimen (WebP) en el navegador antes de subirlas.
- **Redes**: Instagram, Facebook, TikTok, WhatsApp y teléfono.
- **Turistas**: botón EN con textos en inglés opcionales, y segunda moneda con tasa fija.
- **Estadísticas**: código de GoatCounter (gratis para uso personal o no comercial; revisa sus condiciones). Registra visitas, platos abiertos (`plato/…`), agregados al pedido (`pedido/…`) y pedidos enviados.

## Probar en tu computador

El navegador no deja leer `menu.json` si abres `index.html` con doble clic. Abre una terminal en esta carpeta y ejecuta:

```
python -m http.server 8000
```

Luego entra a http://localhost:8000
