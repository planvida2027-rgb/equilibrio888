# Equilibrio 8-8-8 v1.5.0 — Guía de uso

## Novedades 1.5.0 — Tareas de varios días y «Mis 3 de hoy» automáticas

**Tareas de varios días (🔁).** Al crear o editar una tarea, en **📅 Días en que se hace** eliges los días de su semana (L M Mi J V S D, o «L a V»). Si es algo que se repite, marca **Repetir cada semana hasta** una fecha (botón «fin de mes»). Es **una sola tarea**: ya no tienes que volver a capturarla cada semana.
- Cada día se marca por separado: con los botones de día (L, Mi, J…) en Hoy y en Plan del mes, desde el calendario o con el ✓ (marca el día de hoy). Los días que faltan aparecen con borde punteado.
- La tarea se completa sola al cumplir **todos** sus días. Su avance cuenta proporcional: 3 de 15 días = 20 % de esa tarea para la actividad y la meta.
- El **tiempo estimado** es el total de la tarea.
- Calendario (Semana y Día): la tarea aparece en la franja «Todo el día» en cada día que le toca; tocarla marca o desmarca ese día.
- En Plan del mes la tarjeta aparece en cada semana que abarca, con sus días.
- Si una tarea es de un solo día, también puedes marcar solo ese día: así sabes exactamente cuándo la harás.

**🎯 Mis 3 de hoy automáticas.** Si no las eliges, cada día se proponen solas con lo planeado para ese día:
1. las tareas 🔁 que te tocan ese día,
2. tus ⭐ prioridades de la semana,
3. las demás tareas de la semana por prioridad (A, B, D).

Cambian solas de un día a otro. Si las eliges tú con **Cambiar**, se respetan ese día; con **volver a automático** regresan a la propuesta. En el selector aparece primero el grupo **📅 Le toca hoy**.

También se ajustaron el cierre del día, la revisión semanal, los recordatorios, el reporte PDF y la exportación a Excel (columnas *Días* y *Días cumplidos*). En la revisión, las tareas 🔁 que siguen la próxima semana continúan solas y no se preguntan.

**Archivos a subir para actualizar desde 1.4.0:** `index.html`, `sw.js`, `app.js`, `hoy.js`, `anual.js`, `calendario.js`, `plan.js`, `recordatorios.js`, `reporte.js`, `io.js` y `ajustes.js`. **No subas `config.js`.** Si todavía no subiste la 1.4.0, sube también lo de esa versión (incluye `plan.js`, que ya va en este paquete).

---

## Novedades 1.4.0 — Hábitos de planeación (para cumplir las metas)

1. **🗓 Revisión semanal guiada (15 min, 5 pasos).** Sábado o domingo revisa la semana que termina y planea la siguiente; de lunes a viernes revisa la semana anterior.
   1. *Logros*: tareas terminadas, horas de Trabajo y Servicio por día, % de hábitos y cuánto subió cada meta.
   2. *Pendientes*: por cada tarea sin terminar eliges pasarla a la nueva semana, dejarla sin semana, marcarla hecha o descartarla.
   3. *En riesgo*: actividades vencidas (se ponen al día ahí mismo) y las que van 15 puntos o más abajo de lo esperado.
   4. *Prioridades*: eliges las 3 tareas más importantes de la semana; aparecen con ⭐ en Hoy.
   5. *Cierre*: balance 8-8-8, valor de tus indicadores, «¿qué aprendí?» y «¿qué haré distinto?»; opción de descargar el reporte PDF de la semana.
   Se abre desde el aviso azul en **Hoy** (sáb–mar mientras no la hagas), **＋ Crear** o **Plan del mes**.
