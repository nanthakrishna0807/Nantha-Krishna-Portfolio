import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clapperboard, Lightbulb, Send, Scissors } from 'lucide-react';
import capcutLogo from '../assets/capcut-logo.jpg';
import davinciResolveLogo from '../assets/davinci-resolve-logo.webp';

interface StageItem {
  id: 'ideas' | 'editing' | 'publishing';
  label: string;
  trackLabel: string;
  clipLeft: string;
  clipWidth: string;
  description: string;
  bullets: string[];
}

const WORKFLOW_STAGES: StageItem[] = [
  {
    id: 'ideas',
    label: 'Content Ideas',
    trackLabel: 'Track 01',
    clipLeft: '0%',
    clipWidth: '42%',
    description: 'Plan and develop concepts suited for short-form video formats across two social media channels.',
    bullets: [
      'Develop content ideas tailored for short-form viewing.',
      'Organize clips and structure the sequence before editing.',
    ],
  },
  {
    id: 'editing',
    label: 'Editing',
    trackLabel: 'Track 02',
    clipLeft: '28%',
    clipWidth: '48%',
    description: 'Create and edit short-form videos on both mobile and laptop using DaVinci Resolve and CapCut.',
    bullets: [
      'Assemble clips cleanly across laptop and mobile workflows.',
      'Edit videos using DaVinci Resolve and CapCut.',
    ],
  },
  {
    id: 'publishing',
    label: 'Publishing',
    trackLabel: 'Track 03',
    clipLeft: '58%',
    clipWidth: '42%',
    description: 'Finalize exports and prepare edited short-form videos for publishing on both channels.',
    bullets: [
      'Review final cuts and prepare videos for publishing.',
      'Maintain active publishing across two social media channels.',
    ],
  },
];

function StageIcon({ id }: { id: StageItem['id'] }) {
  if (id === 'ideas') return <Lightbulb size={16} aria-hidden="true" />;
  if (id === 'editing') return <Scissors size={16} aria-hidden="true" />;
  return <Send size={16} aria-hidden="true" />;
}

