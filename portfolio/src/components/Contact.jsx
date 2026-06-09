// Leerdoel 2 — fadeInScale met stagger
// Leerdoel 3 — hover states via Tailwind modifiers

import { useInView } from '../hooks/useInView'

const SOCIAL_LINKS = ['GitHub', 'LinkedIn', 'E-mail']

export default function Contact() {
  const [ref, visible] = useInView(0.1)

  return (
    <section
      ref={ref}
      className="border-t border-frame px-12 pt-24 pb-16 text-center"
      id="contact"
    >
      <p
        className={`font-mono text-xs uppercase tracking-widest text-accent mb-4
                    inline-block ${visible ? 'animate-slide-left' : 'opacity-0'}`}
      >
        Neem contact op
      </p>

      <h2
        className={`font-display tracking-tight text-ink mb-12 leading-none
                    ${visible ? 'animate-fade-scale delay-1' : 'opacity-0'}`}
        style={{ fontSize: 'clamp(40px, 7vw, 80px)' }}
      >
        Laten we<br />
        <em className="text-accent italic">kennismaken.</em>
      </h2>

      <div className={`${visible ? 'animate-fade-scale delay-2' : 'opacity-0'}`}>
        <a
          href="mailto:joeyhoeksema@outlook.com"
          className="font-display text-ink border-b-2 border-frame pb-1
                     no-underline inline-block
                     transition-colors duration-300
                     hover:text-accent hover:border-accent"
          style={{ fontSize: 'clamp(20px, 3vw, 32px)' }}
        >
          joeyhoeksema@outlook.com
        </a>
      </div>

      <div
        className={`flex justify-center gap-8 mt-12 pt-12 border-t border-frame
                    ${visible ? 'animate-fade-scale delay-3' : 'opacity-0'}`}
      >
        {SOCIAL_LINKS.map((name) => (
          <button
            key={name}
            className="font-mono text-xs uppercase tracking-widest text-ink-muted bg-transparent
                       border-none cursor-pointer
                       transition-colors duration-200 hover:text-accent"
          >
            {name}
          </button>
        ))}
      </div>

      <p
        className={`font-mono text-xs text-ink-muted tracking-wide mt-10
                    ${visible ? 'animate-fade-scale delay-4' : 'opacity-0'}`}
      >
        © 2026 Joey Hoeksema · Gebouwd met React + Tailwind Plugin API
      </p>
    </section>
  )
}