2. **🧹 Poner al día mi plan.** En Plan anual, si hay actividades vencidas aparece «Poner al día mi plan»: en una sola ventana marcas cada una como terminada, le das nueva fecha o la cancelas (se archiva con nota).
3. **📏 Indicador numérico por meta.** En «Editar meta» puedes definir qué mides (peso, ahorro, estudios entregados…), unidad, valor inicial y meta. En el detalle de la meta registras valores, ves la gráfica y el % del camino. Con «Avance: Por su indicador numérico» el avance de la meta sale del número. También aparece en las tarjetas de metas y en el reporte PDF.
4. **🎯 Mis 3 de hoy + 🌙 Cerrar mi día.** Arriba de Hoy eliges las 3 tareas del día (primero salen tus ⭐ prioridades), las marcas y arrancas el cronómetro con ▶. Con «🌙 Cerrar mi día» repasas tus 3, otras tareas y hábitos, llenas huecos de tiempo con tu plan y anotas energía (😫–😄), qué salió bien y qué mejoras mañana. Después de las 7 pm aparece el recordatorio.
5. **Recordatorios renovados**: el de la mañana pide elegir tus 3 de hoy, el de la noche es «Cierra tu día» y el del lunes es «Haz tu revisión semanal». (Si los descargaste para Google Calendar, vuelve a descargarlos para tener los textos nuevos.)

**Archivos a subir para actualizar (desde 1.3.x):** `index.html`, `sw.js`, `app.js`, `hoy.js`, `anual.js`, `recordatorios.js`, `reporte.js` y el **nuevo** `plan.js`. **No subas `config.js`.**

## Novedades 1.3.3 — Actividades sin tareas ya no se completan solas

Antes, una actividad **sin tareas ni semanas marcadas**, en modo **Automático**, calculaba su avance por tiempo transcurrido: el día de su fecha de fin llegaba al 100 % y quedaba **Completada**, aunque no la hubieras terminado. Ahora:
- Su avance por tiempo llega **como máximo a 99 %**.
- Al pasar la fecha de fin queda **Retrasada** y aparece en «Requieren atención».
- Al abrirla aparece el aviso **«El periodo de esta actividad terminó. ¿La terminaste?»** con tres botones:
  - **✓ Sí, marcarla completada**: queda en 100 %.
  - **＋ Agregar una tarea**: desde ese momento el avance se calcula por tareas.
  - **📅 Cambiar la fecha de fin**.
- Mientras no tenga tareas, su detalle avisa que el avance se calcula por tiempo.
- Si eliges a propósito **«Por tiempo transcurrido»** (útil para actividades permanentes, como la administrativa), se completa sola al terminar su periodo, como antes.
- El reporte ejecutivo aplica la misma regla.

Al actualizar, algunas actividades importadas que tenías como «Completada» por tiempo pueden aparecer **Retrasadas**: ábrelas y confírmalas con un clic.

**Para actualizar desde 1.3.2:** sube a GitHub (planvida2027-rgb → `equilibrio888`), en un solo commit: `app.js`, `anual.js`, `reporte.js` y `sw.js`. **No subas `config.js`.** Debe decir **v1.3.3**.

---


## Novedades 1.3.2 — Tareas terminadas bien visibles

- **Hoy → Tareas de esta semana:** cada tarea terminada se ve con **fondo verde**, ✓ y «Terminada el (fecha)», con sus minutos reales. Arriba hay una barra con **«N de M terminadas»**. Tocar el ✓ de nuevo reabre la tarea, y aparece un aviso de qué pasó.
- **Plan del mes** (Semanas y Lista): las tarjetas terminadas quedan en verde, con la fecha.
- **Calendario:** los registros de una tarea terminada muestran **✓** antes del título, en Día, Semana y Mes.
- **Editor del registro:** la casilla muestra el **estado real** de la tarea.
  - Si ya está terminada, aparece marcada con «✓ Tarea terminada el (fecha)».
  - Si la desmarcas y guardas, la tarea se reabre.
  - Si no está terminada, dice «Marcar la tarea como terminada».

**Para actualizar desde 1.3.1:** sube a GitHub (planvida2027-rgb → `equilibrio888`), en un solo commit: `index.html`, `app.js`, `hoy.js`, `anual.js`, `calendario.js` y `sw.js`. **No subas `config.js`.** Debe decir **v1.3.2**.

---


## Novedades 1.3.1 — Cronómetro por tarea

En **Hoy → ⏱ Cronómetro**:
- Nuevo selector **Tarea (opcional)**. Muestra tus tareas pendientes agrupadas en *Esta semana*, *Este mes* y *Meses anteriores*, con su prioridad (A, B, D, E), y se filtra por la actividad que elijas.
- Al elegir una tarea, la app llena sola el **título**, la **actividad** y la **parte del 8-8-8**.
- En **Tareas de esta semana**, cada tarea pendiente tiene un botón **▶** que inicia el cronómetro en esa tarea con un toque. Si ya había uno corriendo, te pregunta si lo detienes y registras.
- Mientras corre, se ve la tarea y la casilla **Marcar la tarea como terminada al detener**.
- Al detenerlo, el registro queda ligado a la tarea, el tiempo se **suma al tiempo real** de la tarea y, si marcaste la casilla, la tarea queda **terminada**: el avance de la actividad y de la meta sube solo.

