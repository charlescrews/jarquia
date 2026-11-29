# Fase 2: el servidor de ayudas

Objetivo: que Jarquía revise cada día las ayudas agrarias que salen (europeas, nacionales, de la Junta, de la Diputación, de la comarca y de los ayuntamientos) y avise al agricultor cuando una le puede encajar.

En la versión 2.1 la app ya lee la lista de `www/ayudas.json`, la valida, quita las caducadas y la cruza con el perfil **en el propio móvil**. La fase 2 sustituye la lista hecha a mano por una que se genera sola, con el mismo formato.

## Fuentes

| Fuente | Qué aporta | Cómo se lee |
|---|---|---|
| Base de Datos Nacional de Subvenciones (infosubvenciones.es) | Todas las convocatorias de todas las administraciones españolas, incluidas las de fondos europeos que gestionan la Junta o el Ministerio (PAC, FEADER) | Interfaz API-REST pública en JSON |
| BOJA | Detalle y plazos de la Junta de Andalucía | Datos abiertos: listado anual de disposiciones con organismo, fecha y enlace |
| Grupo de Desarrollo Rural de la Axarquía | Líneas LEADER de la comarca y sus cambios de plazo | Su web y su correo; revisión manual mientras no haya otra vía |
| Comisión Europea (portal de financiación y agencia REA) | Convocatorias europeas directas, sobre todo para cooperativas y consorcios (promoción AGRIP, información sobre la PAC) | Comprobar al empezar si su buscador público ofrece un acceso automático; si no, revisión semanal |

## Cómo funciona

1. **Cada día**, un proceso programado descarga las convocatorias nuevas y modificadas.
2. **Filtro**: sector agrario, ámbito (Axarquía, Málaga, Andalucía, España, UE), beneficiarios (agricultor, cooperativa, consorcio) y plazo abierto o anunciado.
3. **Resumen en lenguaje llano** con IA: qué es, quién puede pedirla, cuánto y hasta cuándo, más el origen del dinero y el enlace oficial. La clave del servicio de IA va solo en `.env`.
4. **Revisión humana** antes de publicar (al principio, todas). Lo hace una persona de Jarquía o del consorcio desde un panel sencillo.
5. **Publicación** de `ayudas.json` con el mismo formato que hoy.
6. **Avisos**: notificación push por temas (por ejemplo «axarquia», «organizaciones»), sin datos personales en el servidor. El móvil decide si la ayuda encaja con su perfil y enseña el aviso.

Primer paso sin servidor propio: una tarea programada de GitHub Actions puede generar `ayudas.json` y publicarlo en GitHub Pages, porque la app ya lo lee del mismo sitio. El servidor hace falta para las notificaciones push (Web Push para la web y Firebase Cloud Messaging para el APK) y para el panel de revisión.

## Reglas

- Nunca decir «te corresponde»: «puede encajarte; confírmalo con tu gestor, tu cooperativa o el organismo».
- Siempre el enlace a la convocatoria oficial y la fecha de la fuente.
- Se quitan solas las ayudas caducadas (ya lo hace la app).
- Jarquía avisa; no tramita. Si más adelante una gestoría o cooperativa tramita las solicitudes, va con su propio acuerdo.
- Privacidad: el perfil del agricultor no sale del móvil. El servidor solo guarda la suscripción a los avisos por tema.

## Seguridad (ya en la 2.1, cada una con su prueba que falla si se quita)

- Solo enlaces `https:`; un `javascript:` o `data:` no llega a la pantalla.
- Todo el texto se escapa antes de pintarlo.
- Identificadores y fechas con formato fijo; el contacto solo se enlaza si es un email válido.
- Lista limitada a 60 ayudas y textos con longitud máxima.

## Decisiones pendientes

- Quién revisa los avisos (Jarquía, el consorcio o una cooperativa).
- Dónde va el servidor y su coste mensual.
- Si se ofrece tramitar ayudas con un socio (gestoría o cooperativa) y en qué condiciones.
