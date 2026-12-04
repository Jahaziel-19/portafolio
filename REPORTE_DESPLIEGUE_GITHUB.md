# Reporte de Despliegue — Portafolio en GitHub

**Proyecto:** Portafolio de Jesús Jahaziel Sánchez Vázquez
**Repositorio:** [github.com/Jahaziel-19/portafolio](https://github.com/Jahaziel-19/portafolio)
**Rama de despliegue:** `main`
**Fecha del reporte:** 31 de octubre de 2026

---

## 1. Resumen ejecutivo

El proyecto es un sitio de portafolio personal construido con **Astro** y desplegado de forma
**automática** en **GitHub Pages** mediante **GitHub Actions**. No existe una infraestructura de
servidor propia: GitHub actúa como origen del código (repositorio) y como plataforma de publicación
(hosting), de modo que cada `push` a la rama `main` genera y publica el sitio sin intervención manual.

El objetivo de este reporte es documentar **cómo se despliega** el proyecto, no el detalle del código
de la aplicación.

---

## 2. Modelo de despliegue

El flujo adoptado es de tipo **CI/CD ligero (Continuous Deployment)**:

| Etapa | Responsable | Descripción |
|-------|-------------|-------------|
| Origen del código | GitHub | Repositorio `Jahaziel-19/portafolio`, rama `main` |
| Disparador | GitHub Actions | `push` a `main` o ejecución manual |
| Compilación | GitHub Actions (runner `ubuntu-latest`) | Instala dependencias y genera el sitio estático |
| Publicación | GitHub Pages | Entrega el sitio compilado al dominio público |

**Ventaja principal:** el despliegue es reproducible, sin dependencias del entorno local y sin pasos
manuales de carga de archivos.

---

## 3. Repositorio en GitHub

- **URL:** `https://github.com/Jahaziel-19/portafolio.git`
- **Rama de producción:** `main` (con seguimiento de `origin/main`)
- **Historial:** commits incrementales con convención semántica (`feat`, `fix`, `chore`), lo que
  facilita rastrear qué cambio corresponde a cada publicación.

El repositorio no almacena artefactos de compilación ni secretos: la carpeta `dist/` (salida de Astro),
`node_modules/` y los archivos de entorno (`.env`) están excluidos mediante `.gitignore`. Esto mantiene
el repositorio limpio y evita publicar credenciales.

---

## 4. Estrategia de despliegue: GitHub Pages + GitHub Actions

El despliegue se realiza **íntegramente dentro de la infraestructura de GitHub**, bajo el modelo de
"publicación de sitio estático":

1. GitHub detecta el evento (push a `main`).
2. Actions prepara un entorno limpio basado en Ubuntu.
3. Se compila el sitio (Astro genera HTML/CSS/JS estático).
4. El resultado se publica en GitHub Pages.
5. El sitio queda disponible en la URL configurada.

Como el sitio es **estático** (sin backend ni base de datos en tiempo de ejecución), este modelo es
idóneo: no requiere servidor, escalado ni mantenimiento de sistema operativo.

---

## 5. Definición del pipeline (`deploy.yml`)

El pipeline está descrito en el archivo de workflow del repositorio
([deploy.yml](file:///c:/Users/Jahaziel/Documents/trae_projects/portafolio/.github/workflows/deploy.yml))
y se compone de tres bloques lógicos:

### 5.1 Disparadores
- **Automático:** cualquier `push` a la rama `main`.
- **Manual:** ejecución desde la pestaña *Actions* de GitHub (`workflow_dispatch`), útil para
  re-desplegar sin cambiar código.

### 5.2 Permisos
El workflow declara permisos mínimos y explícitos bajo el principio de **menor privilegio**:
- `contents: read` → clonar el repositorio.
- `pages: write` → escribir en GitHub Pages.
- `id-token: write` → autenticación sin secretos (OpenID Connect) para desplegar a Pages.

No se utilizan tokens de acceso personales ni credenciales almacenadas.

### 5.3 Jobs

**Job `build`**
- Se ejecuta en un runner `ubuntu-latest`.
- Paso 1: `actions/checkout@v4` → obtiene el código.
- Paso 2: `withastro/action@v2` → instala dependencias, compila el sitio y sube el artefacto.

**Job `deploy`**
- Depende del job anterior (`needs: build`), por lo que solo se ejecuta si la compilación fue exitosa.
- Se asocia al entorno `github-pages`.
- Paso único: `actions/deploy-pages@v4` → publica el artefacto y expone la URL resultante
  (`page_url`).

Este diseño separa **construcción** y **publicación**, lo que permite detectar errores de compilación
antes de que afecten al sitio en vivo.

---

## 6. Configuración del proyecto para el despliegue

En la configuración de Astro ([astro.config.mjs](file:///c:/Users/Jahaziel/Documents/trae_projects/portafolio/astro.config.mjs))
se definen dos parámetros clave para GitHub Pages:

- **`site`**: `https://jahaziel.is-a.dev` → URL pública canónica usada para generar enlaces absolutos
  y metadatos (sitemap, Open Graph).
- **`base`**: `/` → el sitio se sirve desde la raíz del dominio.

### Dominio personalizado

El proyecto publica bajo el subdominio **`jahaziel.is-a.dev`**, obtenido a través del servicio
comunitario **is-a.dev** (subdominios gratuitos para desarrolladores). El uso de un dominio propio,
en lugar de la URL por defecto `usuario.github.io/repositorio`, aporta:

- Identidad profesional y URL memorable.
- Independencia del nombre del repositorio.
- Portabilidad: el dominio puede redirigirse a otra plataforma en el futuro sin perder la identidad.

---

## 7. Flujo de trabajo de extremo a extremo

```
Desarrollo local (npm run dev)
        │
        ▼
   git commit + git push  ──►  rama main en GitHub
        │
        ▼
GitHub Actions: job build (instala + compila)
        │
        ▼
GitHub Actions: job deploy (publica en Pages)
        │
        ▼
   Sitio en vivo: https://jahaziel.is-a.dev
```

Pasos reales del flujo:
1. El desarrollador trabaja y prueba localmente con `npm run dev`.
2. Al confirmar (`commit`) y subir (`push`) a `main`, se activa el workflow.
3. Se compila el sitio; si hay error, el despliegue se detiene y el sitio anterior permanece intacto.
4. Si la compilación es correcta, se publica y el cambio queda visible en producción.

---

## 8. Buenas prácticas aplicadas

- **Despliegue continuo:** el sitio se actualiza solo con `push` a `main`.
- **Permisos mínimos** en el workflow (solo lo necesario para publicar).
- **Autenticación sin secretos** mediante `id-token` (OIDC).
- **Separación build/deploy**, que protege la versión en vivo ante fallos de compilación.
- **Repositorio limpio:** `dist/`, `node_modules/` y `.env` excluidos vía `.gitignore`.
- **Historial semántico** de commits para trazabilidad de cada publicación.
- **Rama única de producción**, sin ramas huérfanas ni artefactos versionados.

---

## 9. Recomendaciones / checklist de verificación

| # | Punto | Estado |
|---|-------|--------|
| 1 | Workflow de despliegue versionado en `.github/workflows/` | ✅ |
| 2 | Disparador automático en `main` + opción manual | ✅ |
| 3 | Permisos mínimos declarados explícitamente | ✅ |
| 4 | Compilación y publicación en jobs separados | ✅ |
| 5 | Dominio personalizado configurado en Astro | ✅ |
| 6 | Archivos sensibles/artefactos fuera del repositorio | ✅ |
| 7 | Documentación del proceso (este reporte) | ✅ |

**Mejoras opcionales a futuro:**
- Fijar la versión exacta de Node en el workflow (parámetro `node-version`) para compilaciones
  100 % reproducibles.
- Añadir un paso de verificación previa al despliegue (p. ej. validación de enlaces) para reforzar
  la calidad antes de publicar.

---

## Conclusión

El portafolio cuenta con un **despliegue moderno, automatizado y sin servidores**, apoyado en
GitHub Pages y GitHub Actions. La publicación es segura (permisos mínimos, sin secretos), confiable
(compilación aislada de la publicación) y profesional (dominio propio). El proceso se reduce a
`git push`, lo que elimina errores manuales y permite iterar con rapidez.
