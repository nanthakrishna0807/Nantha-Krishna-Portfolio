import { useMemo, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { projects } from '../data/portfolioData';

export function ProjectsPage() {
  const orderedProjects = useMemo(
    () => [...projects].sort((a, b) => a.featuredOrder - b.featuredOrder),
    []
  );

  const handleCardPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--card-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--card-y', `${event.clientY - rect.top}px`);
  };

  return (
    <section className="page-section" aria-labelledby="projects-page-heading" style={{ position: 'relative' }}>
      {/* Software workspace dotted grid + edge connection paths */}
      <div className="page-bg-layer" aria-hidden="true">
        <div className="workspace-dots" />
        <svg className="edge-paths-svg" viewBox="0 0 1440 900" preserveAspectRatio="none">
          <path className="edge-path-line" d="M 0 120 H 110 L 140 150 V 480" />
          <path className="edge-path-pulse" d="M 0 120 H 110 L 140 150 V 480" />
          <path className="edge-path-line" d="M 1440 780 H 1330 L 1300 750 V 420" />
          <path className="edge-path-pulse" d="M 1440 780 H 1330 L 1300 750 V 420" style={{ animationDelay: '-5s' }} />
        </svg>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="page-header">
          <span className="section-label">Projects Workspace</span>
          <h1 id="projects-page-heading" className="page-title">
            Featured work &amp; active builds
          </h1>
          <p className="section-subtitle">
            Select any project to view its full overview, role, technology stack, and available links.
          </p>
        </div>

        <div className="projects-grid">
          {orderedProjects.map((project) => {
            const hasValidLive = Boolean(project.liveUrl && project.liveUrl.startsWith('http'));
            return (
              <article
                key={project.id}
                className="project-card glow-card"
                onPointerMove={handleCardPointerMove}
              >
                <div>
                  <div className="project-card-top">
                    <span className="status-badge">{project.status}</span>
                    <span className="featured-index">0{project.featuredOrder}</span>
                  </div>

                  <h2 className="project-title">
                    <Link
                      to={`/projects/${project.slug}`}
                      style={{ color: 'inherit', textDecoration: 'none' }}
                    >
                      {project.title}
                    </Link>
                  </h2>
                  <p className="project-summary">{project.summary}</p>

                  {project.stack.length > 0 && (
                    <div className="tag-row">
                      {project.stack.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div
                  className="project-card-footer"
                  style={{ flexWrap: 'wrap', gap: '0.6rem' }}
                >
                  <Link
                    to={`/projects/${project.slug}`}
                    className="btn btn-secondary btn-sm"
                  >
                    <span>View Details</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>

                  {hasValidLive && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <ExternalLink size={14} aria-hidden="true" />
                      <span>View Live Project</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
