// Leerdoel 2 — skill-fill transition + fadeInScale
// Leerdoel 3 — hover states via Tailwind modifiers

import { SKILLS, LEARGOALS } from '../../data/projects'
import SkillBar from './SkillBar'
import { useInView } from '../../hooks/useInView'

export default function Skills() {
  const [ref, visible] = useInView(0.1)

  return (
    <section
      ref={ref}
      className="border-y border-frame py-24"
      style={{ background: 'var(--bg-card)' }}
      id="skills"
    >
      <div className="px-12 max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <p
              className={`font-mono text-xs uppercase tracking-widest text-accent mb-4
                          ${visible ? 'animate-slide-left' : 'opacity-0'}`}
            >
              Technische expertise
            </p>
            <h2
              className={`font-display tracking-tight text-ink mb-12
                          ${visible ? 'animate-fade-scale delay-1' : 'opacity-0'}`}
              style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}
            >
              Mijn{' '}
              <em className="text-accent italic">stack.</em>
            </h2>
            <div className={`${visible ? 'animate-fade-scale delay-2' : 'opacity-0'}`}>
              {SKILLS.map((skill) => (
                <SkillBar key={skill.name} skill={skill} animate={visible} />
              ))}
            </div>
          </div>

          <div
            className={`flex flex-col justify-center gap-4
                        ${visible ? 'animate-fade-scale delay-3' : 'opacity-0'}`}
          >
            {LEARGOALS.map((goal) => (
              <div
                key={goal.num}
                className="project-card flex gap-5 items-start p-6 rounded-xl border border-frame
                           transition-all duration-300 ease-spring
                           hover:translate-x-1.5 hover:border-accent cursor-default"
                style={{ background: 'var(--bg)' }}
              >
                <span className="card-num font-display text-3xl text-frame leading-none flex-shrink-0">
                  {goal.num}
                </span>
                <div>
                  <div className="font-body font-semibold text-sm text-ink mb-1.5">
                    {goal.title}
                  </div>
                  <div className="font-body text-xs leading-relaxed text-ink-muted">
                    {goal.body}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
