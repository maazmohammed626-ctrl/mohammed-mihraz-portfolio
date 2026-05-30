import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  BriefcaseBusiness,
  Code2,
  Download,
  Filter,
  Github,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Server,
  Sparkles,
  Sun,
  Zap,
} from 'lucide-react';

const skills = [
  'Python',
  'JavaScript',
  'React',
  'Django',
  'Flask',
  'MySQL',
  'MongoDB',
  'REST APIs',
  'Git',
  'HTML',
  'CSS',
];

const projectHighlights = [
  'Built a working Streamlit prototype supporting text chat, voice input, audio responses, and demo questions',
  'Implemented semantic intent classification using Sentence Transformers and cosine similarity',
  'Designed a multi-property JSON knowledge base for property-specific rules, Wi-Fi, parking, and check-in details',
];

const cvPath = '/Mohammed_Mihraz_CV.pdf';
const projectReportPath = '/AI_Voice_Chatbot_Final_Project.pdf';
const emailUrl = 'mailto:maazmohammed626@gmail.com';
const linkedInUrl =
  'https://www.linkedin.com/in/mohammed-mihraz-kuzhivetti-nhalil-0a5110292';
const githubUrl = 'https://github.com/maazmohammed626-ctrl';

const projectMetrics = [
  { value: '100%', label: 'intent classification accuracy in predefined testing' },
  { value: '0.873', label: 'average confidence score across test scenarios' },
  { value: '5', label: 'simulated short-term letting property configurations' },
  { value: '0%', label: 'unexpected fallback rate during evaluation' },
];

const caseStudyPoints = [
  {
    title: 'Problem',
    copy: 'Hosts and property managers repeatedly answer the same guest questions about check-in, Wi-Fi, house rules, amenities, parking, and access.',
  },
  {
    title: 'Solution',
    copy: 'A Python-based voice chatbot that understands guest intent, keeps light conversation context, and generates property-specific responses from structured data.',
  },
  {
    title: 'Technical Build',
    copy: 'Integrated OpenAI Whisper, Sentence Transformers, cosine similarity, Google Cloud Text-to-Speech, Streamlit, JSON datasets, conversation logging, and automated evaluation.',
  },
  {
    title: 'Result',
    copy: 'The prototype handled common hospitality queries, supported multi-turn interactions, and achieved 100% intent classification accuracy across 12 predefined scenarios.',
  },
];

const featuredProjects = [
  {
    name: 'AI Voice Chatbot for Short-Term Letting',
    description:
      'Voice-enabled hospitality assistant for Airbnb and Booking.com style guest communication, with semantic NLP and multi-property support.',
    stack: ['Python', 'Streamlit', 'Whisper', 'Sentence Transformers', 'Google TTS', 'JSON'],
  },
  {
    name: 'Developer Portfolio Website',
    description:
      'Responsive recruiter-focused React portfolio with downloadable CV, project proof, and clean deployment-ready structure.',
    stack: ['React', 'Vite', 'CSS', 'Responsive UI'],
  },
];

