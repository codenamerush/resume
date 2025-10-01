import React, { useState } from 'react'
import ProjectCard from './components/ProjectCard'

const PROJECTS = [
  {
    id: 'proj-1',
    name: 'Dashboards & PWA Mini-Apps Integration',
    summary: 'Built internal/external dashboards and a PWA MVP; integrated mini-apps with GPay, Paytm, Flipkart to boost discovery and engagement.',
    details: 'Led end-to-end development of multiple dashboards and a PWA MVP. Integrated mini-apps within GPay, Paytm, and Flipkart for frictionless discovery and access. Focused on reliability, accessibility, and performance at scale.',
    tech: ['React', 'Node.js', 'TypeScript', 'Next.js', 'Angular']
  },
  {
    id: 'proj-2',
    name: 'Operational Dashboard (Real‑time Tracking)',
    summary: 'End-to-end operational dashboard enabling real-time order tracking and unified customer/captain history.',
    details: 'Designed and developed an operational dashboard as the first point of contact for all customer and order tickets. Included real-time data streams, powerful search, and historical timelines to accelerate decision-making for stakeholders.',
    tech: ['React', 'Node.js', 'WebSockets', 'Kafka', 'Redis']
  },
  {
    id: 'proj-3',
    name: 'DL/RC Verification Service',
    summary: 'Backend service integrating multiple third-party providers behind a load balancer with percentage-based routing (e.g., 40/60).',
    details: 'Built and deployed a resilient verification service for Driving License and Registration Certificate checks. Implemented configurable split routing, retries, fallbacks, and observability to optimize cost and reliability.',
    tech: ['Node.js', 'Go', 'Express', 'Redis', 'Kubernetes']
  },
  {
    id: 'proj-4',
    name: 'Partner Platform Integrations',
    summary: 'Scaled integrations (e.g., Swiggy, Zomato) from ~1,000 to 50,000+ daily orders; made deliveries a core revenue driver.',
    details: 'Owned partner integrations to enable seamless order deliveries and SLAs. Emphasized robust contract handling, idempotency, back-pressure, and observability to support rapid scale.',
    tech: ['Node.js', 'TypeScript', 'Kafka', 'MongoDB', 'MySQL']
  },
  {
    id: 'proj-5',
    name: 'Corporate Offerings & Wallet Integration',
    summary: 'Enabled businesses to provide rides via corporate wallet integration, expanding B2B revenue channels.',
    details: 'Architected and implemented corporate wallet flows with role-based access, invoicing, and reconciliation. Delivered admin tooling and audits for compliance.',
    tech: ['React', 'Node.js', 'Express', 'MySQL']
  },
  {
    id: 'proj-6',
    name: 'Supply, Live Order Tracking, Dispatch',
    summary: 'Core systems to improve scalability, captain experience, and customer-driver matching.',
    details: 'Designed and implemented critical systems including supply management, live order tracking, and dispatch workflows. Focused on latency reduction, resilience, and fair matching.',
    tech: ['Kafka', 'Redis', 'Node.js', 'Go', 'Kubernetes']
  },
  {
    id: 'proj-7',
    name: 'SEO CMS & PWA Improvements',
    summary: 'In-house CMS to enable fast SEO/content updates and PWA enhancements to strengthen engagement and retention.',
    details: 'Built a CMS for marketing and product teams to make on-the-fly changes. Improved PWA performance, offline behavior, and installability to boost discoverability.',
    tech: ['Next.js', 'React', 'TypeScript', 'Node.js']
  },
  {
    id: 'proj-8',
    name: 'Rewards System (Cities Rollout)',
    summary: 'Directed a small team to launch reward systems across major cities within weeks.',
    details: 'Led cross-functional execution for a fast rollout, defining clear contracts, service boundaries, and monitoring to iterate safely post-launch.',
    tech: ['Node.js', 'TypeScript', 'MySQL', 'Redis']
  },
  {
    id: 'proj-9',
    name: 'Auto Line (Shuttle) Service',
    summary: 'Launched shuttle service scaling to 30,000+ orders in the first month.',
    details: 'Coordinated rapid development across services and UI, implemented route scheduling, capacity management, and booking flows with robust analytics.',
    tech: ['React', 'Node.js', 'Kafka', 'PostgreSQL']
  }
]

