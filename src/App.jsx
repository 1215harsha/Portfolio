import { useEffect, useRef, useState } from 'react'
import { credentials, education, experience, featured, profile, projects, research, skills } from './content.js'
import heroImage from './assets/acrylic-study.webp'

function ProjectLinks({ project }) {
  if (!project.demo && !project.source) return null

  return (
    <div className="project-links">
      {project.demo && <a href={project.demo} aria-label={(project.demoLabel ?? 'Live demo') + ' of ' + project.title}>{project.demoLabel ?? 'Live demo'} <span aria-hidden="true">↗</span></a>}
      {project.source && <a href={project.source} aria-label={'View source for ' + project.title}>View source <span aria-hidden="true">↗</span></a>}
    </div>
  )
}

function Stack({ items }) {
  return (
    <ul className="stack" aria-label="Technologies">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  )
}

function ProjectMeta({ project }) {
  return (
    <div className="project-meta">
      <p className="category">{project.category}</p>
      {project.dates && <p className="project-date">{project.dates}</p>}
    </div>
  )
}

function ReportPreview() {
  return (
    <div className="report-preview" aria-hidden="true">
      <div className="report">
        <div className="report-header">
          <span><b className="report-mark">↗</b> InsightPress</span>
          <span className="report-file">Sample report</span>
        </div>
        <div className="report-content">
          <span className="report-label">TIME SERIES</span>
          <strong>Sales forecast</strong>
          <div className="report-chart">
            {[34, 48, 42, 60, 52, 67, 58, 72, 77, 86, 92, 98].map((height, index) => (
              <i key={index} className={index >= 8 ? 'forecast' : ''} style={{ height: height + '%' }} />
            ))}
          </div>
          <div className="report-legend"><span>Observed</span><span>Forecast</span></div>
        </div>
      </div>
    </div>
  )
}

function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (project && !dialog.open) dialog.showModal()
  }, [project])

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
    >
      {project && (
        <div className="project-dialog-content">
          <button
            type="button"
            className="project-dialog-close"
            aria-label="Close project details"
            autoFocus
            onClick={() => dialogRef.current.close()}
          >
            <span aria-hidden="true">×</span>
          </button>
          <ProjectMeta project={project} />
          <h2 id="project-dialog-title">{project.title}</h2>
          <p className="dialog-summary">{project.description}</p>
          <h3>Project highlights</h3>
          <ul className="project-highlights">
            {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
          <Stack items={project.stack} />
          <ProjectLinks project={project} />
        </div>
      )}
    </dialog>
  )
}

function ProjectActions({ project, onOpen }) {
  return (
    <div className="project-actions">
      <button
        type="button"
        className="project-detail"
        aria-label={'Project details for ' + project.title}
        aria-haspopup="dialog"
        onClick={(event) => onOpen(project, event.currentTarget)}
      >
        Project details <span aria-hidden="true">→</span>
      </button>
      <ProjectLinks project={project} />
    </div>
  )
}

const filters = [
  { id: 'all', label: 'All projects' },
  { id: 'data', label: 'Data & ML' },
  { id: 'web', label: 'Web & mobile' },
]

