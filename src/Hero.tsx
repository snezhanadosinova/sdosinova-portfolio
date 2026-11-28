import { ArrowDown, Download, MapPin } from 'lucide-react'
import { profile, projects } from './content'

function ProjectIndex() {
  return (
    <aside className="hero-index" aria-labelledby="hero-index-title">
      <h2 id="hero-index-title">Project index</h2>
      <ul>
        {projects.map((project) => (
          <li key={project.id}>
            <a href={'#project-' + project.id}>
              <span>{project.title}</span>
              <ArrowDown size={15} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}

export function Hero() {
  return (
    <div className="hero-band">
      <section className="shell hero" aria-labelledby="hero-title">
        <div className="hero-identity">
          <p className="hero-role">Frontend Developer</p>
          <h1 id="hero-title">Snezhana <em>Dosinova</em></h1>
        </div>
        <div className="hero-copy">
          <p className="hero-intro">I have over six years of frontend experience building interfaces for business applications. My personal projects with React and TypeScript include a component library and a dashboard for analyzing team collaboration.</p>
          <div className="hero-location">
            <p className="location"><MapPin size={16} /> Varna, Bulgaria</p>
            <p className="availability">Open to remote, hybrid, and on-site roles.</p>
          </div>
          <div className="hero-actions flex flex-wrap gap-3">
            <a className="button primary" href="#projects">View projects <ArrowDown size={17} /></a>
            <a className="button secondary" href={profile.cv} download data-umami-event="download-cv"><Download size={17} /> Download CV</a>
          </div>
        </div>
        <ProjectIndex />
      </section>
    </div>
  )
}
