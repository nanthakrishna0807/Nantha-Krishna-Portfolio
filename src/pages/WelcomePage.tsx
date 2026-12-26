import { useEffect, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, FolderGit2 } from 'lucide-react';
import portraitImg from '../assets/portfolio-portrait.jpg';
import { profile } from '../data/portfolioData';

const PARTICLES: Array<{
  id: number;
  left: string;
  top: string;
  size: string;
  dur: string;
  delay: string;
  dx: string;
  dy: string;
}> = [
  { id: 1, left: '12%', top: '22%', size: '3px', dur: '11s', delay: '0s', dx: '16px', dy: '-22px' },
  { id: 2, left: '24%', top: '72%', size: '4px', dur: '14s', delay: '1s', dx: '-14px', dy: '-26px' },
  { id: 3, left: '38%', top: '18%', size: '2px', dur: '10s', delay: '2s', dx: '18px', dy: '16px' },
  { id: 4, left: '54%', top: '80%', size: '3px', dur: '13s', delay: '0.5s', dx: '12px', dy: '-18px' },
  { id: 5, left: '66%', top: '14%', size: '3px', dur: '15s', delay: '1.8s', dx: '-18px', dy: '20px' },
  { id: 6, left: '78%', top: '76%', size: '2px', dur: '12s', delay: '0.8s', dx: '-12px', dy: '-24px' },
  { id: 7, left: '88%', top: '28%', size: '4px', dur: '16s', delay: '2.4s', dx: '-16px', dy: '-16px' },
  { id: 8, left: '8%', top: '54%', size: '2px', dur: '13s', delay: '1.2s', dx: '20px', dy: '-14px' },
];

export function WelcomePage() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.headlineRoles.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const mediaPointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!mediaPointer.matches || prefersReduced) return;

    const handleMove = (event: PointerEvent) => {
      const nx = (event.clientX / window.innerWidth - 0.5) * -18;
      const ny = (event.clientY / window.innerHeight - 0.5) * -14;
      setParallax({ x: nx, y: ny });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  const circuitStyle: CSSProperties = {
    '--px': `${parallax.x.toFixed(1)}px`,
    '--py': `${parallax.y.toFixed(1)}px`,
  } as CSSProperties;

  return (
    <section className="welcome-page" aria-labelledby="welcome-heading">
      {/* Subtle parallax circuit lines */}
      <div className="circuit-layer" style={circuitStyle} aria-hidden="true">
        <svg className="circuit-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <path className="circuit-trace" d="M 0 180 H 220 L 280 240 H 460" />
          <path className="circuit-pulse" d="M 0 180 H 220 L 280 240 H 460" />
          <circle cx="460" cy="240" r="3" fill="var(--accent)" />

          <path className="circuit-trace" d="M 0 720 H 190 L 260 650 H 520 L 580 710" />
          <path className="circuit-pulse" d="M 0 720 H 190 L 260 650 H 520 L 580 710" style={{ animationDelay: '-3s' }} />
          <circle cx="580" cy="710" r="3" fill="var(--accent)" />

          <path className="circuit-trace" d="M 1440 160 H 1220 L 1160 220 H 980" />
          <path className="circuit-pulse" d="M 1440 160 H 1220 L 1160 220 H 980" style={{ animationDelay: '-5s' }} />
          <circle cx="980" cy="220" r="3" fill="var(--accent)" />

          <path className="circuit-trace" d="M 1440 740 H 1180 L 1110 670 H 900" />
          <path className="circuit-pulse" d="M 1440 740 H 1180 L 1110 670 H 900" style={{ animationDelay: '-1.8s' }} />
          <circle cx="900" cy="670" r="3" fill="var(--accent)" />
        </svg>
      </div>

      {/* Subtle floating blue particles */}
      <div className="welcome-particles" aria-hidden="true">
        {PARTICLES.map((p) => {
          const style: CSSProperties = {
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            '--dur': p.dur,
            '--delay': p.delay,
            '--dx': p.dx,
            '--dy': p.dy,
          } as CSSProperties;
          return <span key={p.id} className="welcome-particle" style={style} />;
        })}
      </div>

      <div className="container hero-grid" style={{ position: 'relative', zIndex: 2 }}>
        <div className="hero-copy">
          <div className="hero-eyebrow welcome-animate-1">
            <span className="hero-dot" aria-hidden="true" />
            <span>Welcome to my portfolio</span>
          </div>

          <h1 id="welcome-heading" className="hero-name welcome-animate-2">
            {profile.name}{' '}
            <span style={{ color: 'var(--accent)', fontWeight: 500 }}>|</span>{' '}
            <span style={{ color: 'var(--highlight)', fontSize: '0.66em', fontWeight: 600 }}>
              IT Portfolio
            </span>
          </h1>

          <div className="welcome-animate-3">
            <div className="headline-ticker" aria-live="polite">
              <span key={roleIndex} className="headline-role-text">
                {profile.headlineRoles[roleIndex]}
              </span>
              <span className="headline-cursor" aria-hidden="true" />
            </div>
            <p className="headline-subline">{profile.headline}</p>
          </div>

          <div className="hero-cta-group welcome-animate-4">
            <Link to="/about" className="btn btn-primary btn-sweep">
              <span>Explore Portfolio</span>
              <ArrowRight size={17} />
            </Link>
            <Link to="/projects" className="btn btn-secondary">
              <FolderGit2 size={16} />
              <span>View Projects</span>
            </Link>
            <a
              href={profile.resume.url}
              download={profile.resume.filename}
              className="btn btn-ghost"
            >
              <Download size={16} />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        <div className="hero-portrait-wrap welcome-portrait-enter">
          <div className="portrait-spotlight" aria-hidden="true" />
          <div className="portrait-ring" aria-hidden="true" />
          <div className="portrait-ring-inner" aria-hidden="true" />
          <div className="portrait-frame">
            <img
              src={portraitImg}
              alt="Portrait of V. Nantha Krishna"
              className="portrait-img"
              width={1024}
              height={1280}
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
