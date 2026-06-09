// Leerdoel 1 — fluid grid plugin (.fluid-grid-{1..6}, .fluid-col-span-{1..6})

const plugin = require('tailwindcss/plugin')

module.exports = plugin(function ({ addComponents, theme }) {
  const fluidGrids = {}
  const columnWidths = {
    1: '100%',
    2: '40rem',
    3: '28rem',
    4: '20rem',
    5: '16rem',
    6: '14rem',
  }

  for (let cols = 1; cols <= 6; cols++) {
    fluidGrids[`.fluid-grid-${cols}`] = {
      display: 'grid',
      gridTemplateColumns: `repeat(auto-fill, minmax(min(${columnWidths[cols]}, 100%), 1fr))`,
      gap: theme('spacing.6', '1.5rem'),
    }
  }

  for (let span = 1; span <= 6; span++) {
    fluidGrids[`.fluid-col-span-${span}`] = {
      gridColumn: `span ${span} / span ${span}`,
    }
  }

  addComponents(fluidGrids)
})
