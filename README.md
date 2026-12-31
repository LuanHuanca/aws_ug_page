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

- `componentes/Marco.tsx`: menú y pie. El menú enlaza solo páginas, no secciones del inicio. `public/personas/` redirige la dirección antigua a `/speakers/`.
- `datos/contenido.ts`: enlaces, cifras del grupo (`METRICAS`, tomadas de Meetup; se actualizan a mano), temas, formas de participar y preguntas.
- `datos/recorrido.ts`: cabinas y paradas del teleférico. La ventana de cada cabina muestra `public/img/cabinas/*.webp` (256 × 224, recorte del afiche). El dibujo de cada parada está en `componentes/Estaciones.tsx`.
- `datos/encuentros.json`: tarjetas de `/encuentros/`. Con `"afiche": true` se usa `public/img/encuentros/<id>.webp` (640 × 360); sin él, la tarjeta muestra símbolos de la marca.
- `datos/personas.ts`: líderes (en el inicio) y speakers (en `/speakers/`), con cargos y charlas según Meetup. La foto de cada líder va en `public/img/retratos/<id>.webp` (cuadrada, hasta 440 px; foto real de su perfil o de un afiche de Meetup, nunca generada con IA) y sus botones de LinkedIn y GitHub salen de `redes`; la tarjeta está en `componentes/Lideres.tsx` y `componentes/Carrusel.tsx` la desliza en celular y tablet. La foto de cada speaker va en `public/img/personas/<id>.webp` (256 × 256, recorte del afiche o del perfil de Meetup); con `sinFoto: true`, la tarjeta muestra un símbolo.
- Movimiento: con «reducir movimiento» activado en el dispositivo, los adornos siguen animados pero más lentos (final de `app/globals.css` y `componentes/Cubos.tsx`).
- `datos/simbolos.ts`: colores e iconos propios.
- `app/globals.css`: estilos.

## Imágenes

`public/img/micro.webp` es el dibujo del micro aportado por el grupo, sin fondo; `componentes/Micro.tsx` le añade la bandera y hace girar los aros.

Los afiches de encuentros vienen del Meetup del grupo. Las ilustraciones son originales y se regeneran con `npm run imagenes`:

- `herramientas/generar-montana.mjs` descarga la elevación real del Illimani (Terrain Tiles, Registry of Open Data on AWS) y produce el relieve y la cuadrícula del cierre.
- `herramientas/generar-ciudad.mjs` dibuja las casas de La Paz sobre ese relieve: la imagen de la portada (`illimani-*`) y la escena del recorrido, apaisada y para celular (`recorrido-*`).

## Publicación en AWS Amplify (Gen 3)

[`amplify.jsonc`](https://docs.aws.amazon.com/amplify/latest/userguide/yml-specification-syntax.html) define la instalación, la compilación y la carpeta `out`; tiene prioridad sobre lo escrito en la consola. Amplify compila con Node.js 24.

1. En la consola de Amplify, elegir GitHub, el repositorio y la rama `main`.
2. Antes de crear la aplicación, añadir la variable `NEXT_PUBLIC_SITE_URL=https://aws-ug-page.amplify.app`.
3. **Create and deploy**. Se publica de inmediato en una dirección abierta a cualquiera.
4. Si Amplify asigna otra dirección, o al poner un dominio propio, corregir la variable y volver a desplegar.

Un sitio estático no admite cabeceras propias, así que no se aplican las de `servidor.py` (tampoco `noindex`: los buscadores podrán indexarlo), y Amplify no usa `404.html`.

## Publicación en el servidor del laboratorio

```bash
bash despliegue/construir.sh                 # compila con la dirección pública
sudo bash despliegue/instalar.sh             # instala, abre el puerto 10000 y registra en Telegram
sudo bash despliegue/instalar.sh cerrar      # la quita de internet
```

Para publicar cambios basta con hacer el commit, ejecutar `construir.sh` y tocar **Actualizar** en la sección Proyectos del panel. `instalar.sh` solo hace falta la primera vez o si cambian `servidor.py` o `landing.service`.

Después se maneja desde el bot con `/encender_landing` y `/apagar_landing`. Solo está en línea mientras el servidor está encendido, y las visitas no evitan el autoapagado. `servidor.py` envía `noindex` porque la dirección es provisional.

## Marca

Los bloques se inspiran en la identidad de AWS de diciembre de 2026, con símbolos propios. `public/img/aws.svg` es el logo oficial tomado de aws.amazon.com, sin alterar. Antes de publicar, conviene validar logo, nombre, colores y dominio con el programa AWS User Groups: las [normas de marca](https://aws.amazon.com/trademark-guidelines) restringen imitar el aspecto de los sitios de AWS y usar "AWS" en nombres y dominios.

## Dependencias

Versiones exactas, sin scripts de instalación y con al menos 7 días publicadas (`.npmrc`). `sharp` llega con Next y solo se usa para generar las imágenes.
