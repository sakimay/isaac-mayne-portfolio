# Portfolio de Isaac Mayné

Web de una sola página hecha con Nuxt 4, Vue 3 y Tailwind CSS 4.

## Comandos

```bash
pnpm install
pnpm dev       # desarrollo en http://localhost:3000
pnpm build     # compilación de producción
pnpm preview   # sirve la compilación
```

## Variables de entorno

| Variable | Para qué |
| --- | --- |
| `NUXT_PUBLIC_SITE_URL` | URL canónica, sitemap y Open Graph. |
| `NUXT_PUBLIC_EMAIL` | Email de contacto (se publica ofuscado, ver abajo). |
| `NUXT_PUBLIC_LINKEDIN_URL` | Perfil de LinkedIn. |
| `NUXT_PUBLIC_GITHUB_URL` | Perfil de GitHub. |

Si un enlace de contacto está vacío, no se muestra. La portada se prerenderiza, así que las variables tienen que estar definidas **al compilar**: después de cambiarlas hay que volver a compilar.

El email no aparece en claro en el HTML, el payload ni el JavaScript: `nuxt.config.ts` lo codifica al compilar y el navegador lo decodifica al cargar la página. Frena a los rastreadores de direcciones más simples, pero no es cifrado: quien ejecute JavaScript puede leerlo.

## Seguridad y despliegue

- Las cabeceras (CSP, `X-Frame-Options`, etc.) están en `securityHeaders`, en `nuxt.config.ts`, y solo se aplican en producción. Si se añade un recurso de otro dominio (analítica, vídeo, fuentes), hay que permitirlo en la CSP.
- Los módulos de SEO necesitan Node 22.22.3 o 24.15 como mínimo; `netlify.toml` fija Node 24.
- `pnpm-workspace.yaml` fuerza versiones parcheadas de `tar` y `minimatch`. Hay que quitarlas cuando las dependencias las pidan ellas mismas.
- La foto de la portada se cachea 7 días en el navegador. Si se cambia, quien ya la tenga puede tardar ese tiempo en ver la nueva; para que sea inmediato, renombrar el archivo (y actualizar `profile.ts` y la regla de `nuxt.config.ts`).
- Antes de compilar en local con el preset de Netlify, borrar `.output`: si no, la portada prerenderizada puede salir de la compilación anterior.
- Para revisar avisos: `pnpm audit`.

## Dónde editar el contenido

| Qué | Archivo |
| --- | --- |
| Nombre, titular, bio, especialidades y recorrido | `app/data/profile.ts` |
| Foto de la portada (cuadrada, 800px) | `public/images/isaac-mayne.jpg` |
| Proyectos | `app/data/projects.ts` |
| Habilidades | `app/data/skills.ts` |
| Experiencia | `app/data/experience.ts` |
| Formación | `app/data/education.ts` |

El bloque «Trabajando en…» se rellena con los empleos marcados con `current: true`. Los textos cortos de «Con qué trabajo» y «Recorrido» están en `app/data/profile.ts` (`stack` y `journey`).

Las capturas de los proyectos están en `public/images/projects/` y la imagen para redes en `public/images/og.png`.
