// Leerdoel 1 — centrale theme tokens (licht/donker via CSS-variabelen)

export const THEMES = {
  dark: {
    '--bg':         '#0E0C0A',
    '--bg-card':    '#181410',
    '--bg-subtle':  '#121008',
    '--text':       '#F0EAE0',
    '--text-muted': '#9C8C7C',
    '--accent':     '#F07040',
    '--accent2':    '#60A8F0',
    '--border':     '#2A2420',
    '--glow':       'rgba(240,112,64,0.22)',
    '--glow2':      'rgba(96,168,240,0.14)',
  },
  light: {
    '--bg':         '#F5F0E8',
    '--bg-card':    '#FFFDF7',
    '--bg-subtle':  '#EDE8DF',
    '--text':       '#1A1410',
    '--text-muted': '#6B5E4E',
    '--accent':     '#C8522A',
    '--accent2':    '#2A6EC8',
    '--border':     '#D4C9B8',
    '--glow':       'rgba(200,82,42,0.18)',
    '--glow2':      'rgba(42,110,200,0.12)',
  },
}

export function applyTheme(theme) {
  const tokens = THEMES[theme]
  if (!tokens) return
  Object.entries(tokens).forEach(([key, val]) =>
    document.documentElement.style.setProperty(key, val)
  )
}
