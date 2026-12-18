import React from 'react';

export function InstituteCrest({ className = 'w-11 h-11' }) {
  return (
    <img
      src="./images/official-logo.png"
      alt="Jaya Typewriting Institute Official Logo (Est. 1991)"
      className={className}
    />
  );
}

export function HeroBackdropGraphics() {
  return (
    <svg
      className="hero-bg-svg"
      viewBox="0 0 1200 700"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern id="heroGrid" width="44" height="44" patternUnits="userSpaceOnUse">
          <path
            d="M 44 0 L 0 0 0 44"
            fill="none"
            stroke="rgba(148, 163, 184, 0.12)"
            strokeWidth="1"
          />
          <circle cx="0" cy="0" r="1.5" fill="rgba(56, 189, 248, 0.25)" />
        </pattern>
        <radialGradient id="orbOrange" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f97316" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="orbCyan" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="orbGreen" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="700" fill="url(#heroGrid)" />
      <circle cx="960" cy="140" r="280" fill="url(#orbOrange)" />
      <circle cx="200" cy="540" r="260" fill="url(#orbCyan)" />
      <circle cx="720" cy="600" r="220" fill="url(#orbGreen)" />
      {/* Decorative circuit / wave lines */}
      <path
        d="M-40 520 C 180 420, 360 620, 620 480 C 860 350, 1020 440, 1240 310"
        stroke="rgba(56, 189, 248, 0.18)"
        strokeWidth="2"
      />
      <path
        d="M-40 560 C 210 470, 390 660, 660 520 C 900 390, 1050 480, 1240 360"
        stroke="rgba(249, 115, 22, 0.16)"
        strokeWidth="2"
      />
    </svg>
  );
}

export function CourseGraphicBanner({ courseId }) {
  const configs = {
    stenography: {
      bg: 'linear-gradient(135deg, #0f2544 0%, #1d4ed8 100%)',
      accent: '#fbbf24',
      label: '80–100 WPM',
      icon: (
        <svg viewBox="0 0 80 44" fill="none" className="course-svg-art">
          <path d="M12 30 Q 22 10, 32 28 T 52 24 T 70 16" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
          <path d="M14 36 H 66" stroke="rgba(255,255,255,0.25)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="32" cy="28" r="4" fill="#fbbf24" />
          <circle cx="52" cy="24" r="4" fill="#34d399" />
        </svg>
      ),
    },
    'manual-typing': {
      bg: 'linear-gradient(135deg, #ea580c 0%, #f59e0b 100%)',
      accent: '#ffffff',
      label: '35–45+ WPM',
      icon: (
        <svg viewBox="0 0 80 44" fill="none" className="course-svg-art">
          <rect x="8" y="10" width="12" height="10" rx="3" fill="rgba(255,255,255,0.9)" />
          <rect x="24" y="10" width="12" height="10" rx="3" fill="rgba(255,255,255,0.65)" />
          <rect x="40" y="10" width="12" height="10" rx="3" fill="rgba(255,255,255,0.9)" />
          <rect x="56" y="10" width="12" height="10" rx="3" fill="rgba(255,255,255,0.65)" />
          <rect x="14" y="25" width="52" height="9" rx="4" fill="#0f2544" fillOpacity="0.8" />
        </svg>
      ),
    },
    'tally-prime': {
      bg: 'linear-gradient(135deg, #047857 0%, #10b981 100%)',
      accent: '#fef08a',
      label: 'GST & Billing',
      icon: (
        <svg viewBox="0 0 80 44" fill="none" className="course-svg-art">
          <rect x="12" y="22" width="10" height="16" rx="2" fill="rgba(255,255,255,0.55)" />
          <rect x="28" y="14" width="10" height="24" rx="2" fill="rgba(255,255,255,0.8)" />
          <rect x="44" y="8" width="10" height="30" rx="2" fill="#fef08a" />
          <rect x="60" y="17" width="10" height="21" rx="2" fill="rgba(255,255,255,0.9)" />
        </svg>
      ),
    },
    'dca-excel': {
      bg: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
      accent: '#6ee7b7',
      label: 'Office & Excel',
      icon: (
        <svg viewBox="0 0 80 44" fill="none" className="course-svg-art">
          <rect x="10" y="8" width="60" height="28" rx="4" stroke="rgba(255,255,255,0.7)" strokeWidth="2" />
          <path d="M10 17 H70 M10 26 H70 M30 8 V36 M50 8 V36" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
          <rect x="31" y="18" width="18" height="7" fill="#34d399" fillOpacity="0.85" />
        </svg>
      ),
    },
    programming: {
      bg: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
      accent: '#38bdf8',
      label: 'C • C++ • Java',
      icon: (
        <svg viewBox="0 0 80 44" fill="none" className="course-svg-art">
          <path d="M26 12 L14 22 L26 32" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M54 12 L66 22 L54 32" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M44 10 L36 34" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
        </svg>
      ),
    },
    'video-editing': {
      bg: 'linear-gradient(135deg, #be185d 0%, #f97316 100%)',
      accent: '#ffffff',
      label: 'Pro Timeline',
      icon: (
        <svg viewBox="0 0 80 44" fill="none" className="course-svg-art">
          <rect x="10" y="10" width="24" height="10" rx="3" fill="rgba(255,255,255,0.85)" />
          <rect x="38" y="10" width="32" height="10" rx="3" fill="#fef08a" />
          <rect x="16" y="24" width="44" height="10" rx="3" fill="rgba(255,255,255,0.55)" />
          <line x1="42" y1="6" x2="42" y2="38" stroke="#38bdf8" strokeWidth="2.5" />
        </svg>
      ),
    },
  };

  const cfg = configs[courseId] || configs.stenography;

  return (
    <div className="course-graphic-banner" style={{ background: cfg.bg }}>
      <span className="course-graphic-pill" style={{ color: cfg.accent }}>
        {cfg.label}
      </span>
      {cfg.icon}
    </div>
  );
}

export function SkillProgressionGraphic() {
  const milestones = [
    {
      step: '01',
      speed: 'Foundation',
      title: 'Home Row & Finger Mastery',
      desc: 'Zero-look touch typing & shorthand stroke basics',
      color: '#2563eb',
      progress: 40,
    },
    {
      step: '02',
      speed: '35–45 WPM',
      title: 'Govt Skill Test Ready',
      desc: 'Clerk, Junior Assistant & Data Entry accuracy',
      color: '#f97316',
      progress: 72,
    },
    {
      step: '03',
      speed: '80–100 WPM',
      title: 'Stenography & Office Pro',
      desc: 'SSC Steno, High Court, Tally Prime & Excel mastery',
      color: '#10b981',
      progress: 100,
    },
  ];

  return (
    <div className="skill-graphic-card">
      <div className="skill-graphic-header">
        <span className="skill-graphic-eyebrow">Structured Skill Roadmap</span>
        <h4>From Beginner to Exam-Ready</h4>
      </div>
      <div className="skill-roadmap-list">
        {milestones.map((m, idx) => (
          <div key={m.step} className="skill-roadmap-item">
            <div
              className="skill-node"
              style={{
                background: `linear-gradient(135deg, ${m.color}, ${m.color}cc)`,
                boxShadow: `0 6px 16px ${m.color}44`,
              }}
            >
              {m.step}
            </div>
            {idx < milestones.length - 1 && <div className="skill-connector" />}
            <div className="skill-content">
              <div className="skill-badge-row">
                <span
                  className="skill-speed-pill"
                  style={{ color: m.color, borderColor: `${m.color}44`, backgroundColor: `${m.color}16` }}
                >
                  {m.speed}
                </span>
                <h5>{m.title}</h5>
              </div>
              <p>{m.desc}</p>
              <div className="skill-bar-track">
                <div
                  className="skill-bar-fill"
                  style={{ width: `${m.progress}%`, backgroundColor: m.color }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
