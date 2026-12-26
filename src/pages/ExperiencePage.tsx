import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, Briefcase, ChevronDown, Eye, Presentation, Wrench, X } from 'lucide-react';
import { experienceEntries, type TimelineEntry } from '../data/portfolioData';

function getEntryIcon(type: TimelineEntry['type']) {
  switch (type) {
    case 'internship':
      return <Briefcase size={13} aria-hidden="true" />;
    case 'workshop':
      return <Wrench size={13} aria-hidden="true" />;
    case 'conference':
      return <Presentation size={13} aria-hidden="true" />;
    default:
      return <Award size={13} aria-hidden="true" />;
  }
}

export function ExperiencePage() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'nexilla-intern': true,
    'intl-conf-loan': true,
  });
  const [visibleCount, setVisibleCount] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? experienceEntries.length
      : 1
  );
  const [lightboxCert, setLightboxCert] = useState<{ src: string; title: string } | null>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-index') ?? '0');
            setVisibleCount((prev) => Math.max(prev, idx + 1));
          }
        });
      },
      { threshold: 0.25 }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Accessible Escape & focus handling for certificate lightbox
  useEffect(() => {
    if (!lightboxCert) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxCert(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [lightboxCert]);

  const lineProgress = Math.min(1, visibleCount / experienceEntries.length);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="page-section" aria-labelledby="experience-page-heading">
      <div className="container">
        <div className="page-header">
          <span className="section-label">Experience &amp; Achievements</span>
          <h1 id="experience-page-heading" className="page-title">
            Development timeline
          </h1>
          <p className="section-subtitle">
            Select any milestone to highlight and expand its connected details.
          </p>
        </div>

        <div
          className="timeline-draw"
          role="list"
          aria-label="Experience and certifications timeline"
          style={{ '--line-progress': String(lineProgress) } as CSSProperties}
        >
          <div className="timeline-track-line" aria-hidden="true">
            <div className="timeline-progress-line" />
          </div>

          {experienceEntries.map((entry, idx) => {
            const isExpanded = Boolean(expandedIds[entry.id]);
            const hasFile = Boolean(entry.fileUrl && entry.fileUrl.length > 0);
            const isVisible = idx < visibleCount;
            return (
              <div
                key={entry.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                data-index={idx}
                className={`timeline-item reveal-item${isVisible ? ' is-visible' : ''}${isExpanded ? ' active' : ''}`}
                style={{ transitionDelay: `${Math.min(idx * 70, 280)}ms` }}
                role="listitem"
              >
                <span className="timeline-node" aria-hidden="true" />
                <div className="timeline-card" style={{ padding: 0 }}>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleItem(entry.id)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      background: 'transparent',
                      border: 'none',
                      padding: '1.25rem 1.4rem',
                      color: 'inherit',
                      borderRadius: '16px',
                      cursor: 'pointer',
                    }}
                  >
                    <div className="timeline-header">
                      <div>
                        <div className="timeline-meta">
                          <span className="status-badge" style={{ gap: '0.35rem' }}>
                            {getEntryIcon(entry.type)}
                            {entry.badge}
                          </span>
                          <span className="timeline-period">{entry.period}</span>
                        </div>
                        <h2 className="timeline-role">{entry.title}</h2>
                        <p className="timeline-org">{entry.organization}</p>
                      </div>
                      <ChevronDown
                        size={19}
                        className={`chevron${isExpanded ? ' open' : ''}`}
                        aria-hidden="true"
                      />
                    </div>

                    <p className="timeline-summary">{entry.summary}</p>
                  </button>

                  <div className={`timeline-accordion${isExpanded ? ' open' : ''}`}>
                    <div className="timeline-accordion-inner">
                      <div
                        className="timeline-details"
                        style={{ marginTop: 0, padding: '0.85rem 1.4rem 1.25rem' }}
                      >
                        {entry.details.length > 0 && (
                          <ul>
                            {entry.details.map((detail) => (
                              <li key={detail}>{detail}</li>
                            ))}
                          </ul>
                        )}

                        {hasFile && isExpanded && (
                          <div style={{ marginTop: entry.details.length > 0 ? '1rem' : '0.2rem' }}>
                            <div
                              style={{
                                borderRadius: '12px',
                                border: '1px solid var(--border)',
                                background: 'var(--bg-soft)',
                                padding: '0.5rem',
                                maxWidth: '640px',
                              }}
                            >
                              <img
                                src={entry.fileUrl}
                                alt={`${entry.title} — ${entry.organization} certificate`}
                                style={{
                                  width: '100%',
                                  height: 'auto',
                                  borderRadius: '8px',
                                  display: 'block',
                                }}
                                loading="lazy"
                                decoding="async"
                              />
                            </div>

                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              style={{ marginTop: '0.85rem' }}
                              onClick={() =>
                                setLightboxCert({
                                  src: entry.fileUrl as string,
                                  title: `${entry.title} — ${entry.organization}`,
                                })
                              }
                            >
                              <Eye size={15} aria-hidden="true" />
                              <span>View Certificate</span>
                            </button>
                          </div>
                        )}

                        {entry.id === 'independent-creator' && (
                          <Link
                            to="/content-creator"
                            className="btn btn-primary btn-sm"
                            style={{ marginTop: '0.85rem' }}
                          >
                            <span>Open Content Creator Page</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Accessible Certificate Lightbox */}
      {lightboxCert && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxCert(null);
          }}
        >
          <div
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-lightbox-title"
            style={{ width: 'min(960px, 100%)', padding: '1.25rem' }}
          >
            <div
              className="modal-header"
              style={{ alignItems: 'center', marginBottom: '0.9rem' }}
            >
              <h3
                id="cert-lightbox-title"
                style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-main)' }}
              >
                {lightboxCert.title}
              </h3>
              <button
                ref={closeBtnRef}
                type="button"
                className="icon-btn"
                onClick={() => setLightboxCert(null)}
                aria-label="Close certificate view"
              >
                <X size={18} />
              </button>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--bg-soft)',
                borderRadius: '12px',
                border: '1px solid var(--border)',
                padding: '0.5rem',
              }}
            >
              <img
                src={lightboxCert.src}
                alt={lightboxCert.title}
                style={{
                  width: '100%',
                  height: 'auto',
                  maxHeight: '76vh',
                  objectFit: 'contain',
                  borderRadius: '8px',
                  display: 'block',
                }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
