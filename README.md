# SmartCampus AIoT — Examen Final 2026-II (UNTELS)

Aplicación web estática, moderna y responsiva estilo **Blog Académico / Dashboard de Proyecto** para el **Examen Final de Formulación y Evaluación de Proyectos de TI (2026-II)** — Carrera Profesional de Ingeniería de Sistemas, Universidad Nacional Tecnológica de Lima Sur (UNTELS).

## Contenido incluido (20 pts)
1. **Resumen Ejecutivo del Caso:** Problemática, objetivo general y los 4 pilares tecnológicos AIoT.
2. **Entregable 1 — EDT / WBS [4 pts]:** Diagrama jerárquico interactivo de 3 niveles (1.0 a 6.0) + diccionario resumido.
3. **Entregable 2 — Diagrama de Red PERT/CPM [4 pts]:** Red SVG AON interactiva (actividades A–K, relaciones FS, cálculo automático de ES/EF/LS/LF/Holgura), Ruta Crítica resaltada (`A → C → D → F → G → I → J → K`, 18 semanas) y tabla resumen.
4. **Entregable 3 — Customer Journey Map [4 pts]:** Matriz de 5 etapas para el Administrador de Infraestructura con curva emocional continua en SVG.
5. **Entregable 4 — Video Demostrativo [4 pts]:** Reproductor con 3 modos (Demo interactiva animada, embed de YouTube/Drive y archivo local `video.mp4`) + guion técnico/storyboard.
6. **Entregable 5 — Cuestionario de Validación [4 pts]:** 10 ítems Likert (1–5) en 4 dimensiones + 2 preguntas abiertas, barra de progreso y simulación de resultados comparados.

## Estructura del proyecto
- `index.html` — Estructura principal HTML5 + Tailwind CSS (CDN)
- `styles.css` — Estilos personalizados, conectores EDT, tema claro/oscuro e impresión
- `app.js` — Lógica interactiva, motor matemático CPM, SVG dinámicos, demo animada y encuesta
- `vercel.json` — Configuración lista para despliegue estático en Vercel

## Cómo insertar tu video real
- **Opción A (YouTube / Google Drive):** Puedes pegar el enlace directamente en la pestaña *YouTube / Drive (iframe)* o editar `src=""` en `#videoIframe` dentro de `index.html` (y quitar la clase `hidden` al `iframe`, agregándola a `#videoEmbedPlaceholder`).
- **Opción B (Local):** Coloca tu archivo como `video.mp4` en esta misma carpeta junto a `index.html`.

## Despliegue rápido en Vercel (sin errores de build)
No requiere `npm install` ni compilación.

```bash
git init
git add .
git commit -m "feat: SmartCampus AIoT Examen Final UNTELS 2026-II"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/smartcampus-aiot-untels.git
git push -u origin main
```

Luego en [vercel.com](https://vercel.com):
1. **Add New → Project** y selecciona el repositorio.
2. Deja **Framework Preset: Other**, **Build Command:** vacío y **Output Directory:** vacío (o `.`).
3. Haz clic en **Deploy**.
