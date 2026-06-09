// Leerdoel 2 — animate-float op floating badge

import { useInView } from '../hooks/useInView'

const STAGGER_DELAYS = ['delay-2', 'delay-3', 'delay-4']

const PARAGRAPHS = [
  "Ik ben Joey Hoeksema, front-end developer met passie voor het bouwen van moderne webapplicaties. Of het nu gaat om een React-interface, een Tailwind design system of een PHP-backend — ik vind energie in het schrijven van code die leesbaar, onderhoudbaar en visueel sterk is.",
  "Mijn sterke punten liggen in React, Tailwind CSS, CSS, JavaScript, TypeScript en PHP. Ik combineer frontend en backend waar nodig, en hecht veel waarde aan consistente styling, vloeiende animaties en een goede gebruikerservaring.",
  "Dit portfolio is onderdeel van mijn keuzedeel en laat zien wat ik kan met Tailwind's Plugin API, custom keyframes en complexe UI-patronen — puur met CSS en React, zonder externe animatie-libraries.",
]

export default function About() {
  const [ref, visible] = useInView(0.1)

  return (
    <section ref={ref} className="px-12 py-24 max-w-screen-xl mx-auto" id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className={`relative ${visible ? 'animate-fade-scale delay-1' : 'opacity-0'}`}>
          <div
            className="w-full rounded-2xl overflow-hidden flex items-center justify-center"
            style={{
              paddingBottom: '100%',
              background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent2) 100%)',
              position: 'relative',
            }}
          >
            <span
              style={{
                position: 'absolute', inset: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 80,
              }}
            >
              👨‍💻
            </span>
          </div>

          <div
            className="animate-float absolute -right-4 bottom-6 bg-bg-card border border-frame
                       rounded-xl px-5 py-3 shadow-card"
          >
            <div className="font-mono text-xs text-accent uppercase tracking-widest mb-0.5">
              React
            </div>
            <div className="font-display text-2xl text-ink">&amp; Tailwind</div>
          </div>
        </div>

        <div>
          <p
            className={`font-mono text-xs uppercase tracking-widest text-accent mb-4
                        ${visible ? 'animate-slide-left' : 'opacity-0'}`}
          >
            Over mij
          </p>
          <h2
            className={`font-display tracking-tight text-ink mb-6
                        ${visible ? 'animate-fade-scale delay-1' : 'opacity-0'}`}
            style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}
          >
            Ik bouw het web met{' '}
            <em className="text-accent italic">passie.</em>
          </h2>

          {PARAGRAPHS.map((text, i) => (
            <p
              key={i}
              className={`font-body text-sm leading-relaxed text-ink-muted mb-4
                          ${visible ? `animate-fade-scale ${STAGGER_DELAYS[i]}` : 'opacity-0'}`}
            >
              {text}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
