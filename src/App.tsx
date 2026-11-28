import { ArrowUp, ChartColumn, Check, CloudSun, Code2, Copy, Database, ExternalLink, Github, Linkedin, Mail, Menu, Network, Shapes, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { experience, profile, projects, skills, type Project } from './content'
import { Hero } from './Hero'
import { trackEvent } from './analytics'

const sections = ['about', 'projects', 'experience', 'contact'] as const
type Section = (typeof sections)[number]

const sectionLabels: Record<Section, string> = {
  projects: 'Projects',
  experience: 'Experience',
  about: 'About',
  contact: 'Contact',
}

function Header({ activeSection }: { activeSection: Section | undefined }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="brand" href="#home" onClick={() => setExpanded(false)}>
          <img className="brand-mark" src={import.meta.env.BASE_URL + 'favicon.svg?v=11'} alt="" width={36} height={36} />
          <span>{profile.name}</span>
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-label={expanded ? 'Close menu' : 'Open menu'}
          aria-controls="main-nav"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <X /> : <Menu />}
        </button>
        <nav id="main-nav" aria-label="Main navigation" className={expanded ? 'nav is-open' : 'nav'}
          onKeyDown={(event) => {
            if (event.key === 'Escape' && expanded) {
              setExpanded(false)
              document.querySelector<HTMLButtonElement>('.menu-toggle')?.focus()
            }
          }}
        >
          {sections.map((section) => (
            <a key={section} href={'#' + section}
              aria-current={section === activeSection ? 'location' : undefined}
              onClick={() => setExpanded(false)}>
              {sectionLabels[section]}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

const technologyLogos: Partial<Record<string, string>> = {
  React: 'react',
  TypeScript: 'typescript',
  'Tailwind CSS': 'tailwindcss',
  Docker: 'docker',
  Firebase: 'firebase',
  Storybook: 'storybook',
  Vite: 'vite',
  HTML: 'html',
  CSS: 'css',
  JavaScript: 'javascript',
  Bootstrap: 'bootstrap',
  'React Router': 'react-router',
  Git: 'git',
  Figma: 'figma',
  WordPress: 'wordpress',
  'CSS Modules': 'css-modules',
  'TMDB API': 'tmdb',
  'Next.js': 'nextjs',
}

const technologySymbols: Partial<Record<string, typeof Code2>> = {
  Recharts: ChartColumn,
  'TanStack Query': Database,
  PixiJS: Shapes,
  'OpenWeatherMap API': CloudSun,
  'REST APIs': Network,
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {items.map((item) => {
        const logo = technologyLogos[item]
        const Symbol = technologySymbols[item] ?? Code2

        return (
          <li className="tag inline-flex items-center gap-1.5" key={item}>
            {logo ? (
              <img
                src={import.meta.env.BASE_URL + 'technology/' + logo + '.svg'}
                width={16}
                height={16}
                alt=""
                className="size-4 shrink-0"
              />
            ) : <Symbol size={16} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />}
            {item}
          </li>
        )
      })}
    </ul>
  )
}

function ProjectScreenshot({ project }: { project: Project }) {
  const image = project.screenshot
  if (!image) return null

  return (
    <div className="project-screenshot">
      <img
        src={import.meta.env.BASE_URL + image.file}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
      />
    </div>
  )
}

function ProjectActions({ project }: { project: Project }) {
  if (!project.repository && !project.demo) return null

  return (
    <div className="project-links">
      {project.repository && (
        <a className="button button-small secondary" href={project.repository} data-umami-event="project-github" data-umami-event-project={project.id} target="_blank" rel="noopener noreferrer" aria-label={project.title + ' on GitHub'}>
          <Github size={17} aria-hidden="true" /> GitHub
        </a>
      )}
      {project.demo && (
        <a className="button button-small primary" href={project.demo} data-umami-event="project-live-demo" data-umami-event-project={project.id} target="_blank" rel="noopener noreferrer" aria-label={project.title + ' live demo'}>
          <ExternalLink size={16} aria-hidden="true" /> Live demo
        </a>
      )}
    </div>
  )
}

function ProjectCategory({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <p className="eyebrow">{project.category}</p>
      {project.status && <span className="tag">{project.status}</span>}
    </div>
  )
}

function Projects() {
  return (
    <section id="projects" className="shell content-section" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">Selected projects</h2>
        <p>React applications, component libraries, and browser games.</p>
      </div>
      <div className="project-list">
        {projects.map((project) => (
          <article className="project-card" id={'project-' + project.id} key={project.id}>
            <div className="project-media">
              <ProjectScreenshot project={project} />
              <ProjectActions project={project} />
            </div>

            <div className="project-body">
              <ProjectCategory project={project} />
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <Tags items={project.stack} />
              <div className="project-implementation">
                <h4>Implementation details</h4>
                <p>{project.details}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="shell content-section split" aria-labelledby="experience-title">
      <div className="section-heading"><h2 id="experience-title">Experience</h2><p>Production frontend work for business applications.</p></div>
      <div className="timeline">
        {experience.map((job) => (
          <article className="job" key={job.company}>
            <p className="eyebrow">{job.period}</p>
            <h3>{job.company}</h3>
            <p className="role">{job.role}</p>
            <ul className="job-highlights">{job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
            <div className="job-technologies"><Tags items={job.technologies} /></div>
          </article>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="shell content-section split" aria-labelledby="about-title">
      <div className="section-heading"><h2 id="about-title">About me</h2>
        <p>I’m based in Varna, Bulgaria. In my professional work, I’ve collaborated with designers, backend developers, product owners, and product managers to build and maintain interfaces for ERP and CRM systems, internal dashboards, and WordPress sites.</p>
        <p>I’m currently deepening my React skills through personal projects, with a focus on reusable components.</p>
        <p>I hold a master’s degree in Web Design and Digital Marketing.</p>
      </div>
      <dl className="skills">
        {skills.map(({ label, items }) => <div key={label}><dt>{label}</dt><dd><Tags items={items} /></dd></div>)}
      </dl>
    </section>
  )
}

function ContactCard() {
  const [copyStatus, setCopyStatus] = useState('')

  useEffect(() => {
    if (copyStatus !== 'Email copied.') return

    const timeout = window.setTimeout(() => setCopyStatus(''), 3000)
    return () => window.clearTimeout(timeout)
  }, [copyStatus])

  async function copyEmail() {
    setCopyStatus('')
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyStatus('Email copied.')
      trackEvent('copy-email')
    } catch {
      setCopyStatus('Select the email address to copy it manually.')
    }
  }

  return (
    <div className="contact-card">
      <p className="contact-card-name">{profile.name}</p>
      <p className="contact-card-role">Frontend Developer</p>
      <div className="flex flex-wrap items-center gap-1">
        <a className="contact-email" href={'mailto:' + profile.email} data-umami-event="contact-email">{profile.email}</a>
        <span className="contact-copy-control">
          <button className="contact-copy" type="button" onClick={copyEmail} aria-label="Copy email">
            <Copy size="1em" aria-hidden="true" />
          </button>
          <span className="contact-copy-tooltip" aria-hidden="true">Copy email</span>
        </span>
      </div>
      <div className="contact-socials flex flex-wrap items-center gap-2">
        <a className="contact-icon-link" href={profile.linkedin} data-umami-event="contact-linkedin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
          <Linkedin size={16} aria-hidden="true" />
        </a>
        <a className="contact-icon-link" href={profile.github} data-umami-event="contact-github" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
          <Github size={16} aria-hidden="true" />
        </a>
      </div>
      <p className="contact-copy-status" role="status">
        {copyStatus === 'Email copied.' ? (
          <span className="contact-copy-success"><Check size="1em" aria-hidden="true" /> {copyStatus}</span>
        ) : copyStatus && <span className="contact-copy-error">{copyStatus}</span>}
      </p>

    </div>
  )
}

function Contact() {
  return (
    <section id="contact" className="content-section contact-band" aria-labelledby="contact-title">
      <div className="shell contact-panel">
        <div><h2 id="contact-title">Let’s get in touch.</h2><p>I’m open to frontend and React developer opportunities.</p></div>
        <div className="contact-actions flex flex-wrap items-center gap-3">
          <a className="button primary" href={'mailto:' + profile.email} data-umami-event="contact-email"><Mail size={18} aria-hidden="true" /> Email me</a>
          <a className="button secondary" href={profile.linkedin} data-umami-event="contact-linkedin" target="_blank" rel="noopener noreferrer"><Linkedin size={17} aria-hidden="true" /> LinkedIn</a>
          <a className="button secondary" href={profile.github} data-umami-event="contact-github" target="_blank" rel="noopener noreferrer"><Github size={17} aria-hidden="true" /> GitHub</a>
        </div>
      </div>
    </section>
  )
}

const sectionComponents = { experience: Experience, about: About, contact: Contact }

function useActiveSection() {
  const [activeSection, setActiveSection] = useState<Section>()

  useEffect(() => {
    const targets = sections.map((id) => ({ id, element: document.getElementById(id) }))
    let frame: number | undefined

    function update() {
      frame = undefined
      let current: Section | undefined

      for (const { id, element } of targets) {
        if (!element) continue

        const offset = Number.parseFloat(getComputedStyle(element).scrollMarginBlockStart)
        if (element.getBoundingClientRect().top <= offset + 2) current = id
      }

      if (current && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = sections[sections.length - 1]
      }

      setActiveSection(current)
    }

    function schedule() {
      frame ??= window.requestAnimationFrame(update)
    }

    if (window.scrollY === 0 && window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('hashchange', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('hashchange', schedule)
      if (frame !== undefined) window.cancelAnimationFrame(frame)
    }
  }, [])

  return activeSection
}

export function App() {
  const activeSection = useActiveSection()

  return (
    <div id="home" className="portfolio" tabIndex={-1}>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header activeSection={activeSection} />
      <main id="main" tabIndex={-1}>
        <Hero />

        {sections.map((section) => {
          if (section === 'projects') {
            return (
              <div className="section-divider" key={section}><Projects /></div>
            )
          }

          const Component = sectionComponents[section]
          if (section === 'experience') {
            return <div className="section-divider" key={section}><Component /></div>
          }
          return <Component key={section} />
        })}
      </main>
      <footer className="footer">
        <div className="shell">
          <div className="footer-content">
            <div className="footer-purpose">
              <p>I built this portfolio to share my personal frontend projects, including a React component library, a data visualization dashboard, and two browser games. Each project includes a short note on how I built it.</p>
            </div>
            <ContactCard />
          </div>
        </div>
        <p className="footer-copyright">© 2026 {profile.name}. All rights reserved.</p>
      </footer>
      <a className="back-to-top" href="#home" aria-label="Back to top" title="Back to top">
        <ArrowUp size={22} aria-hidden="true" />
      </a>
    </div>
  )
}
