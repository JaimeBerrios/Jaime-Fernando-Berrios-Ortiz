# Jaime Berrios · Portafolio profesional

Sitio personal construido con React, Vite y CSS propio. Incluye perfil, proyectos filtrables, servicios, experiencia, notas técnicas y contacto. No utiliza Bootstrap ni bibliotecas de la plantilla anterior.

## Desarrollo

Requiere Node.js 22.12 o posterior.

```sh
npm install
npm run dev
```

## Compilar y revisar

```sh
npm run build
npm run check
npm run preview
```

La compilación genera `dist/` con HTML prerenderizado para cada página, metadatos, sitemap, URLs por directorio y alias `.html`. React añade los filtros, el menú móvil y los estados del formulario. Las páginas siguen siendo legibles sin JavaScript.

## Contenido y diseño

- `src/data.js`: perfil, servicios, proyectos y trayectoria.
- `src/pages.json`: texto de las páginas de servicios y artículos.
- `src/App.jsx`: componentes de las páginas e interacciones.
- `src/styles.css`: identidad visual y adaptación a pantallas.
- `src/Icon.jsx`: iconos SVG propios.
- `public/`: fotografía personal, CV, favicon y formulario PHP.

El artículo sobre el congreso permanece como borrador, con `noindex` y fuera del índice de notas y del sitemap, porque su contenido original está pendiente de completar.

## Publicación

Publicar solamente el contenido de `dist/`. En Apache/PHP funciona el formulario mediante `public/forms/contact.php` y la función `mail()` del servidor. Configurar el servicio de correo del alojamiento y comprobar un envío real después de desplegar. Vite y el alojamiento puramente estático no ejecutan PHP; en esos entornos se ofrecen también enlaces de correo y LinkedIn, y el formulario muestra un error si el envío falla. No se ha probado la entrega de correos en producción.

El servidor debe servir `index.html` en los directorios y utilizar `404.html` para rutas inexistentes. Se incluye `.htaccess` para Apache; en otros proveedores configurar el documento 404 equivalente. No redirigir todas las rutas desconocidas a la página de inicio.

## Copia local de la migración

Los archivos anteriores se conservaron en `.migration-backup/` antes de reemplazarlos. Esta carpeta está ignorada por Git, bloqueada en Vite y no forma parte de la compilación. No contiene dependencias de la nueva aplicación. El historial de Git se conserva.
