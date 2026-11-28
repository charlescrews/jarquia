# Jarquía · app para enseñar en directo (parte 1)

App para productores de fruta subtropical de la Axarquía: apuntar la cosecha (hablando o escribiendo), vender a sus propios clientes por WhatsApp y tener los papeles hechos (recibo de compensación del 12 %, documento de transporte y aviso de contrato desde 1.000 €).

Esta es la **versión para enseñar**: todo se guarda en el propio móvil y no hay servidor. La versión con cuentas (parte 2) vendrá después de probarla con agricultores.

## Qué hay en la carpeta

| Ruta | Qué es |
| --- | --- |
| `www/` | La app: `index.html`, `app.js`, `app.css`, el modo sin cobertura (`sw.js`), el manifiesto para instalarla, iconos y fuentes |
| `.github/workflows/pages.yml` | Publica `www/` en GitHub Pages con HTTPS cada vez que cambia |
| `.github/workflows/android.yml` | Genera el APK de Android y lo deja en «Releases» del repositorio |
| `package.json`, `package-lock.json`, `capacitor.config.json` | Lo necesario para el APK (Capacitor 7, con versiones exactas) |
| `resources/` | Iconos para Android |
| `SEGURIDAD.md` | Qué protege esta versión, qué no, y qué exige la parte 2 |

## Publicarla (una vez)

1. Crear en GitHub un repositorio nuevo, por ejemplo `jarquia`.
   - Con una cuenta gratuita, GitHub Pages solo publica repositorios **públicos**. Con GitHub Pro el repositorio puede ser privado.
   - El código de una app web lo puede ver cualquiera que la abra, así que en esta parte no hay nada secreto en él: ni claves ni datos de nadie.
2. Subir esta carpeta tal cual:
   ```bash
   cd jarquia-app
   git init -b main
   git add .
   git commit -m "Jarquía, versión para enseñar"
   git remote add origin https://github.com/USUARIO/jarquia.git
   git push -u origin main
   ```
3. En el repositorio: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. En **Actions** se ejecutan los dos flujos. Al terminar:
   - La app queda en `https://USUARIO.github.io/jarquia/`.
   - El APK queda en **Releases** como `jarquia.apk`.

Con un dominio propio más adelante (por ejemplo `jarquia.es`), se añade en **Settings → Pages → Custom domain** y se activa «Enforce HTTPS».

## Instalarla en el móvil

**Android, desde el navegador:** abrir la dirección en Chrome → aparece «Instalar aplicación» (o menú ⋮ → «Instalar aplicación»). Queda con su icono y se abre a pantalla completa.

**Android, con el APK:** abrir en el móvil la página de Releases y descargar `jarquia.apk`. Android pedirá permitir «instalar aplicaciones desconocidas» al navegador. Es un APK de pruebas: Play Protect puede avisar porque no viene de Google Play.

**iPhone:** abrir la dirección en **Safari** → botón Compartir → «Añadir a pantalla de inicio». Si el dictado de la app no funciona en el iPhone, el micrófono del propio teclado sirve en el cuadro «o escríbelo».

## Para la demostración

- Al abrirla por primera vez se puede empezar con la finca del agricultor (pone su nombre y su pueblo) o con la finca de ejemplo.
- En **Más → Voz**, «Voz de demostración» reproduce tres casos sin usar el micrófono: se entiende, hay dudas y no se entiende. Útil si hay ruido o no hay cobertura.
- Sin cobertura funciona todo menos el dictado, que lo hace el servicio de voz de Google o Apple.
- En **Más → Tus datos** se puede hacer copia, recuperarla, cargar el ejemplo o borrarlo todo.

## Comprobado

- En un navegador de móvil (390 px): todos los recorridos, modo oscuro y sin conexión (recarga sin red).
- Accesibilidad con axe (WCAG 2.2 AA) en todas las pantallas: sin fallos.
- Sin errores en la consola y sin ninguna petición a otros servidores.
- El APK se compila en GitHub Actions; la voz nativa de Android hay que probarla en un teléfono real la primera vez.

Fuentes Atkinson Hyperlegible y Fredoka con licencia SIL Open Font License (`www/fonts/`).
