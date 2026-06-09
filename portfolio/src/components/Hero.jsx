// Leerdoel 1 — token-shadow-glow (designTokens plugin)
// Leerdoel 2 — fadeInScale, slideInLeft, floatY, pulseDot

import { STATS } from '../data/projects'
import { useInView } from '../hooks/useInView'

export default function Hero() {
  const [ref, visible] = useInView(0.1)

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center px-12 pt-32 pb-20 overflow-hidden"
    >
      <div
        className="animate-float absolute top-[15%] right-[8%] w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--glow) 0%, transparent 70%)' }}
      />
      <div
        className="animate-float delay-3 absolute bottom-[20%] left-[5%] w-44 h-44 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--glow2) 0%, transparent 70%)' }}
      />

      <div className="relative max-w-3xl">
        <p
          className={`font-mono text-xs uppercase tracking-widest text-accent mb-6
                      flex items-center gap-2
                      ${visible ? 'animate-slide-left delay-1' : 'opacity-0'}`}
        >
          <span className="animate-pulse-dot inline-block w-1.5 h-1.5 rounded-full bg-accent" />
          Beschikbaar voor werk · Joey Hoeksema
        </p>

        <h1
          className={`font-display leading-none tracking-tight text-ink mb-8
                      ${visible ? 'animate-fade-scale delay-2' : 'opacity-0'}`}
          style={{ fontSize: 'clamp(52px, 8vw, 96px)' }}
        >
          Hoi, ik ben<br />
          <em className="text-accent italic">Joey</em>{' '}Hoeksema.
        </h1>

        <p
          className={`font-body text-lg leading-relaxed text-ink-muted max-w-lg mb-12
                      ${visible ? 'animate-fade-scale delay-3' : 'opacity-0'}`}
        >
          Front-end developer met een sterke basis in React, Tailwind, CSS,
          JavaScript, TypeScript en PHP. Ik bouw snelle, overzichtelijke
          interfaces met aandacht voor detail en schone code.
        </p>

        <div
          className={`flex gap-4 flex-wrap
                      ${visible ? 'animate-fade-scale delay-4' : 'opacity-0'}`}
        >
          <button
            className="px-8 py-3.5 bg-accent text-white font-body font-semibold text-sm
                       rounded-md cursor-pointer border-none tracking-wide
                       transition-all duration-200 ease-spring
                       hover:-translate-y-1 token-shadow-glow"
          >
            Bekijk werk →
          </button>
          <button
            className="px-8 py-3.5 bg-transparent text-ink font-body font-medium text-sm
                       rounded-md cursor-pointer border border-frame tracking-wide
                       transition-all duration-200 ease-spring
                       hover:-translate-y-1 hover:border-accent hover:text-accent"
          >
            Download CV
          </button>
        </div>

        <div
          className={`flex gap-12 mt-16 pt-12 border-t border-frame
                      ${visible ? 'animate-fade-scale delay-5' : 'opacity-0'}`}
        >
          {STATS.map(({ value, label }) => (
            <div key={label}>
              <div className="font-display text-4xl text-accent leading-none">{value}</div>
              <div className="font-mono text-xs text-ink-muted mt-1 uppercase tracking-widest">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
