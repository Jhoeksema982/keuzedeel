// Leerdoel 2 — fadeInScale met stagger delay
// Leerdoel 3 — parent-hover pattern (.project-card in index.css)

import { useInView } from '../../hooks/useInView'

const STAGGER_DELAYS = ['delay-1', 'delay-2', 'delay-3', 'delay-4', 'delay-5', 'delay-6']

export default function ProjectCard({ project, index }) {
  const [ref, visible] = useInView(0.1)
  const delay = STAGGER_DELAYS[Math.min(index, STAGGER_DELAYS.length - 1)]

  return (
    <article
      ref={ref}
      className={`project-card relative bg-bg-card border border-frame rounded-xl p-9 cursor-pointer
                  transition-all duration-300 ease-spring
                  hover:-translate-y-1.5 hover:shadow-glow-lg
                  ${visible ? `animate-fade-scale ${delay}` : 'opacity-0'}`}
      style={{ '--card-accent': project.accentColor }}
    >
      <div
        className="card-overlay absolute top-0 left-0 right-0 h-0.5 rounded-t-xl"
        style={{ background: project.accentColor }}
      />

      <div className="flex justify-between items-start mb-5">
        <span className="card-num font-display text-5xl leading-none text-frame">
          {project.num}
        </span>
        <span className="font-mono text-xs text-ink-muted tracking-widest">
          {project.year}
        </span>
      </div>

      <h3 className="font-display text-2xl text-ink tracking-tight mb-3">
        {project.title}
      </h3>

      <p className="font-body text-sm leading-relaxed text-ink-muted mb-6">
        {project.desc}
      </p>

      <div className="flex gap-2 flex-wrap">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-xs px-2.5 py-1 rounded-full border border-frame text-ink-muted tracking-wide"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="card-reveal mt-6">
        <span
          className="font-body text-xs font-semibold tracking-widest uppercase"
          style={{ color: project.accentColor }}
        >
          Bekijk case study →
        </span>
      </div>
    </article>
  )
}
