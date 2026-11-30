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

## Novedades de la 2.1.3

- Fuera los textos de «versión para enseñar» y «demostración» de la app. El pie de Más solo dice «Jarquía» y la versión.
- La factura en régimen general se presenta como «Borrador sin validez fiscal»: la definitiva la emite un programa de facturación que cumpla Verifactu.
- La voz simulada para presentaciones se llama ahora «Modo presentación» (Más → Voz) y no se anuncia en pantalla.
- **Salir de la app** al final de Más, solo en la app de Android (APK). En la web instalada no aparece porque los navegadores no permiten que una página se cierre sola: se sale con el gesto o el botón de inicio del móvil. No hay «cerrar sesión» porque en esta fase no hay cuentas; llegará con las cuentas de la fase 2.

## Novedades de la 2.1.2 (pueblo de la finca)

- Al escribir el pueblo salen sugerencias con botones grandes: los 31 pueblos de la Axarquía y sus núcleos más conocidos (Torre del Mar, Caleta de Vélez, Maro…, con su municipio) primero, y después los 103 municipios de la provincia de Málaga.
- Corrector de erratas: «Benamargossa» → «¿Querías decir Benamargosa?». Sin tildes o en minúsculas lo reconoce igual y guarda el nombre bien escrito.
- Si el pueblo no está en la lista (una pedanía o un cortijo), pregunta dónde está la finca: en la Axarquía, en otra zona de Málaga, en otra provincia de Andalucía o fuera de Andalucía. Nunca bloquea.
- Las ayudas se cruzan por zona: comarca, provincia, Andalucía, España y Unión Europea. Una finca fuera de la Axarquía sigue recibiendo los avisos de las ayudas de su ámbito. Sin zona conocida, solo las de España y la UE.
- Inicio ya no pone «, Axarquía» detrás de cualquier pueblo: «Benamargosa, Axarquía», «Coín, Málaga» o solo «Écija».
- Todo funciona sin conexión; las listas van dentro de la app.

## Novedades de la 2.1.1 (pulido)

- Botones de un solo color en toda la app: ladrillo para la acción principal y borde ladrillo para la secundaria (antes se mezclaban verde y ladrillo). Lo seleccionado (cajas o kilos, finca, fruta) va igual.
- Tienda del cliente en móviles pequeños: los botones de más y menos ya no se salen de la tarjeta.
- El icono de «Pedido nuevo» ya no sale como un punto; «12 %» y «4 %» no se parten al final de línea; textos corregidos («1 pedido cerrado», «Guardar el pedido»).
- Vista previa al compartir el enlace por WhatsApp o redes (imagen con el logo y la foto del aguacate).
- Las fuentes se cargan antes (sin parpadeo en la primera visita) y la foto de la tienda pesa la mitad, a su tamaño original.

## Novedades de la 2.1 (ayudas)

- **Ayudas y subvenciones** (Más): europeas, nacionales, de la Junta y de la comarca, separadas en «Para tu explotación» y «Para cooperativas y consorcios». Cada una con su ficha en lenguaje llano: plazo, quién puede pedirla, cuánto, de dónde sale el dinero y enlace a la convocatoria oficial.
- **Aviso en Inicio** cuando hay una ayuda abierta que puede encajar con la finca (por ejemplo, LEADER si el pueblo está en la Axarquía). Deja de avisar cuando ya la has visto.
- El cruce con el perfil se hace en el móvil: el perfil no sale del teléfono. Sin conexión se ve la última lista guardada.
- La lista de la demo (`www/ayudas.json`) tiene cuatro convocatorias reales consultadas el 29/11/2026, todas con fondos europeos: LEADER de la Axarquía (abierta), solicitud única de la PAC (próxima), información sobre la PAC de la Comisión Europea (abierta, para organizaciones) y promoción AGRIP 2027 (próxima, para organizaciones). Hay que revisarla antes de cada demostración.
- La fase 2 (servidor que la actualiza cada día y manda avisos) está descrita en `docs/fase2-servidor-ayudas.md`.

## Novedades de la 2.0 («Arco y surco, simple»)

Una pantalla, una cosa: menos texto y botones más grandes, para que cualquiera la use a la primera.
- **Inicio**: el saludo, un botón enorme en forma de arco para apuntar la cosecha y **solo lo siguiente que toca** (por ejemplo, cobrar un pedido vencido, con su importe). Debajo, «Y 2 cosas más» lleva a Pedidos. Tocar la tarea abre ese pedido.
- **Pedidos**: una fila grande por pedido con el nombre, el estado en palabras y color y la cifra que importa. Al tocarla se abre con todo: artículos, compensación o IVA, entrega, cobro, botones de aceptar, entregar, cobrar, avisar por WhatsApp y **papeles y facturas**. Los terminados quedan recogidos abajo.
- **Cosecha** incluye ahora el almacén. **Vender** y la tienda del cliente siguen igual por dentro.
- **Más** pasa a la cabecera (botón «Más») y sus apartados están recogidos: cuentas, clientes, gestor, ver mejor, facturación, tu finca, voz y tus datos.
- Cuatro pestañas: Inicio, Cosecha, Pedidos y Vender.
- Identidad de la Axarquía: banda de ladrillo con la red de sebka de los alminares mudéjares, cenefa de azulejo azul, blanco y negro, hornacina de arco apuntado en botones e iconos, fondo de yeso. Logo nuevo: hornacina con hoja de aguacate (también en el icono instalado y en el APK).
- Seguridad: al recuperar una copia, el número de cada pedido solo puede ser un número (antes se aceptaba cualquier texto).
- Fotos reales en la bienvenida (aguacate con bancales y el mar) y en la portada de la tienda cuando el agricultor no ha puesto la suya (mangos en el árbol). Son de dominio público y provisionales hasta tener fotos propias de productores o el trabajo de un ilustrador; detalle en `www/fotos/CREDITOS.md`.

