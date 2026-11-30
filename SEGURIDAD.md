# Seguridad de Jarquía

## Parte 1: versión para enseñar

**Dónde están los datos.** Todo lo que se apunta (cosecha, clientes, teléfonos, pedidos) se guarda solo en el almacenamiento del navegador o de la app en ese móvil. No hay servidor, cuentas ni base de datos en internet, así que no hay datos de nadie que se puedan filtrar desde fuera.

**Qué protege la app:**

| Medida | Cómo |
| --- | --- |
| Ninguna conexión a terceros | Política de seguridad de contenido (CSP) con `connect-src 'self'`; fuentes e iconos autoalojados; sin analítica, publicidad ni librerías externas |
| Nada de código inyectado | `script-src 'self'` sin scripts en línea en la web; todo texto del usuario pasa por `esc()` antes de entrar en el HTML (probado con `<img onerror>` en nombres y frases) |
| Sin estilos en línea | `style-src 'self'`: la página no admite estilos inyectados |
| Copias que no contaminan | Al recuperar una copia se valida su forma y se limpian textos, números y longitudes antes de usarla; el número de cada pedido solo puede ser un entero (se usa en atributos del HTML; probado, y la prueba falla si se quita la protección) |
| Límites de entrada | Longitud máxima en todos los campos y cantidades acotadas |
| Sin cobertura con seguridad | El modo sin conexión guarda en caché solo los archivos de la app, nunca datos del usuario, y solo del mismo origen |
| Enlaces externos | WhatsApp se abre con `rel="noopener noreferrer"` y la página no envía la dirección de origen (`referrer: no-referrer`) |
| Publicación | GitHub Pages con HTTPS; los flujos de GitHub Actions no guardan credenciales y usan versiones exactas de las dependencias (`npm ci` con lockfile, 0 vulnerabilidades conocidas al crearlo) |

**Datos fiscales y de cobro (1.1).** El NIF, la dirección y el IBAN del agricultor, y el NIF, email y dirección de sus clientes, se guardan también solo en el móvil. El archivo para el gestor lleva esos datos: se comparte desde el móvil y conviene mandarlo por un canal seguro. Las celdas del CSV que empiezan por `=`, `+`, `-` o `@` se neutralizan para que no se ejecuten como fórmulas al abrirlo en Excel.

**Pueblo y zona (2.1.2).** El pueblo escrito se escapa en la pregunta de zona y en las sugerencias, y una copia importada solo puede traer una de las cuatro zonas válidas. Las dos protecciones tienen su prueba, que falla si se quitan.

**Lista de ayudas (2.1).** Se trata como datos de fuera: solo enlaces https, texto escapado, identificadores y fechas con formato fijo, contacto enlazado solo si es un email válido, máximo 60 ayudas y fuera las caducadas. Cada protección tiene su prueba, y la prueba falla si se quita. El cruce con el perfil se hace en el móvil.

**Foto de la finca (1.3).** Se elige o se hace con la cámara, se reduce en el propio móvil a 960 px como JPEG y se guarda solo en el almacenamiento local. Al recuperar una copia solo se acepta si es una imagen JPEG válida y de tamaño limitado. Se recomienda no sacar personas ni matrículas en ella.

**Facturas.** En esta versión la factura es un modelo marcado como no válido. Un programa que emite facturas de verdad es un «sistema informático de facturación» sujeto a Verifactu (registro inalterable, huella encadenada, QR, envío a la AEAT y declaración responsable del fabricante). En la parte 2 se decide entre conectar un programa que ya cumpla o certificar Jarquía como tal.

**Qué no protege y hay que decir:**

- **Voz.** El dictado lo hace el servicio de voz del teléfono (Google o Apple): el audio sale del móvil hacia ellos. La app lo avisa la primera vez, no guarda el audio y siempre se puede escribir.
- **Móvil perdido o compartido.** Los datos no están cifrados dentro del navegador; los protege el bloqueo del teléfono. Recomendar siempre bloqueo con PIN o huella.
- **Copias de seguridad.** El archivo de copia lleva los datos de los clientes: hay que guardarlo en un sitio seguro y no mandarlo por chats.
- **APK de pruebas.** Está firmado con la clave de depuración y, solo dentro del APK, la CSP admite script en línea porque el puente de Capacitor se inyecta así. No es para distribuir a agricultores: para eso, la parte 3 con firma propia y Google Play.
- **Acciones de GitHub.** Están fijadas a su versión mayor; antes de la parte 2 conviene fijarlas a su commit exacto.

## Parte 2: lo que se exige antes de que la usen agricultores con datos reales

1. **Servidor en la UE**, a nombre de la empresa dueña de Jarquía, con la base de la plantilla C (sesiones seguras, CSRF, permisos por rol, registro de actividad, borrado por plazos).
2. **HTTPS en todo** con HSTS, y copias cifradas fuera del servidor con restauración probada.
3. **Entrar sin contraseñas que se olvidan:** llave del propio móvil (passkey) o código de un solo uso; sesiones que caducan; límite de intentos.
4. **Cada agricultor ve solo lo suyo.** El ayudante, solo lo que el titular le permita. Comprobado con pruebas que intentan leer datos de otro.
5. **Mínimo de datos:** nada de NIF de clientes salvo para documentos que lo exijan; borrado automático cuando acaba su plazo.
6. **Protección de datos:** Jarquía es encargado del tratamiento de los datos de los clientes de cada agricultor (contrato del art. 28 RGPD), con registro de actividades y aviso de privacidad.
7. **Revisión de seguridad** antes de abrir (skill `desarrollo-seguro-cliente`) y plan ante incidentes.
8. **Tiendas de apps** con cuentas de la empresa y firma propia (parte 3).
