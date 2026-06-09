// Leerdoel 1 — multi-theme systeem (applyTheme in App.jsx)

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'

  return (
    <button
      onClick={onToggle}
      aria-label={`Schakel naar ${isDark ? 'licht' : 'donker'} thema`}
      style={{
        width: 44,
        height: 26,
        borderRadius: 99,
        background: isDark ? 'var(--accent)' : 'var(--border)',
        border: 'none',
        cursor: 'pointer',
        position: 'relative',
        transition: 'background 0.3s ease',
        flexShrink: 0,
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: 3,
          left: isDark ? 21 : 3,
          width: 20,
          height: 20,
          borderRadius: '50%',
          background: '#fff',
          transition: 'left 0.3s cubic-bezier(.22,.68,0,1.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 11,
          lineHeight: 1,
        }}
      >
        {isDark ? '🌙' : '☀️'}
      </span>
    </button>
  )
}