**Para actualizar desde 1.3.0:** sube a GitHub (planvida2027-rgb → `equilibrio888`), en un solo commit: `hoy.js`, `app.js` y `sw.js`. **No subas `config.js`.** Debe decir **v1.3.1**. Si aún no subiste la 1.3.0, sube primero el contenido completo de `Actualizar-v1.3.0.zip` y después estos tres.

---


## Novedades 1.3.0 — Reporte ejecutivo en PDF (avance vs lo realizado)

Botón **📄 Reporte ejecutivo** en **Plan anual** y en **Ajustes**, y **📄 Reporte de esta meta** dentro de cada meta.

**Al generarlo eliges:**
- **Periodo:** esta semana, este mes, mes anterior, trimestre, año u otras fechas.
- **Metas:** todas o solo las que marques (por ejemplo, solo tu plan de trabajo para presentarlo, sin tus metas personales). También puedes incluir las actividades sin meta.
- **Secciones:** activas o quitas cada una.
- **Elaboró**, **Dirigido a** y **Comentarios / acuerdos**. La app recuerda tu última selección.

**Contenido del PDF (tamaño carta):**
1. **Resumen ejecutivo** con semáforo: avance de metas vs esperado, avance ganado en el periodo, tareas planeadas vs hechas, actividades completadas y retrasadas, equilibrio 8-8-8 y hábitos. Incluye **Logros**, **Alertas** y **Foco del siguiente periodo**, que la app redacta sola.
2. **Rueda de la vida** con el avance por área.
3. **Evolución planeado vs real**: gráfica semana por semana.
4. **Detalle por meta**: avance real, esperado y al inicio del periodo; indicador; tabla de actividades con fechas, % real, % esperado, **desviación**, tareas, horas y estado.
5. **Tareas terminadas** en el periodo, con fecha.
6. **Tiempo 8-8-8**: horas por semana, y lo registrado contra lo planeado en tus bloques.
7. **Hábitos**: días cumplidos y % de cada uno.
8. **Riesgos y próximos pasos**: retrasadas, desviadas (15 puntos o más abajo de lo esperado), entregas de los próximos 30 días y tareas A pendientes.
9. **Comentarios y firma** (elaboró / recibió).

**Semáforo:** verde = conforme a lo planeado; ámbar = atención; rojo = requiere acción. Desviación = avance real menos avance esperado por fechas (verde a partir de −5, rojo por debajo de −15).

**Cómo se calcula lo histórico:** la app reconstruye cuánto llevabas en cada fecha con el **mes** y la **fecha en que terminaste** cada tarea, las **semanas marcadas como realizadas** y el tiempo transcurrido. Por eso la curva sale desde el primer reporte. Las actividades con avance **manual** salen con su valor actual.

En el celular, el PDF se abre en el menú de compartir (WhatsApp, correo, Drive); en la computadora se descarga.

**Para actualizar desde 1.2.x:** descomprime `Actualizar-v1.3.0.zip` y sube a GitHub (planvida2027-rgb → `equilibrio888`) **todo su contenido en un solo commit**: `index.html`, `app.js`, `anual.js`, `ajustes.js`, `io.js`, `reporte.js` (nuevo), `sw.js` y la carpeta **`lib`**, que trae `jspdf.umd.min.js` y `jspdf.plugin.autotable.min.js`. Arrastra la carpeta `lib` tal cual, para que los archivos queden dentro de `lib/`. **No subas `config.js`.** Abajo a la izquierda debe decir **v1.3.0**.

---


## Novedades 1.2.2 — Franja «Todo el día» en el Calendario

En las vistas **Semana** y **Día**, arriba de las horas (como en Google Calendar):
- **Todo el día:** ⚑ fin de tus actividades (✔ verde si ya está completada) y 🎯 fechas límite de tus metas, cada una en su día.
- **Tareas** (en Semana): las tareas pendientes de esa semana, primero las A. En **Día** solo salen las **FOCO (A)**.
- Al tocar cualquiera se abre su actividad, meta o tarea. La franja solo aparece si hay algo que mostrar.
- En la vista **Mes** también aparecen ahora las 🎯 fechas límite de las metas.

