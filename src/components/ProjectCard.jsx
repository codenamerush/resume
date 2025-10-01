import React from 'react'

export default function ProjectCard({ project, isExpanded, onClick }) {
  return (
    <article className={"project-card" + (isExpanded ? " expanded" : "")}
             role="button"
             tabIndex={0}
             onClick={onClick}
             onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } }}>
      <header className="project-header">
        <h3 className="project-title">{project.name}</h3>
        <span className="project-toggle" aria-hidden>
          {isExpanded ? '−' : '+'}
        </span>
      </header>
      <p className="project-summary">{project.summary}</p>
      {isExpanded && (
        <div className="project-details">
          <p>{project.details}</p>
          <div className="pills">
            {project.tech.map(t => (
              <span className="pill" key={t}>{t}</span>
            ))}
          </div>
        </div>
      )}
    </article>
  )
} 