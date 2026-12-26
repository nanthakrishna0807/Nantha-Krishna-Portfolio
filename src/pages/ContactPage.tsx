import { useState } from 'react';
import { Download, Mail, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { profile } from '../data/portfolioData';

type HubChannel = 'email' | 'github' | 'linkedin' | null;

export function ContactPage() {
  const [activeChannel, setActiveChannel] = useState<HubChannel>(null);

  return (
    <section className="page-section" aria-labelledby="contact-page-heading">
      <div className="container">
        <div className="page-header">
          <span className="section-label">Connection Hub</span>
          <h1 id="contact-page-heading" className="page-title">
            Let&apos;s connect
          </h1>
          <p className="section-subtitle">
            Reach out directly via email, GitHub, or LinkedIn for internships, collaborations, and opportunities.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-list">
            <a
              href={profile.emailHref}
              className={`contact-item${activeChannel === 'email' ? ' highlighted' : ''}`}
              onMouseEnter={() => setActiveChannel('email')}
              onMouseLeave={() => setActiveChannel(null)}
              onFocus={() => setActiveChannel('email')}
              onBlur={() => setActiveChannel(null)}
            >
              <span className="contact-icon" aria-hidden="true">
                <Mail size={19} />
              </span>
              <div>
                <span className="contact-label">Email</span>
                <span className="contact-value">{profile.email}</span>
              </div>
            </a>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`contact-item${activeChannel === 'github' ? ' highlighted' : ''}`}
              onMouseEnter={() => setActiveChannel('github')}
              onMouseLeave={() => setActiveChannel(null)}
              onFocus={() => setActiveChannel('github')}
              onBlur={() => setActiveChannel(null)}
            >
              <span className="contact-icon" aria-hidden="true">
                <GitHubIcon size={19} />
              </span>
              <div>
                <span className="contact-label">GitHub</span>
                <span className="contact-value">{profile.githubHandle}</span>
              </div>
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`contact-item${activeChannel === 'linkedin' ? ' highlighted' : ''}`}
              onMouseEnter={() => setActiveChannel('linkedin')}
              onMouseLeave={() => setActiveChannel(null)}
              onFocus={() => setActiveChannel('linkedin')}
              onBlur={() => setActiveChannel(null)}
            >
              <span className="contact-icon" aria-hidden="true">
                <LinkedInIcon size={19} />
              </span>
              <div>
                <span className="contact-label">LinkedIn</span>
                <span className="contact-value">{profile.linkedinLabel}</span>
              </div>
            </a>

            <div className="contact-item">
              <span className="contact-icon" aria-hidden="true">
                <MapPin size={19} />
              </span>
              <div>
                <span className="contact-label">Location</span>
                <span className="contact-value">{profile.location}</span>
              </div>
            </div>
          </div>

          <div className="contact-cta-card">
            {/* Connection Hub Visualizer */}
            <svg
              className="hub-svg"
              viewBox="0 0 420 155"
              role="img"
              aria-label="Connection diagram linking NK hub to Email, GitHub, and LinkedIn"
            >
              {/* Connecting lines with ambient pulses */}
              <g className={`hub-line-wrap${activeChannel === 'email' ? ' highlighted' : ''}`}>
                <path
                  d="M 62 78 C 145 78, 175 26, 280 26"
                  className={`hub-line${activeChannel === 'email' ? ' highlighted' : ''}`}
                />
                <path d="M 62 78 C 145 78, 175 26, 280 26" className="hub-pulse" />
              </g>

              <g className={`hub-line-wrap${activeChannel === 'github' ? ' highlighted' : ''}`}>
                <path
                  d="M 62 78 H 280"
                  className={`hub-line${activeChannel === 'github' ? ' highlighted' : ''}`}
                />
                <path
                  d="M 62 78 H 280"
                  className="hub-pulse"
                  style={{ animationDelay: '-1.6s' }}
                />
              </g>

              <g className={`hub-line-wrap${activeChannel === 'linkedin' ? ' highlighted' : ''}`}>
                <path
                  d="M 62 78 C 145 78, 175 130, 280 130"
                  className={`hub-line${activeChannel === 'linkedin' ? ' highlighted' : ''}`}
                />
                <path
                  d="M 62 78 C 145 78, 175 130, 280 130"
                  className="hub-pulse"
                  style={{ animationDelay: '-3.1s' }}
                />
              </g>

              {/* Central NK Hub Node */}
              <rect
                x="14"
                y="50"
                width="56"
                height="56"
                rx="14"
                fill="var(--bg-soft)"
                stroke="var(--accent)"
                strokeWidth="1.8"
              />
              <text
                x="42"
                y="83"
                textAnchor="middle"
                fill="var(--text-main)"
                fontFamily="Space Grotesk, sans-serif"
                fontWeight="700"
                fontSize="16"
              >
                NK
              </text>

              {/* Destination Channel Nodes */}
              <g>
                <rect
                  x="280"
                  y="10"
                  width="124"
                  height="32"
                  rx="8"
                  fill="var(--bg-soft)"
                  stroke={activeChannel === 'email' ? 'var(--accent)' : 'var(--border-strong)'}
                  strokeWidth={activeChannel === 'email' ? '2' : '1'}
                />
                <text
                  x="342"
                  y="31"
                  textAnchor="middle"
                  fill="var(--text-main)"
                  fontSize="12"
                  fontWeight="600"
                >
                  Email
                </text>
              </g>

              <g>
                <rect
                  x="280"
                  y="62"
                  width="124"
                  height="32"
                  rx="8"
                  fill="var(--bg-soft)"
                  stroke={activeChannel === 'github' ? 'var(--accent)' : 'var(--border-strong)'}
                  strokeWidth={activeChannel === 'github' ? '2' : '1'}
                />
                <text
                  x="342"
                  y="83"
                  textAnchor="middle"
                  fill="var(--text-main)"
                  fontSize="12"
                  fontWeight="600"
                >
                  GitHub
                </text>
              </g>

              <g>
                <rect
                  x="280"
                  y="114"
                  width="124"
                  height="32"
                  rx="8"
                  fill="var(--bg-soft)"
                  stroke={activeChannel === 'linkedin' ? 'var(--accent)' : 'var(--border-strong)'}
                  strokeWidth={activeChannel === 'linkedin' ? '2' : '1'}
                />
                <text
                  x="342"
                  y="135"
                  textAnchor="middle"
                  fill="var(--text-main)"
                  fontSize="12"
                  fontWeight="600"
                >
                  LinkedIn
                </text>
              </g>
            </svg>

            <div className="contact-cta-buttons">
              <a
                href={profile.emailHref}
                className="btn btn-primary btn-sweep"
                onMouseEnter={() => setActiveChannel('email')}
                onMouseLeave={() => setActiveChannel(null)}
                onFocus={() => setActiveChannel('email')}
                onBlur={() => setActiveChannel(null)}
              >
                <Mail size={16} />
                <span>Send Email</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                onMouseEnter={() => setActiveChannel('linkedin')}
                onMouseLeave={() => setActiveChannel(null)}
                onFocus={() => setActiveChannel('linkedin')}
                onBlur={() => setActiveChannel(null)}
              >
                <LinkedInIcon size={16} />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.resume.url}
                download={profile.resume.filename}
                className="btn btn-ghost"
              >
                <Download size={16} />
                <span>Resume ({profile.resume.formatLabel})</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