**Para actualizar desde 1.2.1:** sube a GitHub (planvida2027-rgb → `equilibrio888`), en un solo commit: `index.html`, `app.js`, `calendario.js` y `sw.js`. **No subas `config.js`.** Abajo a la izquierda debe decir **v1.2.2**.

---


## Novedades 1.2.1 — Metas en el Plan anual y rueda de la vida

**Correcciones:**
- La meta que crea **Importar mi Excel** no traía área de vida, así que la rueda no la contaba. Ahora se crea en **Desarrollo profesional · Propósito laboral**, y la que ya tenías se corrige sola al abrir la app.
- Las metas **sin actividades** no aparecían en el cronograma de 52 semanas. Ahora **todas las metas del año** salen como encabezado, con **＋ agregar actividad**.
- En la rueda, las áreas con metas se ven resaltadas (color y borde) aunque vayan en 0 %. Las metas sin área aparecen en un aviso con enlace para asignarla.

**Nuevo en el cronograma:**
- Vista **Metas y actividades** / **Solo metas** (tu año completo meta por meta).
- **Plegar / Desplegar** todas las metas.
- Cada meta lleva el color y el ícono de su área de vida.

**Para actualizar desde 1.2.0:** sube a GitHub (cuenta planvida2027-rgb, repositorio `equilibrio888`), desde `Equilibrio888-publicar`, en un solo commit: `index.html`, `app.js`, `anual.js`, `io.js` y `sw.js`. **No subas `config.js`.** Cloudflare publica solo en uno o dos minutos. Abre la app, ciérrala y vuelve a abrirla: abajo a la izquierda debe decir **v1.2.1**.

---


## Novedades 1.2.0 — Recordatorios en el celular

**Ajustes → 🔔 Recordatorios en el celular**. Tienes dos formas, y puedes usar las dos:

| Forma | Cuándo llega | Cómo se activa |
|---|---|---|
| **Avisos de la app** | Mientras la app está abierta o en segundo plano (si el celular la cierra, no llegan) | **Activar en este dispositivo** y aceptar el permiso. Se activa en cada celular o computadora |
| **Google Calendar** | **Siempre**, aunque la app esté cerrada o el cel bloqueado | **📅 Descargar recordatorios para Google Calendar** e importarlo (pasos abajo) |

Qué te avisa (lo eliges con casillas y horas):
- **Inicio de cada bloque 8-8-8**, a la hora o de 5 a 30 min antes. Incluye la actividad y el área de vida del bloque.
- **Tareas FOCO (A)** de la semana, a la hora que elijas (8:30 por omisión).
- **Marcar tus hábitos**, si aún te faltan (21:30 por omisión).
- **Lunes: planear la semana** (8:00), con cuántas tareas del mes siguen sin semana.
- **Exceso de Trabajo**: cuando pasas tus 8 h.
- **Cronómetro olvidado**: si sigue corriendo más de 2, 3, 4 o 6 h.
- En el archivo de Google Calendar también van las **fechas de fin de tus actividades** y las **fechas límite de tus metas**, con aviso un día antes.

Al tocar un aviso de la app, se abre en la pantalla correspondiente (Hoy, Hábitos o Plan del mes). En **Hoy** aparece una vez la invitación a activarlos.

**Importar en Google Calendar** (una vez, en la computadora):
1. calendar.google.com → **Otros calendarios ＋** → **Crear calendario** → “Equilibrio 8-8-8”.
2. En la configuración de ese calendario → **Notificaciones de eventos** → **Notificación, 0 minutos** (y para eventos de todo el día, 1 día antes). Google a veces ignora los avisos que trae el archivo; con esto te aseguras de que suenen.
3. ⚙ Configuración → **Importar y exportar** → elige `Equilibrio888_recordatorios.ics` → calendario **Equilibrio 8-8-8** → **Importar**.
4. En la app Google Calendar del celular, deja marcado ese calendario y con permiso de notificaciones.

Si cambias tus bloques u horarios: elimina ese calendario en Google, créalo de nuevo e importa el archivo nuevo.

**iPhone:** los avisos de la app solo funcionan si la instalas en la pantalla de inicio (iOS 16.4 o más) y son más limitados; ahí conviene usar Google Calendar.

