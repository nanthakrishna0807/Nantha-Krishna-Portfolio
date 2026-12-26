import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Filter, X } from 'lucide-react';
import {
  projects,
  skillCategories,
  skillMatchAliases,
  type ProjectItem,
} from '../data/portfolioData';

function matchesSkill(project: ProjectItem, selectedSkill: string): boolean {
  const normalizedSelected = selectedSkill.trim().toLowerCase();
  const candidates = skillMatchAliases[normalizedSelected] ?? [normalizedSelected];
  return project.stack.some((tech) => {
    const normalizedTech = tech.trim().toLowerCase();
    return candidates.some((c) => normalizedTech === c || normalizedTech.includes(c));
  });
}

const ARCH_CONNECTIONS: Array<{ id: string; from: string; to: string; d: string }> = [
  { id: 'c-fe-be', from: 'frontend', to: 'backend', d: 'M 250 65 L 500 65' },
  { id: 'c-be-db', from: 'backend', to: 'databases', d: 'M 500 65 L 750 65' },
  { id: 'c-prog-be', from: 'programming', to: 'backend', d: 'M 250 185 L 500 65' },
  { id: 'c-ai-be', from: 'ai-analytics', to: 'backend', d: 'M 500 185 L 500 65' },
  { id: 'c-tools-db', from: 'tools', to: 'databases', d: 'M 750 185 L 750 65' },
  { id: 'c-ai-db', from: 'ai-analytics', to: 'databases', d: 'M 500 185 L 750 65' },
];

export function SkillsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('frontend');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const selectedCategoryObj = useMemo(
    () => skillCategories.find((c) => c.id === activeCategory) ?? skillCategories[0],
    [activeCategory]
  );

  const matchingProjects = useMemo(() => {
    if (!selectedSkill) return [];
    return [...projects]
      .sort((a, b) => a.featuredOrder - b.featuredOrder)
      .filter((p) => matchesSkill(p, selectedSkill));
  }, [selectedSkill]);

  const countProjectsForSkill = (skill: string) =>
    projects.filter((p) => matchesSkill(p, skill)).length;

  const orderedArchCategories = useMemo(() => {
    const order = ['frontend', 'backend', 'databases', 'programming', 'ai-analytics', 'tools'];
    return order
      .map((id) => skillCategories.find((cat) => cat.id === id))
      .filter((cat): cat is NonNullable<typeof cat> => Boolean(cat));
  }, []);

  return (
    <section className="page-section" aria-labelledby="skills-page-heading">
      <div className="container">
        <div className="page-header">
          <span className="section-label">Skills Architecture</span>
          <h1 id="skills-page-heading" className="page-title">
            Interactive system stack
          </h1>
          <p className="section-subtitle">
            Select a layer in the architecture diagram to trace its connections and explore verified project associations.
          </p>
        </div>

        {/* Interactive Architecture Diagram */}
        <div className="arch-wrapper" aria-label="Skill architecture diagram">
          <div className="arch-diagram">
            <svg className="arch-svg" viewBox="0 0 1000 250" preserveAspectRatio="none" aria-hidden="true">
              {ARCH_CONNECTIONS.map((conn) => {
                const isActive = conn.from === activeCategory || conn.to === activeCategory;
                return (
                  <g key={conn.id}>
                    <path d={conn.d} className={`arch-line${isActive ? ' active' : ''}`} />
                    {isActive && <path d={conn.d} className="arch-pulse-line" />}
                  </g>
                );
              })}
            </svg>

            {orderedArchCategories.map((category) => {
              const isActive = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  type="button"
                  className={`arch-node${isActive ? ' active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => {
                    setActiveCategory(category.id);
                    setSelectedSkill(null);
                  }}
                >
                  <span className="arch-node-title">{category.label}</span>
                  <span className="arch-node-meta">{category.skills.length} skills</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Revealed Skills Panel for Active Architecture Node */}
        <div className="skill-group-card" style={{ borderColor: 'var(--border-strong)' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.6rem',
              marginBottom: '0.9rem',
            }}
          >
            <h2 className="skill-group-title" style={{ marginBottom: 0 }}>
              {selectedCategoryObj.label}
            </h2>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Select a skill to filter associated projects
            </span>
          </div>

          <div className="skill-chips">
            {selectedCategoryObj.skills.map((skill) => {
              const matchCount = countProjectsForSkill(skill);
              const isSelected = selectedSkill === skill;
              return (
                <button
                  key={skill}
                  type="button"
                  className={`skill-chip${isSelected ? ' selected' : ''}`}
                  onClick={() => setSelectedSkill((prev) => (prev === skill ? null : skill))}
                  aria-pressed={isSelected}
                  title={
                    matchCount > 0
                      ? `Show ${matchCount} verified project${matchCount === 1 ? '' : 's'} using ${skill}`
                      : `No verified project links yet for ${skill}`
                  }
                >
                  <span>{skill}</span>
                  {matchCount > 0 && (
                    <span className="skill-chip-count" aria-label={`${matchCount} projects`}>
                      {matchCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {selectedSkill && (
          <div className="skills-projects-panel" role="status" aria-live="polite">
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <Filter size={17} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                <span style={{ fontSize: '0.96rem' }}>
                  Verified projects using <strong>{selectedSkill}</strong> ({matchingProjects.length})
                </span>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setSelectedSkill(null)}
              >
                <X size={14} />
                <span>Clear selection</span>
              </button>
            </div>

            {matchingProjects.length === 0 ? (
              <p style={{ marginTop: '0.9rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                No completed projects currently list <strong>{selectedSkill}</strong> in their verified stack.
              </p>
            ) : (
              <div className="skills-projects-grid">
                {matchingProjects.map((project) => (
                  <Link
                    key={project.id}
                    to={`/projects/${project.slug}`}
                    className="mini-project-card"
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                      }}
                    >
                      <span className="status-badge">{project.status}</span>
                      <ArrowUpRight size={16} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                    </div>
                    <h3 style={{ fontSize: '1.04rem', color: 'var(--text-main)' }}>
                      {project.title}
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      {project.summary}
                    </p>
                    <div className="tag-row" style={{ marginBottom: 0, marginTop: '0.2rem' }}>
                      {project.stack.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
