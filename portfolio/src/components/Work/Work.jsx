// Leerdoel 1 — fluid-grid-4 (fluidGrid plugin)
// Leerdoel 3 — filter-chip active state via CSS (.is-active in index.css)

import { useState } from 'react'
import { PROJECTS, FILTER_TAGS } from '../../data/projects'
import ProjectCard from './ProjectCard'
import { useInView } from '../../hooks/useInView'

export default function Work() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [ref, visible] = useInView(0.05)

  const filtered = PROJECTS.filter((p) =>
    activeFilter === 'All' ? true : p.tags.includes(activeFilter)
  )

  return (
    <section ref={ref} className="px-12 py-24 max-w-screen-xl mx-auto" id="work">
      <div className="mb-12">
        <p
          className={`font-mono text-xs uppercase tracking-widest text-accent mb-4
                      ${visible ? 'animate-slide-left' : 'opacity-0'}`}
        >
          Mijn werk
        </p>
        <h2
          className={`font-display tracking-tight text-ink mb-8
                      ${visible ? 'animate-fade-scale delay-1' : 'opacity-0'}`}
          style={{ fontSize: 'clamp(36px, 5vw, 60px)' }}
        >
          Mijn{' '}
          <em className="text-accent italic">projecten.</em>
        </h2>

        <div
          className={`flex gap-3 flex-wrap
                      ${visible ? 'animate-fade-scale delay-2' : 'opacity-0'}`}
        >
          {FILTER_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveFilter(tag)}
              className={`filter-chip ${activeFilter === tag ? 'is-active' : ''}`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="fluid-grid-4">
        {filtered.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