const academicProjects = [
  {
    name: 'NorthStar Database and Analytics',
    type: 'Data engineering / analytics',
    category: 'Data',
    description:
      'Integrated fragmented logistics datasets to investigate delivery reliability, complaint patterns, route overrides, and operational risk.',
    evidence:
      'Used SQL in R, ggplot2 visualisation, Python cleaning and feature engineering, plus MongoDB document modelling with PyMongo CRUD and indexing.',
    stack: ['SQL', 'R', 'Python', 'MongoDB', 'PyMongo', 'ggplot2'],
    report: '/Database_Analytics_Assessment.pdf',
    repo: 'https://github.com/maazmohammed626-ctrl/northstar-database-analytics',
  },
  {
    name: 'Machine Learning Coursework Portfolio',
    type: 'ML modelling / evaluation',
    category: 'AI',
    description:
      'Applied supervised and unsupervised machine learning methods across clustering, classification, neural networks, image classification, and regression tasks.',
    evidence:
      'Compared KNN models with ROC-AUC and F1-score, evaluated Random Forest feature subsets, trained linear models, and analysed regression cost functions.',
    stack: ['Python', 'KNN', 'Random Forest', 'SVM', 'MLP', 'CNN', 'Regression'],
    report: '/Machine_Learning_Portfolio.pdf',
  },
  {
    name: 'Mobile Web Application Development Portfolio',
    type: 'Mobile development / UI',
    category: 'Frontend',
    description:
      'Built a portfolio of mobile app exercises covering interactive UI patterns, data loading, navigation, forms, lists, and API-driven screens.',
    evidence:
      'Created wireframes, Android-style interfaces, register/login flows, catalogue screens, pizza ordering logic, contacts, and a library reservation app using Retrofit.',
    stack: ['Java', 'Android', 'RecyclerView', 'Retrofit', 'JSON', 'UI/UX'],
    report: '/Mobile_App_Development_Portfolio.pdf',
    demo: 'https://youtu.be/fjp_ce7TyZ0?si=EEnZtlcHmbv9-Xhl',
  },
  {
    name: 'Applied Software Engineering Design',
    type: 'Software architecture / UML',
    category: 'Architecture',
    description:
      'Designed a component-based hk.net credential package workflow using requirements analysis, UML diagrams, and risk planning.',
    evidence:
      'Produced use case, class, sequence, state, and component diagrams covering authentication, search, document storage, package management, and notifications.',
    stack: ['UML', 'Use Cases', 'Class Diagrams', 'Sequence Diagrams', 'Component Design'],
    report: '/Applied_Software_Engineering_Assessment.pdf',
  },
  {
    name: 'Artificial Intelligence Smart Assistant Analysis',
    type: 'AI theory / agent design',
    category: 'AI',
    description:
      'Analysed smart home assistant behaviour using PEAS, environment classification, learning-agent design, and search algorithm reasoning.',
    evidence:
      'Covered performance, environment, actuators, sensors, observability, deterministic and stochastic behaviour, dynamic environments, and multi-agent interaction.',
    stack: ['AI Agents', 'PEAS', 'Search Algorithms', 'Learning Agents'],
    report: '/Artificial_Intelligence_Assignment.pdf',
  },
];

const roleTracks = [
  {
    title: 'Python Developer',
    match: '92%',
    copy: 'Python project work, data processing, Streamlit AI interfaces, API thinking, and backend internship experience.',
    skills: ['Python', 'Flask/Django', 'JSON', 'MongoDB', 'Testing'],
  },
  {
    title: 'AI Chatbot Developer',
    match: '95%',
    copy: 'Final-year voice chatbot using Whisper, Sentence Transformers, dialogue states, Google TTS, and evaluation metrics.',
    skills: ['Whisper', 'NLP', 'Semantic Search', 'TTS', 'Evaluation'],
  },
  {
    title: 'Junior Full Stack Developer',
    match: '88%',
    copy: 'React portfolio, Python backend exposure, database projects, REST API foundations, and deployable web structure.',
    skills: ['React', 'Python', 'REST APIs', 'MySQL', 'Git'],
  },
];

const capabilityProof = [
  {
    title: 'Backend and APIs',
    copy: 'Python, Flask/Django foundations, REST API thinking, JSON datasets, PyMongo CRUD operations, and structured data handling.',
  },
  {
    title: 'AI and Data',
    copy: 'Whisper speech recognition, Sentence Transformers, ML model evaluation, SQL analysis, R visualisation, and feature engineering.',
  },
  {
    title: 'Frontend and Mobile',
    copy: 'React portfolio UI, Streamlit AI interface, responsive CSS, Android-style app workflows, forms, lists, navigation, and API screens.',
  },
  {
    title: 'Engineering Process',
    copy: 'UML modelling, iterative development, testing scenarios, evaluation metrics, GitHub repositories, documentation, and deployment-ready structure.',
  },
];