function SelectedWork() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
  const openerRef = useRef(null)

  function openProject(project, opener) {
    openerRef.current = opener
    setSelectedProject(project)
  }

  function closeProject() {
    setSelectedProject(null)
    openerRef.current?.focus({ preventScroll: true })
  }

  const matchesFilter = (project) => activeFilter === 'all' || project.group === activeFilter
  const showFeatured = matchesFilter(featured)
  const visibleProjects = projects.filter(matchesFilter)
  const visibleCount = visibleProjects.length + Number(showFeatured)

  return (
    <section className="work shell" id="projects" aria-labelledby="work-title">
      <div className="section-heading" data-reveal>
        <h2 id="work-title">Selected work<span>.</span></h2>
        <a className="text-link" href={profile.github + '?tab=repositories'}>All repositories <span aria-hidden="true">↗</span></a>
      </div>

      <div className="project-filters" role="group" aria-label="Filter projects">
        {filters.map(({ id, label }) => (
          <button
            type="button"
            key={id}
            aria-pressed={activeFilter === id}
            aria-controls="project-results"
            onClick={() => setActiveFilter(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{visibleCount} projects shown</p>

      <div id="project-results">
        {showFeatured && (
          <article className="featured">
            <ReportPreview />
            <div className="featured-copy">
              <ProjectMeta project={featured} />
              <h3>{featured.title}</h3>
              <p>{featured.description}</p>
              <Stack items={featured.stack} />
              <ProjectActions project={featured} onOpen={openProject} />
            </div>
          </article>
        )}

        <div className="project-list">
          {visibleProjects.map((project) => (
            <article className="project" key={project.title}>
              <ProjectMeta project={project} />
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <Stack items={project.stack} />
              <ProjectActions project={project} onOpen={openProject} />
            </article>
          ))}
        </div>
      </div>
      <ProjectDialog project={selectedProject} onClose={closeProject} />
    </section>
  )
}

function Experience() {
  return (
    <section className="experience shell" id="experience" aria-labelledby="experience-title">
      <div className="section-heading" data-reveal>
        <h2 id="experience-title">Experience<span>.</span></h2>
      </div>
      {experience.map(({ role, organization, dates, project, details, stack }) => (
        <article className="experience-entry" data-reveal key={role}>
          <div>
            <p className="category">{dates}</p>
            <h3>{role}</h3>
            {organization && <p className="organization">{organization}</p>}
          </div>
          <div>
            {project && <h4>{project}</h4>}
            <ul className="experience-details">
              {details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
            <Stack items={stack} />
          </div>
        </article>
      ))}
    </section>
  )
}

function Background() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="shell">
        <div className="about-grid" data-reveal>
          <div>
            <h2 id="about-title">About me<span>.</span></h2>
            <p>I’m Harsha, a software developer based in Hyderabad, India, and a 2026 Information Technology graduate. I build web applications, reporting tools, and machine learning prototypes.</p>
          </div>
          <article className="research">
            <p className="category">IEEE conference paper</p>
            <h3>{research.title}</h3>
            <p>{research.description}</p>
            <div className="project-links">
              <a href={research.paper}>Read on IEEE Xplore <span aria-hidden="true">↗</span></a>
              <a href={research.certificate}>Presentation certificate <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        </div>
        <div className="background-grid" data-reveal>
          <div>
            <h3>Education</h3>
            <dl className="milestones">
              {education.map(({ qualification, institution, dates, result }) => (
                <div key={qualification}>
                  <dt>{qualification}</dt>
                  <dd>{institution}</dd>
                  <dd>{dates} · {result}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3>Courses & recognition</h3>
            <dl className="milestones">
              {credentials.map(([title, description]) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="skills" data-reveal>
          <h3>Technical skills</h3>
          <dl className="skills-grid">
            {skills.map(([category, items]) => (
              <div key={category}>
                <dt>{category}</dt>
                <dd>{items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

function App() {
  const mainRef = useRef(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('has-entered')
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.15 })

    mainRef.current.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header shell" id="top">
        <a className="brand" href="#top" aria-label={profile.name + ' home'}>
          <span className="brand-mark" aria-hidden="true">H<span>.</span></span>
          <span className="brand-name">Harsha Vardhan</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#projects">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="#contact">Contact <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="main" ref={mainRef} tabIndex={-1}>
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy" data-reveal>
            <p className="hero-name"><span aria-hidden="true" />{profile.name}</p>
            <h1 id="hero-title">Software with<br />data <em>at its core.</em></h1>
            <p className="hero-summary">I build full-stack applications and machine learning tools, from school management systems to analytics you can share.</p>
            <div className="hero-links">
              <a className="button" href="#projects">Explore my work <span aria-hidden="true">↓</span></a>
              <a className="resume-button" href="./Harsha-Vardhan-Resume.pdf" download="Harsha-Vardhan-Resume.pdf">Download résumé <span aria-hidden="true">↓</span></a>
              <a className="text-link" href={profile.github}>GitHub <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className="hero-art" data-reveal>
            <img src={heroImage} alt="" width="900" height="900" fetchPriority="high" />
          </div>
        </section>

        <SelectedWork />

        <Experience />
        <Background />

        <section className="contact shell" id="contact" aria-labelledby="contact-title" data-reveal>
          <div>
            <h2 id="contact-title">Let’s talk<span>.</span></h2>
            <p>I’m open to software roles, research collaborations, and graduate study opportunities.</p>
          </div>
          <a className="button" href={'mailto:' + profile.email}>Email me <span aria-hidden="true">↗</span></a>
        </section>
      </main>

      <footer className="site-footer shell">
        <span>{profile.name}</span>
        <div>
          <a href={profile.github}>GitHub <span aria-hidden="true">↗</span></a>
          <a href={profile.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
        </div>
      </footer>
    </>
  )
}

export default App
