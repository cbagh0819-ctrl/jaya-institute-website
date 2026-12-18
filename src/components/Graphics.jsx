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
