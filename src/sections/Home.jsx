
import './Home.css';

const CORE_STACK = ['React.js', 'JavaScript', 'Vite', 'CSS'];

export default function Home() {
  const handleViewProjects = (event) => {
    const projectsSection = document.getElementById('projects');

    if (projectsSection) {
      event.preventDefault();
      const navbarBar = document.querySelector('.navbar__container');
      const offset = navbarBar ? navbarBar.offsetHeight : 70;

      const targetTop =
        projectsSection.getBoundingClientRect().top +
        window.scrollY -
        offset;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="home" aria-labelledby="home-heading">
      <div className="home__backdrop" aria-hidden="true">
        <span className="home__glow home__glow--primary" />
        <span className="home__glow home__glow--secondary" />
      </div>

      <div className="home__container">
        <div className="home__content">
          <p className="home__greeting">Hello, I'm</p>

          <h1 id="home-heading" className="home__name">
            Bhavya Sri
          </h1>

          <p className="home__role">Frontend Developer</p>

          <p className="home__intro">
            I am a Frontend Developer passionate about crafting responsive
            interfaces, clean component architectures, and user-friendly web
            experiences with React.js, JavaScript, Vite, and modern CSS.
          </p>

          <div className="home__actions">
            <a
              href="#projects"
              className="home__btn home__btn--primary"
              onClick={handleViewProjects}
            >
              <span>View Projects</span>
              <span className="home__btn-arrow" aria-hidden="true">
                &rarr;
              </span>
            </a>

            <a
              href="/Bhavya-Resume.pdf"
              download="Bhavya-Sri-Evuri-Resume.pdf"
              className="home__btn home__btn--secondary"
            >
              Download Resume
            </a>
          </div>
        </div>

        <aside className="home__card" aria-label="Developer profile summary">
          <div className="home__card-header">
            <span className="home__card-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="home__card-title">developer.profile</span>
          </div>

          <div className="home__card-body">
            <div className="home__card-row">
              <span className="home__card-key">name</span>
              <span className="home__card-val">"Bhavya Sri"</span>
            </div>

            <div className="home__card-row">
              <span className="home__card-key">role</span>
              <span className="home__card-val">
                "Frontend Developer (Fresher)"
              </span>
            </div>

            <div className="home__card-row">
              <span className="home__card-key">focus</span>
              <span className="home__card-val">
                "Responsive & User-Friendly UI"
              </span>
            </div>

            <div className="home__stack">
              <span className="home__stack-label">Core Stack</span>
              <ul className="home__stack-list">
                {CORE_STACK.map((tech) => (
                  <li key={tech} className="home__stack-pill">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
