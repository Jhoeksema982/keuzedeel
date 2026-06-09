// Leerdoel 1 — design token plugin (.token-text-*, .token-bg-*, .token-shadow-*, .token-font-*)

const plugin = require('tailwindcss/plugin')

module.exports = plugin(function ({ addUtilities, theme }) {
  const tokens = theme('designTokens', {})
  const utilities = {}

  if (tokens.colors) {
    Object.entries(tokens.colors).forEach(([name, variable]) => {
      utilities[`.token-text-${name}`] = { color: variable }
      utilities[`.token-bg-${name}`]   = { backgroundColor: variable }
      utilities[`.token-border-${name}`] = { borderColor: variable }
    })
  }

  if (tokens.shadows) {
    Object.entries(tokens.shadows).forEach(([name, value]) => {
      utilities[`.token-shadow-${name}`] = { boxShadow: value }
    })
  }

  if (tokens.fonts) {
    Object.entries(tokens.fonts).forEach(([name, value]) => {
      utilities[`.token-font-${name}`] = { fontFamily: value }
    })
  }

  addUtilities(utilities)
})
