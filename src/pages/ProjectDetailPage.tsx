import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { GitHubIcon } from '../components/BrandIcons';
import { projects } from '../data/portfolioData';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <section className="page-section">
        <div className="container">
          <Link to="/projects" className="back-link">
            <ArrowLeft size={16} />
            <span>Back to Projects</span>
          </Link>
          <div className="detail-hero-card">
            <span className="section-label">Not Found</span>
            <h1 className="page-title" style={{ marginTop: '0.4rem' }}>
              Project not found
            </h1>
            <p className="section-subtitle" style={{ marginBottom: '1.5rem' }}>
              The project you requested does not exist or may have moved.
            </p>
            <Link to="/projects" className="btn btn-primary">
              View All Projects
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const hasValidRepo = Boolean(project.repoUrl && project.repoUrl.startsWith('http'));
  const hasValidLive = Boolean(project.liveUrl && project.liveUrl.startsWith('http'));
  const hasAnyLink = hasValidRepo || hasValidLive;

  return (
    <section className="page-section" aria-labelledby="project-detail-heading">
      <div className="container">
        <Link to="/projects" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        <div className="detail-hero-card">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              marginBottom: '0.9rem',
            }}
          >
            <span className="status-badge">{project.status}</span>
            <span className="featured-index">Project 0{project.featuredOrder}</span>
          </div>

          <h1 id="project-detail-heading" className="page-title">
            {project.title}
          </h1>
          <p className="section-subtitle" style={{ maxWidth: '72ch' }}>
            {project.summary}
          </p>

          {hasAnyLink && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.35rem' }}>
              {hasValidLive && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <ExternalLink size={15} />
                  <span>View Live Project</span>
                </a>
              )}
              {hasValidRepo && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <GitHubIcon size={15} />
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>
          )}
        </div>

        <div className="detail-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="detail-card">
              <h2>Overview</h2>
              <p>{project.overview}</p>
            </div>

            <div className="detail-card">
              <h2>My Role &amp; Contribution</h2>
              <p style={{ color: 'var(--highlight)', fontWeight: 600, marginBottom: '0.5rem' }}>
                {project.role}
              </p>
              <p>{project.contribution}</p>
              {project.highlights.length > 0 && (
                <ul className="modal-list" style={{ marginTop: '0.85rem' }}>
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="detail-card">
              <h2>Technology Stack</h2>
              {project.stackGroups && project.stackGroups.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
                  {project.stackGroups.map((group) => (
                    <div key={group.label}>
                      <h3
                        style={{
                          fontSize: '0.76rem',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                          color: 'var(--text-muted)',
                          marginBottom: '0.45rem',
                        }}
                      >
                        {group.label}
                      </h3>
                      <div className="tag-row" style={{ marginBottom: 0 }}>
                        {group.items.map((tech) => (
                          <span key={tech} className="tech-tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="tag-row" style={{ marginBottom: 0 }}>
                  {project.stack.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {hasAnyLink && (
              <div className="detail-card">
                <h2>Project Links</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {hasValidLive && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <ExternalLink size={15} />
                      <span>View Live Project</span>
                    </a>
                  )}
                  {hasValidRepo && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <GitHubIcon size={15} />
                      <span>View on GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
