# cimientodigital.cl

Sitio web de cimientodigital.cl. Es una réplica del frontend de, hecho con Next.js y exportado como archivos estáticos.

## Desarrollo

Desde `frontend/`: `npm ci`, `npm run dev -- --port 3018` y `npm run build`. El resultado queda en `frontend/out/`.

## Publicación

| Rama | Destino |
| --- | --- |
| main | https://cimientodigital.cl/ |
| preview | https://preview.cimientodigital.cl/ |

Cada push a esas ramas inicia GitHub Actions, que compila y publica por FTPS. Antes del primer despliegue hace falta:

1. Una cuenta FTPS con la raíz en la carpeta principal del hosting. El script trabaja solo en `public_html` o `preview.cimientodigital.cl`.
2. Un archivo `.ir-target` en esa carpeta con el dominio esperado.
3. Los secretos `DEPLOY_USER` y `DEPLOY_PASSWORD` en el entorno `main` o `preview` de GitHub.
4. El secreto `CONTACT_EMAIL`, con el correo que recibe los mensajes del formulario. No va en el código porque el repositorio es público.

## Contacto

`/contacto/` envía el formulario a `frontend/public/contacto/enviar.php`, que usa `mail()` del hosting. `next dev` no ejecuta PHP: para probar el envío hay que compilar y servir `frontend/out/` con PHP.

## Logo

`frontend/public/` tiene `logo.svg`, `logo-blanco.svg` (para fondos oscuros), `logo.png`, `icono-app.png` y `perfil-redes.png` (foto de perfil). Los íconos del navegador están en `frontend/app/`: `icon.svg`, `favicon.ico` y `apple-icon.png` (iPhone).

A diferencia del original, no usa una aplicación Node en el hosting ni comprueba `/health`.

## Acceso de usuarios

`/login` apunta a la API de innovacionradical.cl, pero todavía no funciona desde este dominio. La API solo acepta los orígenes de `ALLOWED_ORIGINS` y su cookie de sesión es `SameSite=Lax`, por lo que el navegador no la envía desde otro dominio. Hace falta publicar la API en un subdominio propio, por ejemplo `backend.cimientodigital.cl`, permitir ahí este origen y compilar con `NEXT_PUBLIC_API_URL` apuntando a esa dirección.