**Otras correcciones:** el **Balance de hoy** ya no se encima en pantallas medianas (la dona va arriba y las barras abajo cuando no caben juntas), y los botones Trabajo / Servicio / Descanso se ajustan al ancho.

**Para actualizar desde 1.1.0:** sube `index.html`, `recordatorios.js` (nuevo), `app.js`, `hoy.js`, `anual.js`, `calendario.js`, `habitos.js`, `ajustes.js` y `sw.js`, en un solo commit. **No subas `config.js`.** Las reglas no cambian.

> Avisos aunque la app esté cerrada sin usar Google Calendar requieren un pequeño servidor de notificaciones (Web Push). Se puede agregar después con Cloudflare (gratuito), si lo necesitas.

---


## Novedades 1.1.0 — Áreas de vida, metas, actividades y tareas

**Nueva jerarquía, todo enlazado:**

```
Área de vida (8)  →  Meta  →  Actividad  →  Tareas del mes
                              (antes “proyecto”)
```

- **Metas** (Plan anual → 🎯 ＋ Meta): nombre, **área de vida y subárea**, parte del 8-8-8, *¿cómo sabré que la cumplí?* (indicador), *¿por qué me importa?*, fechas opcionales (si no las pones se toman de sus actividades). Avance = **promedio de sus actividades**, ponderado por el **peso** de cada una (1 a 10). Estado automático: Completada cuando todas sus actividades lo están; Retrasada si alguna actividad está retrasada o pasó su fecha límite.
- **Actividades**: cada una pide su **meta** (se puede crear una meta nueva desde ahí mismo). Su avance sigue saliendo de sus tareas.
- **Tareas**: al elegir la actividad ves a qué meta contribuyen. Marcar una tarea mueve la actividad **y la meta**.
- **Plan anual**: tarjetas de metas arriba, y el **Gantt agrupado por meta** (▾/▸ para plegar), con la barra de la meta y sus actividades debajo.
- **Detalle de la meta**: indicador, por qué, avance, actividades con su avance y **＋ Actividad** ya ligada a la meta.
- **Hoy**: tarjeta *Mis metas* con avance y tareas de la semana de cada una.
- **Plan del mes**: filtro por meta y por actividad.
- Si tienes actividades sin meta (por ejemplo, de la versión 1.0), aparece un aviso con **Asignarlas ahora**, para ligarlas varias a la vez.
- **Importar tu Excel**: preguntas a qué meta van las actividades (por omisión crea “Cumplir mi plan de trabajo 2026”).

**Las 8 áreas de vida** (cada meta pertenece a una subárea; se sugiere la parte del 8-8-8):

| Área | Subárea | Parte sugerida |
|---|---|---|
| 1. ❤️ Salud física y mental | Bienestar físico: alimentación, actividad física, descanso, chequeos preventivos | Descanso |
| | Salud emocional: manejo del estrés, higiene mental, terapia si se necesita | Servicio |
| 2. 💼 Desarrollo profesional y carrera | Propósito laboral: trabajo, emprendimiento o vocación | Trabajo |
| | Aprendizaje continuo: habilidades, certificaciones, estudios | Servicio |
| 3. 💰 Finanzas y estabilidad económica | Gestión diaria: presupuesto, ahorro, libre de deudas | Trabajo |
| | Patrimonio e inversión: propiedad, inversión, retiro | Trabajo |
| 4. 👨‍👩‍👧 Relaciones sociales y familia | Vínculos cercanos: pareja, familia, amistades clave | Descanso |
| | Comunidad: redes de apoyo y entorno social | Servicio |
| 5. 🕊️ Espiritualidad y propósito | Valores centrales | Servicio |
| | Conexión interior: meditación, religión, naturaleza, reflexión | Servicio |
| 6. 🎨 Ocio, recreación y creatividad | Descanso activo: pasatiempos, deportes, viajes | Descanso |
| | Expresión personal: arte, lectura, curiosidad | Descanso |
| 7. 🏡 Entorno y estilo de vida | Espacio físico: dónde y cómo vivir, orden en el hogar | Descanso |
| | Hábitos diarios: rutinas que protegen tu tiempo libre | Descanso |
| 8. 🌱 Contribución y legado | Impacto positivo: voluntariado, mentoría, cuidado ambiental, comunidad | Servicio |