function App() {
  const [theme, setTheme] = useState('light');
  const [activeCase, setActiveCase] = useState(caseStudyPoints[0].title);
  const [activeTrack, setActiveTrack] = useState(roleTracks[1].title);
  const [projectFilter, setProjectFilter] = useState('All');

  const projectFilters = useMemo(
    () => ['All', ...Array.from(new Set(academicProjects.map((project) => project.category)))],
    []
  );

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') {
      return academicProjects;
    }
    return academicProjects.filter((project) => project.category === projectFilter);
  }, [projectFilter]);

  const currentCase = caseStudyPoints.find((point) => point.title === activeCase);
  const currentTrack = roleTracks.find((track) => track.title === activeTrack);

  return (
    <main className="site-shell" data-theme={theme}>
      <nav className="topbar" aria-label="Primary navigation">
        <a className="brand" href="#hero" aria-label="Mohammed Mihraz home">
          MM
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#project">Project</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="nav-actions">
          <button
            className="icon-link"
            type="button"
            onClick={() => setTheme(theme === 'light' ? 'deep' : 'light')}
            aria-label="Toggle visual theme"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <a className="icon-link" href={cvPath} download aria-label="Download CV">
            <Download size={18} />
          </a>
        </div>
      </nav>

      <section id="hero" className="hero section-band">
        <div className="hero-copy">
          <p className="eyebrow">
            <MapPin size={16} />
            UK-based BSc Computer Science Graduate
          </p>
          <h1>Mohammed Mihraz Kuzhivetti Nhalil</h1>
          <p className="role">Junior Software Developer / AI Voice Chatbot Developer</p>
          <p className="hero-text">
            Python-focused junior developer with full-stack experience and a final-year AI voice
            chatbot project built for short-term letting guest communication. Seeking junior
            software, Python, full-stack, and AI chatbot developer roles in the UK.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#contact">
              <Mail size={18} />
              Contact
            </a>
            <a className="button secondary" href={emailUrl}>
              <Mail size={18} />
              Email
            </a>
            <a className="button secondary" href={cvPath} download>
              <Download size={18} />
              Download CV
            </a>
          </div>
          <div className="role-switcher" aria-label="Role fit selector">
            {roleTracks.map((track) => (
              <button
                key={track.title}
                className={track.title === activeTrack ? 'is-active' : ''}
                type="button"
                onClick={() => setActiveTrack(track.title)}
              >
                {track.title}
              </button>
            ))}
          </div>
        </div>
        <div className="hero-panel" aria-label="Developer profile summary">
          <img
            className="hero-image"
            src="/developer-workspace.png"
            alt="Professional developer workspace with AI voice chatbot context"
          />
          <div className="status-row">
            <span className="status-dot" />
            Available for junior software and AI chatbot roles
          </div>
          <div className="metric-grid">
            <div>
              <span>BSc</span>
              <p>Computer Science</p>
            </div>
            <div>
              <span>Full Stack</span>
              <p>Python, React, APIs</p>
            </div>
            <div>
              <span>AI Voice</span>
              <p>Guest communication</p>
            </div>
            <div>
              <span>UK</span>
              <p>Recruiter-friendly profile</p>
            </div>
          </div>
          <div className="fit-card">
            <div>
              <span>{currentTrack.match}</span>
              <p>{currentTrack.title} fit</p>
            </div>
            <p>{currentTrack.copy}</p>
            <div className="mini-tags">
              {currentTrack.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="proof-strip section-band" aria-label="Portfolio highlights">
        <div>
          <span>Final-year AI project</span>
          <p>Voice chatbot for Airbnb and short-term letting communication</p>
        </div>
        <div>
          <span>Python + AI</span>
          <p>Whisper, Sentence Transformers, Streamlit, Google TTS</p>
        </div>
        <div>
          <span>Recruiter ready</span>
          <p>Open to UK junior developer and AI automation roles</p>
        </div>
      </section>

      <section id="about" className="section">
        <div className="section-heading">
          <p className="eyebrow">
            <Sparkles size={16} />
            About
          </p>
          <h2>Software graduate focused on useful, well-built products.</h2>
        </div>
        <p className="wide-copy">
          I am a BSc Computer Science graduate building my career in software development, with
          hands-on experience across Python, JavaScript, full-stack web development, databases,
          and API-led systems. My current focus is AI voice chatbot development for short-term
          letting and hospitality workflows, where speed, clarity, contextual responses, and
          dependable automation directly improve guest experience.
        </p>
      </section>

      <section id="skills" className="section split-section">
        <div className="section-heading">
          <p className="eyebrow">
            <Code2 size={16} />
            Skills
          </p>
          <h2>Modern web stack with practical backend strength.</h2>
        </div>
        <div className="skill-grid">
          {skills.map((skill) => (
            <span key={skill} className="skill-pill">
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section id="experience" className="section">
        <div className="timeline-item">
          <div className="timeline-icon">
            <BriefcaseBusiness size={22} />
          </div>
          <div>
            <p className="eyebrow">Experience</p>
            <h2>Junior Python Full Stack Developer Intern</h2>
            <p className="company">Techolas Technologies</p>
            <p className="wide-copy compact">
              Worked on full-stack development tasks using Python-based backend technologies and
              frontend implementation practices. Built experience in application structure,
              database interaction, API workflows, debugging, and shipping maintainable features
              in a professional development environment.
            </p>
          </div>
        </div>
      </section>

      <section id="project" className="section project-section">
        <div className="project-copy">
          <p className="eyebrow">
            <Bot size={16} />
            Featured Project
          </p>
          <h2>AI Voice Chatbot for Airbnb and short-term letting guest communication</h2>
          <p>
            A working final-year project that automates common hospitality enquiries using speech
            recognition, semantic intent classification, dialogue management, and property-specific
            response generation.
          </p>
          <div className="hero-actions">
            <a className="button primary" href={projectReportPath} download>
              <Download size={18} />
              Project Report
            </a>
            <a className="button secondary" href={githubUrl} target="_blank" rel="noreferrer">
              <Github size={18} />
              GitHub
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="project-card">
          <div className="project-card-top">
            <Server size={24} />
            <span>Hospitality automation</span>
          </div>
          <ul>
            {projectHighlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section metrics-section">
        <div className="section-heading">
          <p className="eyebrow">Project Evidence</p>
          <h2>Measured, evaluated, and built as a real working prototype.</h2>
        </div>
        <div className="evidence-grid">
          {projectMetrics.map((metric) => (
            <div className="evidence-card" key={metric.label}>
              <span>{metric.value}</span>
              <p>{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section case-study-section">
        <div className="section-heading">
          <p className="eyebrow">Case Study</p>
          <h2>From guest communication problem to AI-assisted hospitality workflow.</h2>
        </div>
        <div className="case-browser">
          <div className="case-tabs" role="tablist" aria-label="AI chatbot case study">
            {caseStudyPoints.map((point) => (
              <button
                key={point.title}
                className={point.title === activeCase ? 'is-active' : ''}
                type="button"
                onClick={() => setActiveCase(point.title)}
              >
                {point.title}
              </button>
            ))}
          </div>
          <article className="case-display">
            <p className="eyebrow">
              <Zap size={16} />
              {currentCase.title}
            </p>
            <h3>{currentCase.copy}</h3>
            <div className="flow-line">
              <span />
              <span />
              <span />
            </div>
          </article>
        </div>
      </section>

      <section className="section featured-section">
        <div className="section-heading">
          <p className="eyebrow">Featured Work</p>
          <h2>Projects that show practical engineering, AI curiosity, and deployment awareness.</h2>
        </div>
        <div className="featured-grid">
          {featuredProjects.map((project) => (
            <article className="featured-card" key={project.name}>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="mini-tags">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="work" className="section academic-section">
        <div className="section-heading">
          <p className="eyebrow">Selected Academic Projects</p>
          <h2>A broader project base across software, data, AI, mobile, and architecture.</h2>
        </div>
        <div className="filter-row" aria-label="Project category filters">
          <span>
            <Filter size={16} />
            Filter
          </span>
          {projectFilters.map((filter) => (
            <button
              key={filter}
              className={filter === projectFilter ? 'is-active' : ''}
              type="button"
              onClick={() => setProjectFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="academic-grid">
          {filteredProjects.map((project) => (
            <article className="academic-card" key={project.name}>
              <p className="project-type">
                <Layers3 size={14} />
                {project.type}
              </p>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <p>{project.evidence}</p>
              <div className="mini-tags">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <div className="card-actions">
                <a href={project.report} download>
                  <Download size={16} />
                  Report
                </a>
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noreferrer">
                    <Github size={16} />
                    Repo
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    <ArrowUpRight size={16} />
                    Demo
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section capability-section">
        <div className="section-heading">
          <p className="eyebrow">Why Hire Me</p>
          <h2>Evidence that matches junior developer job requirements.</h2>
        </div>
        <div className="capability-grid">
          {capabilityProof.map((item) => (
            <article className="case-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Open to junior developer, full-stack, and AI chatbot opportunities.</h2>
          <p className="wide-copy compact">
            For interview requests, project discussions, or role enquiries, reach out through
            LinkedIn, GitHub, or the CV download.
          </p>
        </div>
        <div className="contact-actions">
          <a className="button primary" href={emailUrl}>
            <Mail size={18} />
            Email
          </a>
          <a className="button secondary" href={cvPath} download>
            <Download size={18} />
            CV
          </a>
          <a
            className="button secondary"
            href={linkedInUrl}
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={18} />
            LinkedIn
            <ArrowUpRight size={16} />
          </a>
          <a
            className="button secondary"
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={18} />
            GitHub
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
    </main>
  );
}

export default App;
