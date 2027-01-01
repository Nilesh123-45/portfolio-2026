import React, { useState, useEffect } from 'react';
import './App.css';
import FooterSnow from './FooterSnow.jsx';
import PageBackdrop from './PageBackdrop.jsx';
import NavbarBackdrop from './NavbarBackdrop.jsx';
import HoverCard from './HoverCard.jsx';
import { CHAPTERS, CHAPTER_CATEGORIES } from './data/chapters.js';

const App = () => {
  // Static project data with GitHub links and Client Names completely removed
  const [projects] = useState([
    {
      id: 1,
      title: "Enterprise E-Commerce & Catalog Platform",
      tech_stack: "Spring Boot • Kafka • Redis • MongoDB",
      description: "Developed microservices for product discovery, search, and catalog synchronization. Implemented Redis caching for frequent searches and integrated Kafka for asynchronous updates."
    },
    {
      id: 2,
      title: "Global Hospitality & Booking Engine",
      tech_stack: "Java 8+ • Spring Boot • Hibernate • Docker",
      description: "Built REST APIs for hotel search, room availability, and reservations. Accelerated lookups using Redis and managed reservation events via asynchronous Kafka producers and consumers."
    },
    {
      id: 3,
      title: "Retail Billing & Inventory POS",
      tech_stack: "Spring Boot • React • AWS S3",
      description: "Engineered a RESTful web application processing high-concurrency transactions with sub-200ms latency. Integrated transactional payment gateways and automated receipt generation."
    },
    {
      id: 4,
      title: "SnapOS — QR Digital Business Card",
      tech_stack: "Java 21 • Spring Boot • API Gateway • React • Kafka • Redis • MySQL • MongoDB",
      description: "Built a contactless digital business card platform where users aggregate their social profiles and email contacts in one place. Scanning the QR code redirects visitors directly to the listed profiles with zero PIN or login friction."
    }
  ]);

  const [isMenuOpen, setIsMenuOpen] = useState(false); 
  const [currentTime, setCurrentTime] = useState(new Date()); 
  const [activeChapterCategory, setActiveChapterCategory] = useState('All');

  const visibleChapters =
    activeChapterCategory === 'All'
      ? CHAPTERS
      : CHAPTERS.filter((chapter) => chapter.category === activeChapterCategory);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const timeString = currentTime.toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  return (
    <div className="portfolio-wrapper" id="top">
      <PageBackdrop />
      
      <div
        className={`menu-overlay ${isMenuOpen ? 'open' : ''}`}
        aria-hidden={!isMenuOpen}
      >
        <div className="menu-grid">
          
          <a href="#about" className="menu-quadrant bottom-border right-border" onClick={closeMenu}>
            <span className="quad-subtext">WHO I AM <span className="arrow">-&gt;</span></span>
            <h2 className="quad-title">ABOUT</h2>
            <span className="quad-desc">Backend Engineer • System Design</span>
          </a>

          <a href="#work" className="menu-quadrant bottom-border" onClick={closeMenu}>
            <span className="quad-subtext">04 PROJECTS <span className="arrow">-&gt;</span></span>
            <h2 className="quad-title">WORK</h2>
            <span className="quad-desc">E-Commerce • Hospitality • POS • SnapOS</span>
          </a>

          <a href="#skills" className="menu-quadrant right-border" onClick={closeMenu}>
            <h2 className="quad-title">SKILLS</h2>
            <span className="quad-subtext">STACK &amp; TOOLS <span className="arrow">-&gt;</span></span>
            <span className="quad-desc">Java • Spring Boot • Kafka • Redis</span>
          </a>

          <a href="#achievements" className="menu-quadrant" onClick={closeMenu}>
            <h2 className="quad-title">IMPACT</h2>
            <span className="quad-subtext">WINS &amp; RECOGNITION <span className="arrow">-&gt;</span></span>
            <span className="quad-desc">Sub-200ms Latency • Enterprise Scale</span>
          </a>
        </div>

        <div className="menu-footer">
          <div className="menu-socials">
            <a href="https://github.com/Nilesh123-45" target="_blank" rel="noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              github
            </a>
            <a href="https://www.linkedin.com/in/nileshdasneil" target="_blank" rel="noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              linkedin
            </a>
            <a href="mailto:nileshdas.work@gmail.com">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              email
            </a>
            <a href="tel:+917377544513">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              phone
            </a>
          </div>
          <div className="menu-clock">
            <div className="clock-time">IST {timeString}</div>
            <div className="clock-location">BLR, INDIA</div>
          </div>
        </div>
      </div>

      <nav className={`navbar ${isMenuOpen ? 'menu-open' : ''}`}>
        <NavbarBackdrop />
        <a href="#top" className="logo" onClick={closeMenu}>Nilesh Das.</a>
        <button
          type="button"
          className="menu-icon"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
        >
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
        </button>
      </nav>

      <main className="main-content">
        <div className="left-column">
          <h1 className="hero-heading">
            I engineer robust <br />
            systems from scratch.
            <svg className="red-squiggle" viewBox="0 0 400 20" xmlns="http://www.w3.org/2000/svg">
              <path d="M5,15 Q50,5 100,12 T200,10 T300,14 T390,8" fill="transparent" stroke="var(--accent-red)" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </h1>
          
          <p className="sub-heading">
            Software Engineer • Java Backend Developer • Building{' '}
            <a 
              href="#work" 
              className="red-text"
              style={{ textDecoration: 'none' }}
            >
              Enterprise Platforms ↗
            </a>
          </p>

          <div className="tags-container">
            <a href="#about" className="sticker tag-1">4 YRS EXPERIENCE ↗</a>
            <a href="#skills" className="sticker tag-2">SPRING BOOT EXPERT ↗</a>
            <a href="#skills" className="sticker tag-3">KAFKA &amp; REDIS SCALING</a>
            <a href="#work" className="sticker tag-4">MICROSERVICES ↗</a>
          </div>

          <div className="actions">
            <button
              type="button"
              className="btn-solid"
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
            >
              view my work ↓
            </button>
            <a
              href="#contact"
              className="btn-outline"
            >
              get in touch →
            </a>
          </div>
        </div>

        <div className="right-column">
          <div className="image-container">
            <img src="/profile.jpeg" alt="Nilesh Das" className="profile-pic" />
          </div>
        </div>
      </main>

      <div className="bottom-dashed-line"></div>
      
      <section id="about" className="about-section">
        <div className="about-left">
          <h4 className="section-label">ABOUT</h4>
          <div className="solid-line"></div>
          <p>
            I build scalable backend services, optimize database performance, and engineer high-concurrency microservices architectures using event-driven communication. 
          </p>
          <p>
            Off the keyboard, I'm usually shooting and color-grading random moments on my phone to get that perfect frame and picture. I watch a lot of world cinema, hunt for good Indo-Chinese food, and take long solo walks. Annoying my sibling and catching a solid nap fill the rest.
          </p>
        </div>
        
        <div className="about-right">
          <div className="stat-box bottom-border right-border">
            <h3>8.26</h3>
            <p>B.Sc. CGPA</p>
          </div>
          <div className="stat-box bottom-border">
            <h3>4+</h3>
            <p>YEARS EXP.</p>
          </div>
          <div className="stat-box right-border">
            <h3>2+</h3>
            <p>ENTERPRISE PLATFORMS</p>
          </div>
          <div className="stat-box">
            <h3>5+</h3>
            <p>PRODUCTS SHIPPED</p>
          </div>
        </div>
      </section>

      <div className="marquee-container">
        <div className="marquee-content"> 
          <span>SOFTWARE ENGINEER ✦ SPRING BOOT ✦ MICROSERVICES ✦ EVENT-DRIVEN ARCHITECTURE ✦ KAFKA ✦ REDIS ✦ </span>
          <span>SOFTWARE ENGINEER ✦ SPRING BOOT ✦ MICROSERVICES ✦ EVENT-DRIVEN ARCHITECTURE ✦ KAFKA ✦ REDIS ✦ </span>
          <span>SOFTWARE ENGINEER ✦ SPRING BOOT ✦ MICROSERVICES ✦ EVENT-DRIVEN ARCHITECTURE ✦ KAFKA ✦ REDIS ✦ </span>
        </div>
      </div>

      <div className="interactive-divider-wrapper">
        <div className="divider-line"></div>
        <div className="expandable-pill">
          <span className="pill-icon">+</span>
          <div className="scrolling-content">
            <span>/// DESIGN /// BUILD /// SCALE ///</span>
          </div>
        </div>
      </div>
      
      <section id="work" className="band-alt">
        <div className="content-section">
          <h2>Selected Work</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <HoverCard className="project-card" key={project.id}>
                <div className="project-card-header">
                  <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3>{project.title}</h3>
                <p className="tech-stack">{project.tech_stack}</p>
                <p className="project-desc">{project.description}</p>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="content-section">
        <h2>Skills & Tools</h2>
        <div className="skills-table">
          <div className="skill-row">
            <div className="skill-category">LANGUAGES</div>
            <div className="skill-items">
              <span className="skill-tag">Core Java</span>
              <span className="skill-tag">Java 8+</span>
              <span className="skill-tag">Java 17</span>
              <span className="skill-tag">Java 21</span>
              <span className="skill-tag">Multithreading</span>
              <span className="skill-tag">Stream API</span>
              <span className="skill-tag">SQL</span>
              <span className="skill-tag">C</span>
              <span className="skill-tag">JavaScript</span>
              <span className="skill-tag">HTML/CSS</span>
            </div>
          </div>
          <div className="skill-row">
            <div className="skill-category">FRAMEWORKS & ARCHITECTURE</div>
            <div className="skill-items">
              <span className="skill-tag">Spring Boot</span>
              <span className="skill-tag">Spring MVC</span>
              <span className="skill-tag">Spring Security</span>
              <span className="skill-tag">Spring Boot Actuator</span>
              <span className="skill-tag">Spring Data JPA</span>
              <span className="skill-tag">Hibernate</span>
              <span className="skill-tag">Microservices</span>
              <span className="skill-tag">REST APIs</span>
              <span className="skill-tag">SOAP / XML</span>
              <span className="skill-tag">React.js</span>
              <span className="skill-tag">Node.js</span>
            </div>
          </div>
          <div className="skill-row">
            <div className="skill-category">MESSAGING & DATABASES</div>
            <div className="skill-items">
              <span className="skill-tag">Apache Kafka</span>
              <span className="skill-tag">Event-Driven Architecture</span>
              <span className="skill-tag">Redis</span>
              <span className="skill-tag">MySQL</span>
              <span className="skill-tag">MongoDB</span>
              <span className="skill-tag">Database Indexing</span>
              <span className="skill-tag">Query Optimization</span>
            </div>
          </div>
          <div className="skill-row">
            <div className="skill-category">MONITORING & OBSERVABILITY</div>
            <div className="skill-items">
              <span className="skill-tag">Prometheus</span>
              <span className="skill-tag">PromQL</span>
              <span className="skill-tag">Grafana</span>
              <span className="skill-tag">Alertmanager</span>
              <span className="skill-tag">Jaeger</span>
              <span className="skill-tag">Kibana</span>
              <span className="skill-tag">Distributed Tracing</span>
            </div>
          </div>
          <div className="skill-row">
            <div className="skill-category">CLOUD, DEVOPS & TOOLS</div>
            <div className="skill-items">
              <span className="skill-tag">AWS (EC2, S3)</span>
              <span className="skill-tag">Docker</span>
              <span className="skill-tag">OpenShift</span>
              <span className="skill-tag">Helm</span>
              <span className="skill-tag">Kubernetes ConfigMaps</span>
              <span className="skill-tag">Jenkins CI/CD</span>
              <span className="skill-tag">Git</span>
              <span className="skill-tag">Bitbucket</span>
              <span className="skill-tag">Maven</span>
              <span className="skill-tag">Linux</span>
              <span className="skill-tag">JUnit 5</span>
              <span className="skill-tag">Mockito</span>
              <span className="skill-tag">Swagger/OpenAPI</span>
              <span className="skill-tag">Logback</span>
              <span className="skill-tag">SonarQube</span>
              <span className="skill-tag">Jira</span>
              <span className="skill-tag">Postman</span>
            </div>
          </div>
        </div>
      </section>

      <section id="achievements" className="band-alt">
        <div className="content-section">
          <h2>Impact &amp; Optimization</h2>
        
        <div className="misc-row">
          <div className="misc-category">SYSTEM ARCHITECTURE</div>
          <div className="misc-items">
            <HoverCard className="achv-item">
              <div className="achv-info">
                <h3>Asynchronous Workflow Reliability</h3>
                <p>Increased reliability of catalog synchronization and booking statuses by refining Kafka event handling and validation logic.</p>
              </div>
              <div className="achv-badge">EVENT-DRIVEN</div>
            </HoverCard>
            <HoverCard className="achv-item">
              <div className="achv-info">
                <h3>API Latency Optimization</h3>
                <p>Improved catalog, search, and availability API responsiveness through strategic Redis caching and targeted MySQL query and index optimization.</p>
              </div>
              <div className="achv-badge">PERFORMANCE</div>
            </HoverCard>
          </div>
        </div>

        <div className="misc-row">
          <div className="misc-category">ACADEMICS</div>
          <div className="misc-items">
            <HoverCard className="achv-item">
              <div className="achv-info">
                <h3>B.Sc. Degree</h3>
                <p>Graduated from Fakir Mohan University, Balasore, Odisha, with Grade A.</p>
              </div>
              <div className="achv-badge">2023 | 8.26 CGPA</div>
            </HoverCard>
            <HoverCard className="achv-item">
              <div className="achv-info">
                <h3>Elite Certifications</h3>
                <p>Earned official certifications in Cloud Computing and Distributed Systems, Management Information Systems, Industry 4.0 &amp; IoT, and Problem Solving in C.</p>
              </div>
              <div className="achv-badge">IIT KANPUR / KGP</div>
            </HoverCard>
          </div>
        </div>

        <div className="misc-row">
          <div className="misc-category">ROLES & METHODOLOGY</div>
          <div className="misc-items">
            <HoverCard className="achv-item">
              <div className="achv-info">
                <h3>Agile & CI/CD Practices</h3>
                <p>Supported Docker-based application packaging, AWS deployments, and Jenkins CI/CD validation to ensure reliable production rollouts.</p>
              </div>
              <div className="achv-badge">PRACTICE</div>
            </HoverCard>
            <HoverCard className="achv-item">
              <div className="achv-info">
                <h3>API Design & Contract Strategy</h3>
                <p>Designed strict API contracts with DTO mapping, standard request validation, standardized responses, and centralized exception handling.</p>
              </div>
              <div className="achv-badge">ARCHITECTURE</div>
            </HoverCard>
          </div>
        </div>

        </div>
      </section>

      <section id="chapters" className="content-section">
        <div className="chapters-header">
          <h2>Code &amp; Chapters</h2>
          <a
            href="https://github.com/Nilesh123-45?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="chapters-github-link"
          >
            github repos ↗
          </a>
        </div>

        <p className="chapters-intro">
          Curated coding chapters and reference implementations across Core Java, Spring, Spring Boot, and Kafka.
        </p>

        <div className="chapters-filters" role="tablist" aria-label="Filter chapters by topic">
          {CHAPTER_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeChapterCategory === category}
              className={`chapter-filter-btn ${activeChapterCategory === category ? 'active' : ''}`}
              onClick={() => setActiveChapterCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="chapters-grid">
          {visibleChapters.map((chapter, index) => (
            <HoverCard className="chapter-card" key={chapter.id}>
              {chapter.url ? (
                <a
                  href={chapter.url}
                  target="_blank"
                  rel="noreferrer"
                  className="chapter-card-link"
                >
                  <div className="chapter-card-top">
                    <span className="chapter-category-tag">{chapter.category}</span>
                    <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h3>{chapter.title}</h3>
                  <p className="project-desc">{chapter.summary}</p>
                  <span className="chapter-action">view implementation ↗</span>
                </a>
              ) : (
                <div className="chapter-card-body">
                  <div className="chapter-card-top">
                    <span className="chapter-category-tag">{chapter.category}</span>
                    <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h3>{chapter.title}</h3>
                  <p className="project-desc">{chapter.summary}</p>
                  <span className="chapter-status">publishing soon</span>
                </div>
              )}
            </HoverCard>
          ))}
        </div>
      </section>

      <section id="resume" className="band-alt">
        <div className="content-section">
          <HoverCard className="resume-card">
            <div className="resume-info">
              <span className="section-label">CURRICULUM VITAE</span>
              <h2>Download My Resume</h2>
              <p className="project-desc">
                4 years of Java, Spring Boot, Kafka &amp; Redis backend experience across telecom, retail, and hospitality platforms — concise 2-page PDF.
              </p>
            </div>
            <div className="resume-actions">
              <a
                href="/Nilesh_Das_Resume.pdf"
                download="Nilesh_Das_Resume.pdf"
                className="btn-solid"
              >
                download resume ↓
              </a>
              <a
                href="/Nilesh_Das_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn-outline"
              >
                preview pdf ↗
              </a>
            </div>
          </HoverCard>
        </div>
      </section>

      <footer id="contact" className="dark-footer">
        <FooterSnow />
        <svg
          className="footer-snow-drift"
          viewBox="0 0 1440 28"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,18 C160,6 310,24 490,14 C670,4 820,22 1010,12 C1190,3 1320,20 1440,14 L1440,28 L0,28 Z"
            fill="rgba(246, 245, 240, 0.12)"
          />
        </svg>
        <div className="footer-content">
          <div className="footer-top">
            <h2 className="footer-heading">LET'S BUILD SOMETHING.</h2>
            <span className="footer-year">2026</span>
          </div>
          <div className="footer-divider"></div>
          <div className="footer-bottom">
            <div className="footer-links">
              <a href="mailto:nileshdas.work@gmail.com">email</a>
              <a href="https://github.com/Nilesh123-45" target="_blank" rel="noreferrer">github</a>
              <a href="https://www.linkedin.com/in/nileshdasneil" target="_blank" rel="noreferrer">linkedin</a>
              <a href="tel:+917377544513">phone</a>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                back to top ↑
              </a>
            </div>
            <div className="footer-credits">
              <p className="studio-name">Sheer Fighter</p>
              <p>Nilesh Das • Bengaluru, India</p>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default App;
