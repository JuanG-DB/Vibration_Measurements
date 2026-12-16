# Medidas de vibraciones

Procesado de medidas de vibraciones tomadas a bordo durante subidas de vueltas del motor (de mínimas a máximas RPM): lectura de archivos UNV, RPM con tacómetro o estimada a partir de las vibraciones, order tracking, espectros, mapas de color, edición de curvas e informe en Word o PDF (plantilla VULKAN o formato propio).

Todo el cálculo se hace en el navegador: las medidas no salen del ordenador.

## Publicar en GitHub Pages

1. Crea un repositorio (por ejemplo, `medidas-vibraciones`) y sube **todo el contenido de esta carpeta**: `index.html`, `manifest.webmanifest`, `sw.js`, `README.md`, `CHANGELOG.md` y la carpeta `icons`.
2. En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)` → **Save**.
3. A los pocos minutos el programa estará en `https://<tu-usuario>.github.io/medidas-vibraciones/`.

## Instalarlo como aplicación de escritorio

Abre la dirección de GitHub Pages en **Edge** o **Chrome** y:

- **Edge:** menú «…» → Aplicaciones → **Instalar este sitio como una aplicación**.
- **Chrome:** icono de instalar en la barra de direcciones (o menú ⋮ → Transmitir, guardar y compartir → **Instalar página como aplicación**).

La aplicación se abre en su propia ventana, con su icono en el escritorio y en el menú Inicio, y funciona sin conexión una vez abierta por primera vez. Al publicar una versión nueva en GitHub, la aplicación la descarga la siguiente vez que se abre con conexión (si no aparece, cierra y vuelve a abrir la aplicación).

Instalada, la aplicación queda asociada a los archivos **.medvib** (proyectos) y **.unv**: «Abrir con → Medidas de vibraciones» los carga directamente. La primera vez, Windows o el navegador pueden pedir permiso.

## Ventajas frente al artifact de Claude

- **Guardar** sobrescribe el proyecto abierto y los diálogos de abrir y guardar son los de Windows.
- **PDF (imprimir)** funciona: elige «Guardar como PDF» en el diálogo de impresión.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | El programa completo (incluye la plantilla Word de VULKAN y el código de cálculo). |
| `manifest.webmanifest` | Nombre, iconos y tipos de archivo de la aplicación instalada. |
| `sw.js` | Funcionamiento sin conexión. |
| `icons/` | Iconos de la aplicación. |

## Actualizar

Sustituye `index.html` por la versión nueva y sube el cambio. Si cambian los iconos, cambia también su nombre (y en `manifest.webmanifest` y `sw.js`): los navegadores guardan los iconos antiguos mientras el nombre no cambia.
