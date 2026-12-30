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
| `NUXT_PUBLIC_EMAIL` | Email de contacto. |
| `NUXT_PUBLIC_LINKEDIN_URL` | Perfil de LinkedIn. |
| `NUXT_PUBLIC_GITHUB_URL` | Perfil de GitHub. |

Si un enlace de contacto está vacío, no se muestra. La portada se prerenderiza, así que las variables tienen que estar definidas **al compilar**: después de cambiarlas hay que volver a compilar.

## Dónde editar el contenido

| Qué | Archivo |
| --- | --- |
| Nombre, titular, bio y especialidades | `app/data/profile.ts` |
| Proyectos | `app/data/projects.ts` |
| Habilidades | `app/data/skills.ts` |
| Experiencia | `app/data/experience.ts` |
| Formación | `app/data/education.ts` |

Cada entrada de experiencia y formación lleva un `span` que dibuja su barra en el gráfico. El gráfico empieza en `CHART_START` (`app/data/timeline.ts`) y su borde «Hoy» es el mes en que se compila: para que avance hay que volver a compilar y desplegar.

Las capturas de los proyectos están en `public/images/projects/` y la imagen para redes en `public/images/og.png`.