export function ContentCreatorPage() {
  const [activeStageId, setActiveStageId] = useState<StageItem['id']>('ideas');
  const activeStage = WORKFLOW_STAGES.find((s) => s.id === activeStageId) ?? WORKFLOW_STAGES[0];

  return (
    <section
      className="page-section"
      aria-labelledby="creator-page-heading"
      style={{ position: 'relative' }}
    >
      {/* Stylized Video-Editing Timeline Background */}
      <div className="media-bg-layer" aria-hidden="true">
        <div className="media-ruler-top" />
        <div className="media-playhead" />
        <div className="media-tracks-bottom">
          <div className="media-track-row">
            <span className="media-clip" style={{ left: '2%', width: '18%' }} />
            <span className="media-clip" style={{ left: '23%', width: '26%' }} />
            <span className="media-clip" style={{ left: '53%', width: '14%' }} />
            <span className="media-clip" style={{ left: '72%', width: '24%' }} />
          </div>
          <div className="media-track-row">
            <span className="media-clip" style={{ left: '8%', width: '32%' }} />
            <span className="media-clip" style={{ left: '46%', width: '22%' }} />
            <span className="media-clip" style={{ left: '76%', width: '18%' }} />
          </div>
          <div className="media-track-row">
            <svg className="media-waveform-svg" viewBox="0 0 1200 24" preserveAspectRatio="none">
              <path
                d="M0 12 L20 6 L40 18 L60 4 L80 20 L100 9 L120 15 L140 7 L160 17 L180 5 L200 19 L220 10 L240 14 L260 6 L280 18 L300 11 L320 13 L340 5 L360 19 L380 8 L400 16 L420 4 L440 20 L460 10 L480 14 L500 7 L520 17 L540 5 L560 19 L580 11 L600 13 L620 6 L640 18 L660 8 L680 16 L700 4 L720 20 L740 10 L760 14 L780 7 L800 17 L820 5 L840 19 L860 9 L880 15 L900 6 L920 18 L940 11 L960 13 L980 5 L1000 19 L1020 8 L1040 16 L1060 4 L1080 20 L1100 10 L1120 14 L1140 7 L1160 17 L1180 10 L1200 12"
                fill="none"
                stroke="rgba(112, 199, 255, 0.55)"
                strokeWidth="1.2"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <Link to="/experience" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Experience</span>
        </Link>

        <div className="page-header">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem', marginBottom: '0.8rem' }}>
            <span className="status-badge" style={{ gap: '0.35rem' }}>
              <Clapperboard size={13} aria-hidden="true" />
              November 8, 2026 – Present
            </span>
          </div>
          <h1 id="creator-page-heading" className="page-title">
            Independent Content Creator
          </h1>
          <p className="section-subtitle">
            Run two social media channels, creating and editing short-form videos on mobile and laptop.
          </p>
        </div>

        <div className="about-card" style={{ marginBottom: '2.2rem', maxWidth: '820px' }}>
          <p>
            I run two social media channels where I create and edit short-form videos across both mobile and laptop workflows. My process focuses on developing content ideas, assembling clips, and preparing videos for publishing.
          </p>
          <p style={{ color: 'var(--highlight)', fontWeight: 500 }}>
            Editing tools: DaVinci Resolve and CapCut
          </p>
        </div>

        {/* Interactive 3-Stage Workflow Timeline */}
        <div style={{ marginBottom: '2.6rem' }}>
          <div className="section-header" style={{ marginBottom: '1.2rem' }}>
            <span className="section-label">Workflow</span>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 2.6vw, 1.85rem)' }}>
              Production timeline
            </h2>
            <p className="section-subtitle">
              Select a stage to highlight its track and view the corresponding activity.
            </p>
          </div>

          <div className="stage-tracks" role="tablist" aria-label="Content creation workflow stages">
            {WORKFLOW_STAGES.map((stage) => {
              const isActive = stage.id === activeStageId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`stage-track-btn${isActive ? ' active' : ''}`}
                  onClick={() => setActiveStageId(stage.id)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', minWidth: '170px' }}>
                    <span style={{ color: 'var(--accent)', display: 'inline-flex' }}>
                      <StageIcon id={stage.id} />
                    </span>
                    <div>
                      <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        {stage.trackLabel}
                      </span>
                      <span style={{ fontWeight: 600, fontSize: '0.96rem' }}>{stage.label}</span>
                    </div>
                  </div>

                  <div className="stage-track-bar" aria-hidden="true">
                    <span
                      className="stage-track-fill"
                      style={{ left: stage.clipLeft, width: stage.clipWidth }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="stage-detail-panel" role="tabpanel" aria-live="polite">
            <h3 style={{ fontSize: '1.1rem', color: 'var(--highlight)', marginBottom: '0.45rem' }}>
              {activeStage.label}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '0.7rem' }}>
              {activeStage.description}
            </p>
            <ul className="modal-list">
              {activeStage.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Editing Tool Cards */}
        <div>
          <div className="section-header" style={{ marginBottom: '1.2rem' }}>
            <span className="section-label">Editing Tools</span>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 2.6vw, 1.85rem)' }}>
              Software I use
            </h2>
          </div>

          <div className="tool-cards-grid">
            {/* DaVinci Resolve Card */}
            <article className="tool-card" tabIndex={0}>
              <div
                className="tool-logo-box"
                style={{ background: '#080A0F', borderColor: 'rgba(112, 199, 255, 0.18)' }}
              >
                <img
                  src={davinciResolveLogo}
                  alt="DaVinci Resolve logo"
                  className="tool-logo-img"
                  style={{ maxHeight: '84px', borderRadius: '14px' }}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div>
                <h3 style={{ fontSize: '1.12rem', color: 'var(--text-main)', marginBottom: '0.3rem' }}>
                  DaVinci Resolve
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Laptop editing workflow for assembling clips and preparing videos for publishing.
                </p>
              </div>
              <div className="tool-timeline-bar" aria-hidden="true">
                <span className="tool-timeline-pulse" />
              </div>
            </article>

            {/* CapCut Card */}
            <article className="tool-card" tabIndex={0}>
              <div
                className="tool-logo-box"
                style={{ background: '#FFFFFF', borderColor: 'rgba(112, 199, 255, 0.24)' }}
              >
                <img
                  src={capcutLogo}
                  alt="CapCut logo"
                  className="tool-logo-img"
                  style={{ maxHeight: '72px' }}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div>
                <h3 style={{ fontSize: '1.12rem', color: 'var(--text-main)', marginBottom: '0.3rem' }}>
                  CapCut
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Mobile and laptop short-form video editing for quick clip assembly and publishing.
                </p>
              </div>
              <div className="tool-timeline-bar" aria-hidden="true">
                <span className="tool-timeline-pulse" />
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