## Novedades de la 1.4 (identidad de la Axarquía)

- Paleta sacada del paisaje: pizarra de las laderas (cabecera y texto), aguacate, mango, teja, Mediterráneo y cal.
- Trama de sebka de los alminares mudéjares en la cabecera; paseros y alminar de ladrillo en las ilustraciones.
- Logo: hoja de aguacate sobre pizarra (también en el icono instalado y en el APK).
- Un color por fruta: almacén con barras de existencias, cuentas y precio de la caja en forma de etiqueta de fruta en la tienda.
- Títulos en Bricolage Grotesque (OFL, autoalojada); el texto sigue en Atkinson Hyperlegible.
- Desplegables con flecha propia y confirmación animada al apuntar (respeta «reducir movimiento»).

## Novedades de la 1.3 (lo aprendido de apps similares)

Basado en el estudio de Agroptima, CrowdFarming, Local Line, Choco, Plantix, WhatsApp Business y Agro Comercio Vivo:
- **Para hoy** en Inicio: lo que toca hacer (cobrar lo vencido, responder pedidos, entregar, mirar el banco) con un toque para ir; si no hay nada, «Tienes todo al día».
- **Estados con icono, color y palabra** en pedidos y cobros, y una barra de color a la izquierda de cada pedido.
- **Vista previa del mensaje de WhatsApp** en Vender, igual a lo que recibirán los clientes; el cierre de pedidos se guarda.
- **Tienda del agricultor** en la vista del cliente: foto de la finca, nombre y pueblo, «cogido esta semana», precio por caja y por kilo, y total fijo abajo con el botón de pedir.
- **Foto de la finca** (Más → Tu finca): se reduce en el propio móvil y se guarda solo ahí.
- **Bienvenida en tres pasos** con dibujos y **aviso de Sin conexión** (todo sigue guardándose en el móvil).

## Novedades de la 1.2 (diseño)

- Logo nuevo: hoja de aguacate en amarillo mango sobre verde (también en el icono instalado y en el APK).
- Inicio con el paisaje de bancales y pueblo blanco en la cabecera y las cifras clave encima.
- Fondo color cal, tarjetas blancas, iconos de línea propios para las acciones (la fruta solo representa fruta) y aviso de cobros vencidos en color tierra.
- Bienvenida ilustrada, interruptores en lugar de casillas, precios con coma decimal, miles agrupados y cifras con la letra redondeada de los títulos.
- Bordes de los campos con contraste suficiente para personas con baja visión. Probado con axe (WCAG 2.2 AA) en claro, oscuro, letra muy grande y alto contraste.

## Novedades de la 1.1

- **Ver mejor** (Más): letra Normal, Grande o Muy grande, más contraste y botón de altavoz que lee la pantalla en voz alta.
- **Cobros**: cada pedido entregado tiene su plazo (30 días a negocios, por ser fruta perecedera; al entregar a particulares), cobros parciales, «dice que ha pagado» hasta comprobarlo en el banco, aviso de cobros vencidos en Inicio y recordatorio por WhatsApp.
- **Papeles según el régimen de IVA** (Más → Facturación):
  - Régimen agrario: recibo de compensación del 12 % a negocios y justificante de venta a particulares (en este régimen no se hace factura).
  - Régimen general: factura con IVA del 4 %, numerada por serie y año. **En esta versión es un modelo para enseñar, no una factura válida**: la versión real la emitirá un programa de facturación que cumpla Verifactu.
  - El régimen de cada pedido queda fijado al aceptarlo: cambiar el ajuste no altera ventas pasadas.
- **Para tu gestor** (Más): resumen por mes o trimestre y archivo CSV (Excel en español) con documento, cliente, NIF, base, IVA o compensación, total, plazo y cobros.
- Clientes editables, con email, NIF y dirección para las facturas.

## Para la demostración

- Al abrirla por primera vez se puede empezar con la finca del agricultor (pone su nombre y su pueblo) o con la finca de ejemplo.
- En **Más → Voz**, «Voz de demostración» reproduce tres casos sin usar el micrófono: se entiende, hay dudas y no se entiende. Útil si hay ruido o no hay cobertura.
- Sin cobertura funciona todo menos el dictado, que lo hace el servicio de voz de Google o Apple.
- En **Más → Tus datos** se puede hacer copia, recuperarla, cargar el ejemplo o borrarlo todo.

## Comprobado

- En un navegador de móvil (390 px): todos los recorridos, modo oscuro y sin conexión (recarga sin red).
- Accesibilidad con axe (WCAG 2.2 AA) en todas las pantallas, con todos los apartados abiertos, en claro, oscuro, letra muy grande y alto contraste: sin fallos.
- Sin errores en la consola y sin ninguna petición a otros servidores.
- El APK se compila en GitHub Actions; la voz nativa de Android hay que probarla en un teléfono real la primera vez.

Fuentes Atkinson Hyperlegible y Bricolage Grotesque con licencia SIL Open Font License (`www/fonts/`).
