import React from 'react';

export function InstituteCrest({ className = 'w-11 h-11' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="crestBg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f2544" />
          <stop offset="100%" stopColor="#1e3a6d" />
        </linearGradient>
        <linearGradient id="goldAccent" x1="12" y1="12" x2="52" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#crestBg)" />
      <rect
        x="5"
        y="5"
        width="54"
        height="54"
        rx="13"
        stroke="url(#goldAccent)"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      {/* Stylized Typewriter / Keyboard Keys */}
      <rect x="14" y="34" width="36" height="14" rx="4" fill="#ffffff" fillOpacity="0.12" stroke="#fbbf24" strokeWidth="1.5" />
      <circle cx="21" cy="39" r="1.8" fill="#fbbf24" />
      <circle cx="28" cy="39" r="1.8" fill="#fbbf24" />
      <circle cx="36" cy="39" r="1.8" fill="#fbbf24" />
      <circle cx="43" cy="39" r="1.8" fill="#fbbf24" />
      <rect x="22" y="43.5" width="20" height="2.4" rx="1.2" fill="#ffffff" fillOpacity="0.85" />
      {/* Stenography Nib / Quill */}
      <path
        d="M32 12L40 24L32 32L24 24L32 12Z"
        fill="url(#goldAccent)"
      />
      <path d="M32 12V25" stroke="#0f2544" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="32" cy="24" r="1.6" fill="#0f2544" />
    </svg>
  );
}

export function SkillProgressionGraphic() {
  const milestones = [
    {
      step: '01',
      speed: 'Foundation',
      title: 'Home Row & Finger Mastery',
      desc: 'Zero-look touch typing & shorthand stroke basics',
      color: '#1e3a6d',
    },
    {
      step: '02',
      speed: '35–45 WPM',
      title: 'Govt Skill Test Ready',
      desc: 'Clerk, Junior Assistant & Data Entry accuracy',
      color: '#d97706',
    },
    {
      step: '03',
      speed: '80–100 WPM',
      title: 'Stenography & Office Pro',
      desc: 'SSC Steno, High Court, Tally Prime & Excel mastery',
      color: '#059669',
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
            <div className="skill-node" style={{ backgroundColor: m.color }}>
              {m.step}
            </div>
            {idx < milestones.length - 1 && <div className="skill-connector" />}
            <div className="skill-content">
              <div className="skill-badge-row">
                <span className="skill-speed-pill" style={{ color: m.color, borderColor: `${m.color}33`, backgroundColor: `${m.color}12` }}>
                  {m.speed}
                </span>
                <h5>{m.title}</h5>
              </div>
              <p>{m.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
