import './About.css';

const TECHNOLOGIES = ['React.js', 'JavaScript', 'HTML', 'CSS', 'Vite'];

const PROFILE_HIGHLIGHTS = [
  {
    label: 'Target Role',
    value: 'Frontend Developer (Fresher)',
  },
  {
    label: 'Focus',
    value: 'Responsive & User-Friendly Web Interfaces',
  },
  {
    label: 'Academic Project',
    value: 'AI-Based Lost and Found Item Detection and Matching System',
  },
];

export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      <div className="about__container">
        <div className="about__header">
          <span className="about__eyebrow">Introduction</span>
          <h2 id="about-heading" className="about__title">
            About Me
          </h2>
          <span className="about__accent-bar" aria-hidden="true" />
        </div>

        <div className="about__grid">
          <div className="about__story">
            <p className="about__paragraph">
              I&apos;m <strong className="about__highlight">Bhavya Sri</strong>,
              an aspiring <strong className="about__highlight">Frontend Developer (Fresher)</strong>{' '}
              with a strong interest in building responsive, accessible, and
              user-friendly web interfaces. I enjoy turning clear design
              layouts into structured, maintainable frontend experiences.
            </p>

            <p className="about__paragraph">
              My technical foundation includes hands-on exposure to{' '}
              <strong className="about__highlight">React.js</strong>,{' '}
              <strong className="about__highlight">JavaScript</strong>,{' '}
              <strong className="about__highlight">HTML</strong>,{' '}
              <strong className="about__highlight">CSS</strong>, and{' '}
              <strong className="about__highlight">Vite</strong>. I have also
              worked on an academic project, the{' '}
              <strong className="about__highlight">
                AI-Based Lost and Found Item Detection and Matching System
              </strong>
              , strengthening my ability to connect practical problem-solving
              with clean user-facing workflows.
            </p>
          </div>

          <aside className="about__card" aria-label="Profile overview">
            <div className="about__card-head">
              <span className="about__card-badge">Profile Snapshot</span>
              <span className="about__card-name">Bhavya Sri</span>
            </div>

            <dl className="about__details">
              {PROFILE_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="about__detail-item">
                  <dt className="about__detail-label">{item.label}</dt>
                  <dd className="about__detail-value">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="about__tech">
              <span className="about__tech-label">Technology Exposure</span>
              <ul className="about__tech-list">
                {TECHNOLOGIES.map((tech) => (
                  <li key={tech} className="about__tech-pill">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
