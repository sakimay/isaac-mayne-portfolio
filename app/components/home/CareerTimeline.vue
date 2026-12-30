<script setup lang="ts">
import { CHART_END, CHART_START, spanToPercent, timeline, yearToPercent } from '~/data/timeline'
import type { TimelineKind } from '~/types'

const kinds: Record<TimelineKind, string> = {
  propio: 'Propio',
  empleo: 'Empleo',
  otros: 'Otros oficios',
  formacion: 'Formación',
}

const rows = timeline.map((item, index) => {
  const { left, width } = spanToPercent(item)
  return {
    ...item,
    // Las barras antiguas llevan el texto a la derecha; las recientes, a la izquierda.
    side: item.start < '2012' ? 'after' : 'before',
    style: {
      '--left': `${left}%`,
      '--width': `${width}%`,
      '--delay': `${index * 45}ms`,
    },
  }
})

// Una marca cada cinco años. `wide`: solo a partir de 768px.
const ticks = []
for (let year = 2005; year < CHART_END; year += 5) {
  // Distancia a «Hoy» como fracción del gráfico: muy cerca no cabe el año y
  // queda solo la línea; algo más lejos, el año va antes de la línea.
  const gap = (CHART_END - year) / (CHART_END - CHART_START)
  ticks.push({
    year,
    wide: year % 10 === 0,
    label: gap >= 0.08,
    before: gap < 0.13,
    style: { left: `${yearToPercent(year)}%` },
  })
}
</script>

<template>
  <section class="shell mt-10 md:mt-12" aria-labelledby="trayectoria-titulo">
    <h2 id="trayectoria-titulo" class="sr-only">Trayectoria en el tiempo</h2>

    <ul class="mb-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
      <li v-for="(label, kind) in kinds" :key="kind" class="flex items-center gap-2">
        <span class="swatch" :class="`bar--${kind}`" aria-hidden="true" />
        {{ label }}
      </li>
    </ul>

    <div class="plot">
      <div class="grid-lines" aria-hidden="true">
        <span v-for="tick in ticks" :key="tick.year" class="line" :class="{ wide: tick.wide }" :style="tick.style" />
        <span class="line line--now" />
      </div>

      <ol class="rows">
        <li v-for="row in rows" :key="row.id">
          <a :href="row.href" class="row" :style="row.style">
            <span class="text" :class="`text--${row.side}`">
              <span class="sr-only">{{ kinds[row.kind] }}: </span>
              <span class="label">{{ row.label }}</span>
              <span class="period">{{ row.period }}</span>
            </span>
            <span class="bar" :class="`bar--${row.kind}`" aria-hidden="true" />
          </a>
        </li>
      </ol>
    </div>

    <div class="axis" aria-hidden="true">
      <template v-for="tick in ticks" :key="tick.year">
        <span v-if="tick.label" class="year" :class="{ wide: tick.wide, 'year--before': tick.before }" :style="tick.style">
          {{ tick.year }}
        </span>
      </template>
      <span class="now">Hoy</span>
    </div>
  </section>
</template>

<style scoped>
.plot {
  position: relative;
}

.grid-lines {
  position: absolute;
  inset: 0;
}

.line {
  position: absolute;
  inset-block: 0;
  width: 1px;
  background: var(--color-line);
}

.line--now {
  right: 0;
  background: var(--color-muted);
}

.rows {
  position: relative;
}

.row {
  display: block;
  padding: 2px 0 6px;
  outline-offset: 0;
}

.rows li {
  transition: opacity 150ms ease;
}

.rows:has(.row:hover, .row:focus-visible) li:not(:has(.row:hover, .row:focus-visible)) {
  opacity: 0.35;
}

.text {
  display: flex;
  flex-wrap: wrap;
  column-gap: 0.5em;
  margin-bottom: 3px;
  font-size: 0.8125rem;
  line-height: 1.25rem;
}

/* El fondo evita que las líneas del eje crucen las letras. */
.label,
.period {
  background: var(--color-ground);
  white-space: nowrap;
}

.label {
  font-weight: 500;
}

.period {
  color: var(--color-muted);
}

.bar {
  display: block;
  width: var(--width);
  height: 6px;
  margin-left: var(--left);
  transform-origin: left;
  animation: grow 700ms cubic-bezier(0.2, 0.7, 0.1, 1) var(--delay) both;
}

.bar--propio {
  background: var(--color-accent);
}

.bar--empleo {
  background: var(--color-ink);
}

.bar--otros {
  background: color-mix(in srgb, var(--color-muted) 55%, var(--color-ground));
}

.bar--formacion {
  border: 1.5px solid var(--color-ink);
}

.swatch {
  width: 1.25rem;
  height: 0.625rem;
}

.axis {
  position: relative;
  height: 1.75rem;
  border-top: 1px solid var(--color-line);
  font-size: 0.8125rem;
  color: var(--color-muted);
}

.year,
.now {
  position: absolute;
  top: 0.25rem;
}

.year {
  transform: translateX(-50%);
}

/* Deja sitio a «Hoy» en pantallas estrechas. */
.year--before {
  transform: translateX(-100%);
}

.now {
  right: 0;
  color: var(--color-ink);
}

.wide {
  display: none;
}

@media (min-width: 48rem) {
  .row {
    position: relative;
    height: 30px;
    padding: 0;
  }

  /* Si no cabe en una línea, el periodo baja a una segunda dentro de la fila. */
  .text {
    position: absolute;
    inset-block: 0;
    align-content: center;
    margin: 0;
    font-size: 0.875rem;
    line-height: 15px;
  }

  .text--after {
    left: calc(var(--left) + var(--width) + 8px);
    right: 0;
  }

  .text--before {
    left: 0;
    right: calc(100% - var(--left) + 8px);
    justify-content: flex-end;
  }

  .bar {
    position: absolute;
    top: 9px;
    left: var(--left);
    height: 12px;
    margin: 0;
  }

  .wide {
    display: block;
  }
}

@keyframes grow {
  from {
    transform: scaleX(0);
  }

  to {
    transform: scaleX(1);
  }
}
</style>
