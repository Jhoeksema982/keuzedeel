// Leerdoel 2 — skill-fill CSS transition op width

export default function SkillBar({ skill, animate }) {
  return (
    <div className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <span className="font-body text-sm font-medium text-ink">{skill.name}</span>
        <span className="font-mono text-xs text-accent">{skill.level}%</span>
      </div>
      <div className="h-1 rounded-full bg-frame overflow-hidden">
        <div
          className="skill-fill h-full rounded-full"
          style={{
            width: animate ? `${skill.level}%` : '0%',
            background: 'linear-gradient(90deg, var(--accent), var(--accent2))',
          }}
        />
      </div>
    </div>
  )
}
