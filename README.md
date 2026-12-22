# Sitio del AWS User Group La Paz

Página de una sola pantalla larga, hecha con Next.js y React. Se exporta como sitio estático: no necesita servidor.

## Uso

```bash
npm ci --ignore-scripts
npm run dev                                                # http://localhost:3000
NEXT_PUBLIC_SITE_URL=https://tu-dominio npm run build      # genera /out
```

`NEXT_PUBLIC_SITE_URL` define la dirección en la tarjeta para redes, `robots.txt` y `sitemap.xml`. La compilación descarga las tipografías de Google Fonts y las deja dentro del sitio.

## Qué editar

- `datos/contenido.ts`: próximos eventos, enlaces, temas, formas de participar y preguntas. Un evento deja de mostrarse como próximo cuando pasa su hora de fin.
- `datos/encuentros.json`: historial. Con `"afiche": true` y `public/img/encuentros/<id>.webp` (880 × 495) el evento aparece en la galería.
- `datos/simbolos.ts`: colores e iconos propios.
- `app/globals.css`: estilos.

## Imágenes

Los afiches de encuentros vienen del Meetup del grupo. Las ilustraciones son originales y se regeneran con `npm run imagenes`:

- `herramientas/generar-montana.mjs` descarga la elevación real del Illimani (Terrain Tiles, Registry of Open Data on AWS) y produce las líneas de la portada, el relieve y la cuadrícula del cierre.
- `herramientas/generar-ciudad.mjs` dibuja las laderas de La Paz sobre ese relieve.

## Publicación en el servidor del laboratorio

```bash
bash despliegue/construir.sh                 # compila con la dirección pública
sudo bash despliegue/instalar.sh             # instala, abre el puerto 10000 y registra en Telegram
sudo bash despliegue/instalar.sh cerrar      # la quita de internet
```

Después se maneja desde el bot con `/encender_landing` y `/apagar_landing`. Solo está en línea mientras el servidor está encendido, y las visitas no evitan el autoapagado. `servidor.py` envía `noindex` porque la dirección es provisional.

## Marca

Los bloques se inspiran en la identidad de AWS de diciembre de 2026, con símbolos propios. `public/img/aws.svg` es el logo oficial tomado de aws.amazon.com, sin alterar. Antes de publicar, conviene validar logo, nombre, colores y dominio con el programa AWS User Groups: las [normas de marca](https://aws.amazon.com/trademark-guidelines) restringen imitar el aspecto de los sitios de AWS y usar "AWS" en nombres y dominios.

## Dependencias

Versiones exactas, sin scripts de instalación y con al menos 7 días publicadas (`.npmrc`). `sharp` llega con Next y solo se usa para generar las imágenes.