La parte sugerida es solo una propuesta: en cada meta puedes elegir otra.

Dónde se aplican:
- **Rueda de la vida** (Plan anual): 8 sectores que se llenan con el avance promedio de las metas de cada área. Clic en un área = filtra metas y Gantt; **＋ meta** en las áreas vacías.
- **Bloques 8-8-8** (Hoy → Bloques, y Ajustes → plantilla): cada bloque puede indicar qué subárea atiendes; solo se ofrecen las de esa parte (por ejemplo, Descanso → bienestar físico, vínculos, ocio, espacio, hábitos). Se ve en la tarjeta del bloque.
- **Hábitos**: área de vida y meta opcionales; los hábitos sugeridos ya traen su área.
- **Exportar Excel**: hoja nueva **Metas** (área, subárea, indicador, avance) y columna Meta en Programa, Tareas y Registros.

**Para actualizar desde 1.0.0:** sube a GitHub, desde `Equilibrio888-publicar`, en un solo commit: `index.html`, `app.js`, `datos.js`, `hoy.js`, `calendario.js`, `anual.js`, `habitos.js`, `ajustes.js`, `io.js` y `sw.js`. **No subas `config.js`.** Las reglas de Firestore no cambian. Tus datos se conservan; tus actividades aparecerán “sin meta” hasta que las asignes.

---


App personal de **Fredy Safe** para vivir en equilibrio las **tres partes iguales del día**:

| Parte | Color | Qué incluye |
|---|---|---|
| **Trabajo** (8 h) | Azul | Sustento, consultoría, proyectos profesionales (tu plan de trabajo) |
| **Servicio** (8 h) | Morado | Estudio, maestría, desarrollo espiritual y personal, ayuda al prójimo |
| **Descanso** (8 h) | Verde azulado | Sueño, ejercicio, ocio, familia |

Funciona en computadora y en celular (se instala como app) y **sin internet**. Si no configuras Firebase trabaja en **modo local** (todo se guarda en ese navegador); con Firebase tus datos se sincronizan entre tus dispositivos. La instalación paso a paso está en **INSTALACION.md**.

## Módulos

| Pantalla | Qué haces | Qué hace la app |
|---|---|---|
| **Hoy** | Ves tu día en 3 bloques (mañana, tarde, noche), marcas hábitos y tareas de la semana, usas el cronómetro | Resalta el bloque **AHORA**, calcula tu balance del día (dona y barras de 8 h), te recuerda lo que vence en 14 días y lo retrasado, y grafica tus últimos 7 días |
| **Calendario** | Registras tu tiempo como en Google Calendar: vista **día / semana / mes** | Arrastra en un hueco para crear, arrastra un registro para moverlo (también a otro día), arrastra su borde inferior para cambiar la duración. Tus bloques 8-8-8 se ven de fondo. Línea roja de la hora actual. Cada día muestra una barrita con su balance |
| **Plan anual** | Registras actividades (proyecto, propósito, responsable, inicio, fin, estado) | Gantt de **52/53 semanas**, avance automático con barra, resumen con donas (estados, avance promedio, actividades por parte del 8-8-8), filtros y orden |
| **Detalle de actividad** (clic en su nombre) | Plan mensual: tareas del mes en **lista** o en **tablero por semanas** | Cada tarea terminada actualiza el avance de la actividad y del plan anual. Muestra horas registradas en ese proyecto |
| **Plan del mes** | Todas las tareas del mes de todos los proyectos, por semana | Indicadores (tareas, terminadas, pendientes A y B) y **Traer pendientes del mes anterior** |
| **Hábitos** | Hasta 9 hábitos clasificados en Trabajo, Servicio o Descanso | Círculo de 31 días igual a tu formato impreso. Clic en una casilla → menú del día para marcar. Porcentaje del mes, racha por hábito y **balance 8-8-8 de tus hábitos** con consejo |
| **Ajustes** | Nombre, año del plan, horas máximas de Trabajo, plantillas de bloques, tema oscuro | Importar/exportar Excel, respaldo, Google Calendar, cuenta |

## La lógica 8-8-8

