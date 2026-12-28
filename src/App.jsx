import { useState } from 'react'
import { featured, milestones, profile, projects } from './content.js'
import heroImage from './assets/acrylic-study.webp'

function ProjectLinks({ project }) {
  if (!project.demo && !project.source) return null

  return (
    <div className="project-links">
      {project.demo && <a href={project.demo} aria-label={'Live demo of ' + project.title}>Live demo <span aria-hidden="true">↗</span></a>}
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

const filters = [
  { id: 'all', label: 'All projects' },
  { id: 'data', label: 'Data & ML' },
  { id: 'web', label: 'Web & mobile' },
]

function SelectedWork() {
  const [activeFilter, setActiveFilter] = useState('all')
  const matchesFilter = (project) => activeFilter === 'all' || project.group === activeFilter
  const showFeatured = matchesFilter(featured)
  const visibleProjects = projects.filter(matchesFilter)
  const visibleCount = visibleProjects.length + Number(showFeatured)

  return (
    <section className="work shell" id="projects" aria-labelledby="work-title">
      <div className="section-heading">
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
              <p className="category">{featured.category}</p>
              <h3>{featured.title}</h3>
              <p>{featured.description}</p>
              <Stack items={featured.stack} />
              <ProjectLinks project={featured} />
            </div>
          </article>
        )}

        <div className="project-list">
          {visibleProjects.map((project) => (
            <article className="project" key={project.title}>
              <p className="category">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <Stack items={project.stack} />
              <ProjectLinks project={project} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function App() {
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
          <a href="#about">About</a>
          <a className="nav-contact" href="#contact">Contact <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-name"><span aria-hidden="true" />{profile.name}</p>
            <h1 id="hero-title">Software with<br />data <em>at its core.</em></h1>
            <p className="hero-summary">I build full-stack applications and machine learning tools, from campus recruitment portals to analytics you can share.</p>
            <div className="hero-links">
              <a className="button" href="#projects">Explore my work <span aria-hidden="true">↓</span></a>
              <a className="text-link" href={profile.github}>GitHub <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className="hero-art">
            <img src={heroImage} alt="" width="900" height="900" fetchPriority="high" />
          </div>
        </section>

        <SelectedWork />

        <section className="about" id="about" aria-labelledby="about-title">
          <div className="shell about-grid">
            <div>
              <h2 id="about-title">About me<span>.</span></h2>
              <p>I’m Harsha, a software developer based in Hyderabad, India. I studied Information Technology at MLR Institute of Technology. My work spans Python, JavaScript, and applied machine learning.</p>
            </div>
            <div>
              <h3>Research & experience</h3>
              <dl className="milestones">
                {milestones.map(([title, description]) => (
                  <div key={title}>
                    <dt>{title}</dt>
                    <dd>{description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="contact shell" id="contact" aria-labelledby="contact-title">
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
