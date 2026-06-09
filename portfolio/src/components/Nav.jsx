// Leerdoel 2 — shimmer + nav-link underline (index.css)
// Leerdoel 3 — active state via CSS-klassen

import ThemeToggle from './ui/ThemeToggle'

const NAV_LINKS = ['Work', 'Skills', 'About', 'Contact']

export default function Nav({ theme, onToggle, activeSection, onNavClick }) {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 py-5
                 border-b border-frame"
      style={{
        background: 'var(--bg)',
        backdropFilter: 'blur(12px)',
        transition: 'background 0.4s ease, border-color 0.4s ease',
      }}
    >
      <span className="font-display text-xl tracking-tight text-ink">
        <span className="shimmer-text italic">Joey</span>
        {' '}Hoeksema
      </span>

      <div className="flex items-center gap-8">
        {NAV_LINKS.map((link) => (
          <button
            key={link}
            onClick={() => onNavClick(link)}
            className={`nav-link font-mono text-xs uppercase tracking-widest bg-transparent border-none
                        cursor-pointer pb-1 transition-colors duration-200
                        ${activeSection === link ? 'text-accent' : 'text-ink-muted hover:text-ink'}`}
          >
            {link}
          </button>
        ))}
        <ThemeToggle theme={theme} onToggle={onToggle} />
      </div>
    </nav>
  )
}