- **Plantilla de bloques**: tu día ideal. Ejemplo: 06–14 Trabajo, 14–22 Servicio, 22–06 Descanso. Puedes tener otra para **fin de semana**. Desde **Hoy → Bloques de hoy** cambias un solo día o guardas el cambio como plantilla. La app te avisa si un día no tiene una parte de cada tipo.
- **Registro real**: lo que de verdad hiciste se registra en el Calendario (a mano, con el **cronómetro** o con **⚡ Registrar mi día según el plan**, que llena con tus bloques solo los huecos que no registraste).
- **Alerta amable**: cuando tus registros de **Trabajo** pasan de 8 h en el día (lo cambias en Ajustes), aparece una ventana que te recuerda el equilibrio y te ofrece detener el cronómetro. Media hora antes aparece un aviso corto. Solo sale una vez por día.

## Cómo calcula la app

**Avance de una actividad** (lo eliges al editarla; recomendado **Automático**):

| Modo | Cálculo |
|---|---|
| Automático | Por tareas si tiene; si no, por semanas marcadas; si no, por tiempo transcurrido |
| Por tareas | Tareas terminadas ÷ total, ponderadas por minutos estimados (las que no tienen minutos valen 60) |
| Por semanas realizadas | Semanas marcadas con ● en el Gantt ÷ semanas del periodo (como la “R” de tu Excel) |
| Por tiempo | Días transcurridos ÷ días del periodo |
| Manual | Tú pones el % |

La **rayita negra** de cada barra marca el avance que *deberías* llevar por fechas. Si vas más de 10 puntos abajo, el detalle dice “vas atrasado”.

**Estado automático**: *Completado* al 100 % (si la actividad es corta, menos de 90 días, o ya llegó su fecha de fin); *Retrasado* si pasó la fecha de fin sin llegar al 100 %; *Pendiente* antes del inicio; *En proceso* en medio. *En espera* solo se pone a mano. También puedes fijar cualquier estado a mano.

> Por qué la regla de 90 días: en tu Excel, “APOYO A OTRAS ÁREAS” es de todo el año y tenía todas sus tareas de julio a octubre terminadas. Con la regla simple quedaba “Completado” en diciembre aunque la actividad sigue viva.

**Prioridad de tareas** (igual que tu Excel, matriz importante/urgente): **A** ¡Se hace ya! (FOCO) · **B** Se planea · **D** Delegar · **E** Eliminar.

## Tu Excel “Plan de Trabajo”

**Importar** (Plan anual → ⬆ Importar mi Excel, o en la bienvenida):
- Lee la hoja **Programa** (ITEM, Proyecto, Actividad, Responsable, Inicio, Fin, Evidencia, Estado y las marcas por semana: **R** = realizada).
- Lee las hojas mensuales (**JUL, AGO, SEP, OCT**…): cada tarea se liga a su actividad por el **ITEM**; la semana sale del primer día marcado con X o E; queda **terminada** si dice “Finalizado” o si tiene E y ninguna X pendiente. El tiempo utilizado pasa a minutos.
- Puedes conservar el estado escrito en el Excel o dejar que la app lo calcule.
- Con tu archivo actual: **24 actividades, 129 semanas realizadas y 239 tareas** (3 repetidas se omiten).

**Lo que encontré en tu Excel** (ya lo corrige la app al importar):

| Dónde | Qué pasa | Qué hace la app |
|---|---|---|
| Programa, HENKEL | Fecha de fin “31-9-2026” (septiembre tiene 30 días) | La toma como 1 oct 2026 y te avisa |
| Columna Estado | El texto de “Retrasado” dice “…sin **complet**ar…”; una búsqueda simple lo confunde con “Completado” | Se reconoce primero “Retrasado” |
| Estado escrito a mano | 9 actividades dicen “En proceso” y 1 “Pendiente” aunque su fecha de fin ya pasó | Estado automático: aparecen como **Retrasadas** (o Completadas si sus tareas están al 100 %) |
| Hojas mensuales | Hay que copiar la hoja cada mes y las tareas pendientes se pierden | **Traer pendientes del mes anterior** en Plan del mes |

**Exportar** (⬇ Exportar Excel): hoja *Programa* con el mismo formato (X programada / R realizada por semana), *Tareas*, *Registros de tiempo*, *Balance 8-8-8* diario y *Hábitos*.

## Google Calendar

