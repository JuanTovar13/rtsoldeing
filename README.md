# rtsoldeing

Rediseño de la página web de RT Soluciones de Ingeniería SAS ([rtsoldeing.com](https://rtsoldeing.com/)), pensado
para reemplazar la página actual en WordPress/Divi. Es un sitio estático, sin servidor, que se puede publicar en Vercel
igual que RT Link.

## Uso

```bash
npm install
npm run dev      # desarrollo en http://localhost:5173
npm run build    # compilación para producción en /dist
```

## Qué cambiar sin tocar el diseño

Todo está en [`src/config.js`](src/config.js):

- `RTLINK_URL`: la dirección pública de RT Link. Todos los botones «Solicitar servicio» abren `RTLINK_URL/#/solicitud`.
- `CORREO`: el correo de contacto, y `SEDES`: los números de WhatsApp de Bogotá y Cali.
- `CLIENTES`: los logos de clientes. Pon los archivos en `public/img/clientes/`. Mientras la lista esté vacía, la
  sección no se muestra.

Los textos de las secciones (servicios, nosotros, garantía, SST, contacto) están en [`index.html`](index.html).

## Secciones

Inicio · Servicios · Solicitud en línea (RT Link) · Nosotros (misión, visión, historia y valores) · Garantía ·
SST · Clientes · Contacto (sedes de Bogotá y Cali), con un botón flotante de WhatsApp.

## Publicación (cuando se apruebe)

1. Importar este repositorio en Vercel (Framework: Vite). Vercel publica cada cambio que se sube a `main`.
2. En Vercel, agregar el dominio `rtsoldeing.com` y `www.rtsoldeing.com`.
3. Donde se administra el DNS del dominio, cambiar **solo** los registros web (`A` de `@` y `CNAME` de `www`) a los que
   indique Vercel. **No tocar los registros `MX`** para que el correo `@rtsoldeing.com` siga funcionando.

## Imágenes y video

Las imágenes van en WebP y el video está comprimido (H.264, `faststart`) para que la página cargue rápido en el celular.
Al cambiar una foto, conviene pasarla a WebP de unos 1600 px de ancho como máximo. Los originales están en la carpeta
`datos` fuera del repositorio.

`public/og-image.jpg` es la imagen que aparece al compartir el enlace por WhatsApp o redes. `favicon-32.png`,
`apple-touch-icon.png` e `icon-512.png` son los íconos de la pestaña y del celular.
