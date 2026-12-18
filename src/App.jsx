
import Navbar from './components/Navbar.jsx'
import Home from './sections/Home.jsx'
import './App.css'

const skills = {
  "Frontend Development": ["HTML", "CSS", "JavaScript", "React.js", "Vite"],
  "Backend & Databases": ["Node.js", "Express.js", "REST APIs", "MongoDB", "SQLite", "FastAPI"],
  "Programming & Data": ["Python", "SQL", "Excel", "Power BI", "Tableau", "EDA"],
  "AI & Machine Learning": ["YOLO", "CLIP", "Machine Learning", "Data Preprocessing"],
  "Tools": ["Git", "GitHub", "VS Code"]
}

const certifications = [
  "NPTEL – Programming in Java, IIT Madras (2025)",
  "Infosys Springboard – Programming Fundamentals using Python (2026)",
  "Infosys Springboard – Software Engineering & Agile Development (2024)",
  "NASSCOM – Data Science for Beginners (Gold, 2026)",
  "NASSCOM – Cybersecurity Essentials (Gold, 2026)",
  "HackerRank & CodeChef – Problem Solving (Basic) (2024)"
]

const projects = [
  {
    title: "AI-Based Lost and Found Item Detection and Matching System",
    description: "An AI-powered campus lost-and-found platform designed to help users report lost and found items and identify potential matches using image-based detection and similarity.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Cloudinary", "YOLO", "CLIP", "Python", "FastAPI"],
    featured: true
  },
  {
    title: "Supervity Customer Support AI",
    description: "Developed an AI-powered FAQ support system using a knowledge base, issue escalation and automated ticket management.",
    tech: ["Python", "AI", "Knowledge Base", "Support Ticket System"]
  },
  {
    title: "Road Assistance Management System",
    description: "Built a full-stack platform connecting users with roadside service providers, including request tracking, dashboards, REST APIs and database operations.",
    tech: ["MERN Stack"]
  },
  {
    title: "Digital Khata – Customer Credit & Ledger Management System",
    description: "Developed a digital ledger for 100+ customer accounts with transaction histories, outstanding balance calculations, UPI tracking and QR generation, and credit-limit alerts.",
    tech: ["React", "FastAPI", "SQLAlchemy", "SQLite"]
  }
]

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="section-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function About() {
  return (
    <section id="about" className="portfolio-section">
      <SectionTitle eyebrow="GET TO KNOW ME" title="About Me" />
      <div className="about-card">
        <h3>Hello, I'm Bhavya Sri Evuri.</h3>
        <p>
          I am a B.Tech Information Technology student interested in frontend
          development, software development and AI/ML. I enjoy building
          responsive web interfaces, working with modern technologies and
          solving practical problems through projects.
        </p>
        <p>
          My experience includes web development, machine-learning fundamentals,
          data preprocessing and full-stack academic projects. I am eager to
          continue learning and contribute to real-world software solutions.
        </p>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="portfolio-section">
      <SectionTitle eyebrow="WHAT I WORK WITH" title="Technical Skills" />
      <div className="skills-grid">
        {Object.entries(skills).map(([category, items]) => (
          <article className="skill-card" key={category}>
            <h3>{category}</h3>
            <div className="tags">
              {items.map(item => <span className="tag" key={item}>{item}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Education() {
  return (
    <section id="education" className="portfolio-section">
      <SectionTitle eyebrow="MY ACADEMIC JOURNEY" title="Education & Internships" />
      <div className="timeline">
        <article className="timeline-card">
          <span className="timeline-date">2023 – 2027</span>
          <h3>Bachelor of Technology – Information Technology</h3>
          <p>Vignan’s Nirula Institute of Technology and Science for Women</p>
          <span className="highlight-text">CGPA: 8.45/10 (up to 3-2 semester)</span>
        </article>
        <article className="timeline-card">
          <span className="timeline-date">Internship</span>
          <h3>Machine Learning & AI Intern</h3>
          <p>Purple Technologies</p>
          <p>Worked on data preprocessing, cleaning and exploratory data analysis, with exposure to machine-learning algorithms, model development and evaluation.</p>
        </article>
        <article className="timeline-card">
          <span className="timeline-date">September 2024 – October 2024</span>
          <h3>Web Development Intern</h3>
          <p>CodeAlpha</p>
          <p>Worked on web application development, feature implementation, debugging and functionality improvements using HTML, CSS and JavaScript.</p>
        </article>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="portfolio-section">
      <SectionTitle
        eyebrow="WHAT I'VE BUILT"
        title="My Projects"
        description="A selection of academic and practical projects."
      />
      <div className="projects-grid">
        {projects.map(project => (
          <article className={`project-card ${project.featured ? 'featured-project' : ''}`} key={project.title}>
            {project.featured && <span className="featured-label">FEATURED PROJECT</span>}
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tags">
              {project.tech.map(item => <span className="tag" key={item}>{item}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Certifications() {
  return (
    <section id="certifications" className="portfolio-section">
      <SectionTitle eyebrow="CONTINUOUS LEARNING" title="Certifications" />
      <div className="certifications-grid">
        {certifications.map((certificate, index) => (
          <article className="certificate-card" key={certificate}>
            <span className="certificate-number">{String(index + 1).padStart(2, '0')}</span>
            <p>{certificate}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Achievements() {
  return (
    <section id="achievements" className="portfolio-section">
      <SectionTitle eyebrow="MILESTONES" title="Achievements" />
      <div className="achievements-grid">
        <article className="achievement-card">
          <h3>3-Star Python</h3>
          <p>Achieved a 3-Star Python rating on HackerRank.</p>
        </article>
        <article className="achievement-card">
          <h3>CodeChef 500</h3>
          <p>Achieved a CodeChef 500 Difficulty Rating (2024).</p>
        </article>
        <article className="achievement-card">
          <h3>Convolve 4.0</h3>
          <p>Participant in Convolve 4.0 – Pan-IIT AI/ML Hackathon and coding contests.</p>
        </article>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="portfolio-section">
      <SectionTitle
        eyebrow="LET'S CONNECT"
        title="Contact Me"
        description="Have an opportunity or a project idea? Feel free to reach out."
      />
      <div className="contact-card">
        <a href="mailto:it1273bhavysrireddy@gmail.com" className="contact-link">
          ✉ it1273bhavysrireddy@gmail.com
        </a>
        <a href="https://www.linkedin.com/in/bhavyasri-evuri" target="_blank" rel="noopener noreferrer" className="contact-link">
          LinkedIn ↗
        </a>
        <a href="https://github.com/Bhavyasrireddy12" target="_blank" rel="noopener noreferrer" className="contact-link">
          GitHub ↗
        </a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="portfolio-footer">
      <p>© {new Date().getFullYear()} Bhavya Sri Evuri. All rights reserved.</p>
      <a href="#home">Back to top ↑</a>
    </footer>
  )
}

function App() {
  return (
    <>
      <Navbar />
      <main>
        <div id="home">
          <Home />
        </div>
        <About />
        <Skills />
        <Education />
        <Projects />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App

