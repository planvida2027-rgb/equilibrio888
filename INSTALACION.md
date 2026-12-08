# Equilibrio 8-8-8 — Instalación paso a paso

Tiempo aproximado: 40 minutos. Hazlo en computadora.

Necesitas `Equilibrio888-publicar-v1.0.0.zip` (lo que se sube a internet). El correo permitido ya viene puesto: **jalfred.goga@gmail.com** (en `config.js` y en `firestore.rules`).

---

## Opción rápida: probarla sin instalar nada en la nube

1. Descomprime el zip (clic derecho → **Extraer todo**).
2. Súbelo a GitHub y Cloudflare (Partes 2 a 4) **sin tocar `config.js`**.
3. Abre la dirección: la app funciona en **modo local** (arriba dice 💾 Modo local). Todo se guarda en ese navegador.
4. Cuando quieras usarla en celular y computadora a la vez, haz la Parte 1 y la Parte 5. Al entrar por primera vez a la nube, la app te ofrece **subir lo que capturaste en modo local** (en el mismo navegador).

> No la abras con doble clic en `index.html`: el navegador bloquea varias funciones fuera de un sitio web. Súbela a Cloudflare o GitHub Pages.

---

## PARTE 0 · Preparar los archivos (5 min)

1. Descarga `Equilibrio888-publicar-v1.0.0.zip`.
2. Clic derecho → **Extraer todo** → **Extraer**.
3. Abre la carpeta `Equilibrio888-publicar`: debes ver `index.html`, `config.js`, `firestore.rules` y las carpetas `lib` e `icons`.
4. **Solo si quieres otro correo** (o agregar otro, por ejemplo tu correo de FREDHIA):
   - En `config.js` (Bloc de notas) cambia la línea `CORREOS_PERMITIDOS: ["jalfred.goga@gmail.com"],`. Para dos correos: `["jalfred.goga@gmail.com", "otro@correo.com"]`.
   - En `firestore.rules` cambia igual la línea `function correosPermitidos() { return ['jalfred.goga@gmail.com']; }`.
   - Siempre en **minúsculas** e idénticos en los dos archivos. Guarda.

---

## PARTE 1 · Firebase (15 min)

### 1.1 Crear el proyecto
1. Entra a **https://console.firebase.google.com** con jalfred.goga@gmail.com.
2. **Crear un proyecto** → nombre `equilibrio888` → **Continuar**.
3. Desactiva Gemini y Google Analytics → **Crear proyecto** → **Continuar**.

Plan gratuito (**Spark**). No necesitas Storage.

### 1.2 Activar el inicio de sesión
1. Menú izquierdo → **Compilación** → **Authentication** → **Comenzar**.
2. Pestaña **Método de acceso** → **Correo electrónico/contraseña** → activa **solo el primer interruptor** → **Guardar**.
3. Pestaña **Plantillas** → ícono de idioma → **Español** → **Guardar**.

### 1.3 Crear la base de datos
1. **Compilación** → **Firestore Database** → **Crear base de datos**.
2. Edición **Standard** → ubicación **nam5 (United States)** → **Siguiente**.
3. **Iniciar en modo de producción** → **Crear**.

### 1.4 Pegar las reglas
1. En Firestore, pestaña **Reglas**.
2. Abre `firestore.rules` con el Bloc de notas → **Ctrl + E** → **Ctrl + C**.
3. En Firebase: clic en el cuadro → **Ctrl + E** → **Suprimir** → **Ctrl + V** → **Publicar**.
4. Revisa que la línea 2 diga `// Equilibrio 8-8-8 (v1.0.0)` y que tu correo esté en `correosPermitidos()`.

### 1.5 Copiar tus datos de Firebase a `config.js`
1. Engrane ⚙️ → **Configuración del proyecto** → **Tus apps** → ícono **`</>`**.
2. Apodo `equilibrio888`, **sin** marcar Firebase Hosting → **Registrar app**.
3. Abre `config.js` con el Bloc de notas y copia cada valor **entre las comillas vacías**: `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`.
4. **Archivo → Guardar** (en UTF-8).

