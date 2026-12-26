import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Globe, GraduationCap, Sparkles, Target } from 'lucide-react';
import { educationEntries, profile } from '../data/portfolioData';

export function AboutPage() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'btech-it': true,
  });
  const [visibleMilestones, setVisibleMilestones] = useState<Record<string, boolean>>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const allVisible: Record<string, boolean> = {};
      educationEntries.forEach((e) => {
        allVisible[e.id] = true;
      });
      return allVisible;
    }
    return {};
  });
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-milestone-id');
            if (id) {
              setVisibleMilestones((prev) => ({ ...prev, [id]: true }));
              observer.unobserve(entry.target);
            }
          }
        });
      },
      { threshold: 0.16 }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="page-section" aria-labelledby="about-page-heading" style={{ position: 'relative' }}>
      {/* Developer blueprint animated background */}
      <div className="page-bg-layer" aria-hidden="true">
        <div className="blueprint-grid" />
        <div className="blueprint-intersections" />
        <svg className="blueprint-draw-svg" viewBox="0 0 1440 900" preserveAspectRatio="none">
          <path className="blueprint-line" d="M 60 120 H 1380" style={{ animationDelay: '0.05s' }} />
          <path className="blueprint-line" d="M 120 0 V 900" style={{ animationDelay: '0.18s' }} />
          <path className="blueprint-line" d="M 1320 0 V 900" style={{ animationDelay: '0.26s' }} />
          <path className="blueprint-line" d="M 60 760 H 1380" style={{ animationDelay: '0.32s' }} />
        </svg>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="page-header">
          <span className="section-label">About</span>
          <h1 id="about-page-heading" className="page-title">
            Undergraduate building practical software &amp; data skills
          </h1>
          <p className="section-subtitle">{profile.introduction}</p>
        </div>

        <div className="about-grid">
          <div className="about-card">
            {profile.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="stats-grid" aria-label="Quick profile facts">
            {profile.quickStats.map((stat) => (
              <div key={stat.label} className="stat-tile">
                <span className="stat-label">{stat.label}</span>
                <span className="stat-value">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="info-cards-grid">
          <div className="surface-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.5rem' }}>
              <Target size={18} style={{ color: 'var(--accent)' }} aria-hidden="true" />
              <h2 style={{ fontSize: '1.08rem', color: 'var(--text-main)' }}>Career Goals</h2>
            </div>
            <ul className="goal-list">
              {profile.careerGoals.map((goal) => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <div className="surface-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.75rem' }}>
                <Sparkles size={18} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                <h2 style={{ fontSize: '1.08rem', color: 'var(--text-main)' }}>Soft Skills</h2>
              </div>
              <div className="skill-chips">
                {profile.softSkills.map((skill) => (
                  <span key={skill} className="tech-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="surface-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.75rem' }}>
                <Globe size={18} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                <h2 style={{ fontSize: '1.08rem', color: 'var(--text-main)' }}>Languages</h2>
              </div>
              <div className="skill-chips">
                {profile.languages.map((language) => (
                  <span key={language} className="tech-tag">
                    {language}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sequential Expandable Education Timeline */}
        <div style={{ marginTop: '3.2rem' }}>
          <div className="section-header" style={{ marginBottom: '1.4rem' }}>
            <span className="section-label">Education</span>
            <h2 className="section-title">Academic timeline</h2>
            <p className="section-subtitle">Click any milestone to expand or collapse details.</p>
          </div>

          <div className="timeline" role="list" aria-label="Education timeline">
            {educationEntries.map((entry, idx) => {
              const isExpanded = Boolean(expandedIds[entry.id]);
              const isVisible = Boolean(visibleMilestones[entry.id]);
              return (
                <div
                  key={entry.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  data-milestone-id={entry.id}
                  className={`timeline-item reveal-item${isVisible ? ' is-visible' : ''}${isExpanded ? ' active' : ''}`}
                  style={{ transitionDelay: `${idx * 90}ms` }}
                  role="listitem"
                >
                  <span className="timeline-node" aria-hidden="true" />
                  <button
                    type="button"
                    className="timeline-card"
                    aria-expanded={isExpanded}
                    onClick={() => toggleItem(entry.id)}
                  >
                    <div className="timeline-header">
                      <div>
                        <div className="timeline-meta">
                          <span className="status-badge" style={{ gap: '0.35rem' }}>
                            <GraduationCap size={13} aria-hidden="true" />
                            {entry.badge}
                          </span>
                          <span className="timeline-period">{entry.period}</span>
                        </div>
                        <h3 className="timeline-role">{entry.title}</h3>
                        <p className="timeline-org">{entry.organization}</p>
                      </div>
                      <ChevronDown
                        size={19}
                        className={`chevron${isExpanded ? ' open' : ''}`}
                        aria-hidden="true"
                      />
                    </div>

                    <p className="timeline-summary">{entry.summary}</p>

                    <div className={`timeline-accordion${isExpanded ? ' open' : ''}`}>
                      <div className="timeline-accordion-inner">
                        <div className="timeline-details">
                          <ul>
                            {entry.details.map((detail) => (
                              <li key={detail}>{detail}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ marginTop: '2.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <Link to="/skills" className="btn btn-primary btn-sweep">
            <span>Explore Skills</span>
            <ArrowRight size={16} />
          </Link>
          <Link to="/experience" className="btn btn-secondary">
            <span>View Experience</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