const SKILLS = [
  'JavaScript', 'TypeScript', 'Node.js', 'Go (Golang)', 'Vert.x', 'HTML5', 'CSS3', 'React.js', 'Angular', 'Next.js', 'Express.js', 'MySQL', 'MongoDB', 'Apache Kafka', 'Redis', 'Kubernetes'
]

export default function App() {
  const [expandedProjectId, setExpandedProjectId] = useState(null)

  function handleProjectClick(projectId) {
    setExpandedProjectId(prev => (prev === projectId ? null : projectId))
  }

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1 className="name">AARUSHI SHARDA</h1>
          <p className="title">Full Stack Developer</p>
        </div>
        <a className="download-btn" href="/aarushi-sharda-resume.pdf" download aria-label="Download resume PDF">Download Resume</a>
      </header>

      <main>
        <section id="summary" className="section">
          <h2>About Me</h2>
          <p>
            Full Stack Developer with close to 7 years of experience designing and scaling high-performance applications.
            Proven expertise in building products at scale at Rapido, including platforms handling 4M+ daily orders.
            Passionate about solving complex problems, driving innovation, and delivering impactful solutions in fast-paced environments.
          </p>
        </section>

        <section id="experience" className="section">
          <h2>Experience</h2>
          <div className="edu-item">
            <div>
              <div className="edu-degree">Senior Product Engineer - Fullstack</div>
              <div className="edu-school">Rapido</div>
            </div>
            <div className="edu-meta">Jul 2018 — May 2025</div>
          </div>
          <ul className="education" style={{ marginTop: 8 }}>
            <li>Led end-to-end development of dashboards and a PWA MVP; integrated mini-apps in GPay, Paytm, Flipkart.</li>
            <li>Built an operational dashboard for real-time order tracking and comprehensive customer/captain history.</li>
            <li>Developed a DL/RC verification backend with percentage-based provider routing for reliability and cost.</li>
            <li>Scaled partner integrations (e.g., Swiggy, Zomato) from ~1,000 to 50,000+ daily orders; enabled corporate wallet offerings.</li>
            <li>Mentored freshers through onboarding, best practices, code reviews, and hands-on guidance.</li>
            <li>Designed and implemented supply, live tracking, and dispatch workflows for scalability and better matching.</li>
            <li>Built an SEO-focused CMS and delivered PWA improvements to increase engagement and retention.</li>
            <li>Directed rapid launches: Rewards system across cities; Auto Line (Shuttle) service to 30,000+ orders in month one.</li>
          </ul>
        </section>

        <section id="projects" className="section">
          <h2>Projects</h2>
          <div className="projects-grid">
            {PROJECTS.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                isExpanded={expandedProjectId === project.id}
                onClick={() => handleProjectClick(project.id)}
              />
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <h2>Skills</h2>
          <div className="pills">
            {SKILLS.map(skill => (
              <span className="pill" key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section id="education" className="section">
          <h2>Education</h2>
          <ul className="education">
            <li>
              <div className="edu-item">
                <div>
                  <div className="edu-degree">Bachelor in Technology in Computer Science</div>
                  <div className="edu-school">GTU – SOCET, Ahmedabad, Gujarat</div>
                </div>
                <div className="edu-meta">2014 — 2018</div>
              </div>
            </li>
          </ul>
        </section>

        <section id="contact" className="section">
          <h2>Contact</h2>
          <ul className="contact">
            <li><a href="tel:+919099906847">+91-9099906847</a></li>
            <li><a href="mailto:aarushisharda@gmail.com">aarushisharda@gmail.com</a></li>
            <li><a href="https://www.linkedin.com/in/aarushisharda/" target="_blank" rel="noreferrer">LinkedIn</a></li>
          </ul>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} AARUSHI SHARDA</span>
      </footer>
    </div>
  )
} 