---

## PARTE 2 · GitHub (5 min)

1. **https://github.com** con tu cuenta (Jalfredgoga-art).
2. **+** → **New repository** → nombre `equilibrio888` → **Private** → marca **Add a README file** → **Create repository**.

## PARTE 3 · Subir los archivos (5 min)

1. En el repositorio: **Add file** → **Upload files**.
2. Abre `Equilibrio888-publicar`, selecciona **todo lo de adentro** (Ctrl + E), incluidas `lib` e `icons`, y arrástralo.
   - ⚠️ El contenido, no la carpeta.
3. **Commit changes**. En la página del repositorio deben verse `index.html`, `config.js`, `lib`, `icons`… en la raíz.

## PARTE 4 · Cloudflare: equilibrio.fredhia.com (10 min)

1. **https://dash.cloudflare.com** con la cuenta de fredhia.com → **Workers y Pages** → **Crear** → pestaña **Pages** → **Conectar a Git** → **GitHub**.
2. Si el repositorio no aparece: GitHub → **Settings → Applications → Cloudflare Pages → Configure** → agrega `equilibrio888` → **Save**.
3. Elige `equilibrio888`: Framework **Ninguno**, comando de compilación **vacío**, directorio de salida `/` → **Guardar e implementar**.
4. **Dominios personalizados** → `equilibrio.fredhia.com` → **Activar dominio**. Espera a que diga **Activo**.

## PARTE 5 · Autorizar el dominio en Firebase (2 min)

Firebase → **Authentication** → **Configuración** → **Dominios autorizados** → agrega `equilibrio.fredhia.com` y `equilibrio888.pages.dev`.

## PARTE 6 · Primer ingreso y prueba (5 min)

1. Abre **https://equilibrio.fredhia.com**. Debe aparecer la pantalla de entrada (si entra directo en “Modo local”, a `config.js` le faltan los datos de Firebase).
2. Escribe tu correo y una contraseña **nueva** de 6 caracteres o más (no la de Gmail) → **Crear mi cuenta**.
3. Arriba debe decir **☁ Guardado**. Abre la bienvenida: elige **Importar mi Excel** y selecciona tu `Plan_Trabajo_Alfredo_V1_Rev_1.xlsx`.
4. **Prueba de seguridad:** en una ventana de incógnito intenta **Crear mi cuenta** con otro correo: debe decir que el correo no está autorizado.
5. **Prueba de sincronización:** abre la app en tu celular, entra con tu cuenta y marca un hábito. En la computadora debe aparecer en segundos.

### Instalar en el celular
- Android (Chrome): menú ⋮ → **Instalar app**.
- iPhone (Safari): compartir → **Agregar a inicio**.

---

## Si algo falla

| Lo que ves | Qué hacer |
|---|---|
| Entra en “💾 Modo local” aunque configuraste Firebase | `config.js` no tiene los datos, o subiste el de antes. Revísalo en GitHub (lápiz ✏️) |
| “Este dominio no está autorizado” | Falta la Parte 5 |
| “Este correo no está autorizado” | El correo no coincide (minúsculas) con `CORREOS_PERMITIDOS` |
| “La nube rechazó el guardado (permiso)” | Las reglas no se publicaron o el correo de `correosPermitidos()` es distinto |
| Arriba dice “⏳ Guardando…” mucho rato | Revisa internet; en **Ajustes → ⟳ Sincronizar ahora**. No cierres sesión hasta que diga **☁ Guardado** |
| Página 404 | Subiste la carpeta y no su contenido |
| No importa el Excel sin internet | La primera vez que importes, hazlo con internet (el lector de Excel se guarda después) |
| Cambios que no se ven | Cierra y abre la app; se actualiza sola y avisa “se actualizó” |

## Futuras actualizaciones

1. Te enviaré solo los archivos que cambian.
2. GitHub → **Add file → Upload files** → arrástralos → **Commit changes**.
3. **Nunca vuelvas a subir `config.js`**.
4. Si cambian las reglas, pégalas primero en Firebase.