La app trabaja como Google Calendar (vistas, arrastrar, atajos de teclado) y se conecta así, **sin pedir permisos de tu cuenta Google**:
- **📅 Google Calendar** en un registro: lo abre en Google Calendar listo para guardar.
- **Exportar (.ics)**: el periodo que ves o todo el año (incluye las fechas de fin de tus actividades con **aviso un día antes**). En Google Calendar: ⚙ Configuración → Importar y exportar → Importar.
- **Importar (.ics)**: en Google Calendar → ⚙ Configuración → Importar y exportar → **Exportar**; descomprime el .zip y elige el archivo de tu calendario. La app adivina la parte (curso, misa, ayuda → Servicio; gym, familia, comida → Descanso) y no duplica eventos ya importados.

**Atajos de teclado**: `c` crear registro · `t` hoy · `d`/`s`/`m` día, semana, mes · `j`/`k` o flechas siguiente/anterior · `?` ayuda · `Esc` cerrar.

## Lo que se trajo de tus otras apps

| De | Qué |
|---|---|
| CalorFS / ErgoSafe | `config.js` aparte (único archivo que editas; no se vuelve a subir), aviso “se actualizó”, cambiar y recuperar contraseña, `_headers`, carpetas **publicar** (minificada) y **fuente** |
| PsicoSafe / ErgoSafe | Funciona sin señal; los cambios se guardan primero en el equipo y se envían a la nube después; **no deja cerrar sesión** con cambios sin enviar; aviso si el navegador no puede guardar (modo incógnito) |
| IgniSafe | Librerías dentro de la app (`lib/`, sin CDN), respaldo JSON e importación |
| ErgoSafe | Aviso si un documento se acerca al límite de 1 MB de Firestore |
| ComiSafe | Calendario `.ics` con recordatorio un día antes |
| MiNieve POS | Indicadores arriba y gráficas sencillas |

## Archivos

| Archivo | Qué es |
|---|---|
| `config.js` | **Tus datos**: Firebase, correos permitidos, dirección. Único archivo que editas |
| `index.html` | Pantalla y estilos |
| `app.js` | Núcleo: datos, 8 áreas de vida, cálculos de avance/estado (actividad y meta), balance, ventanas, navegación, alertas |
| `datos.js` | Inicio de sesión y sincronización con Firebase |
| `hoy.js` | Pantalla Hoy, cronómetro, bloques 8-8-8 |
| `calendario.js` | Calendario día/semana/mes y editor de registros |
| `anual.js` | Plan anual, metas, rueda de la vida, Gantt por meta, detalle, plan mensual, tareas, Plan del mes |
| `habitos.js` | Círculo de hábitos |
| `ajustes.js` | Ajustes, bienvenida, datos de ejemplo |
| `io.js` | Importar/exportar Excel, respaldo y .ics |
| `reporte.js` | Reporte ejecutivo en PDF: avance histórico, semáforo, gráficas y tablas |
| `plan.js` | Revisión semanal, Mis 3 de hoy, cierre del día, poner al día el plan e indicadores de metas |
| `recordatorios.js` | Avisos en el dispositivo y archivo de recordatorios para Google Calendar |
| `sw.js`, `manifest.json`, `icons/` | Sin conexión e instalable |
| `lib/` | Firebase, SheetJS, jsPDF y AutoTable (no se modifican) |
| `firestore.rules`, `_headers` | Reglas de seguridad y caché |

## Límites del plan gratuito de Firebase

Cada usuario tiene pocos documentos: `core` (ajustes, actividades, hábitos), `tareas`, `hab-AAAA` (hábitos del año) y `ev-AAAA-MM` (registros de un mes). Un año con registros diarios cabe sin problema (cada mes ≈ 30–80 KB). Si “tareas” llegara a 1 MB (≈ 4,000 tareas), la app avisa.

## Antes de usarla a diario

- Las reglas de Firestore **no las pude probar en un emulador**: haz la prueba de la Parte 6 de INSTALACION.md.
- El cronómetro guarda la hora de inicio, no cuenta en segundo plano: puedes cerrar la app y detenerlo después (incluso desde otro dispositivo).
- Los eventos de Google de **día completo** y las repeticiones no se importan completas (solo la primera fecha de un evento repetitivo).
- Descarga un **respaldo** de vez en cuando (Ajustes → 💾).

---
Elaborado por José Alfredo González García · Fredy Safe
© 2026 José Alfredo González García · Todos los derechos reservados
