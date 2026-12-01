import SectionHeading from './SectionHeading.jsx'
import Icon from './Icon.jsx'
import { projects } from '../data/portfolio.js'

function ProjectCard({ p }) {
  return (
    <article className="card project reveal">
      <div className={`project__media${p.imageFit === 'contain' ? ' project__media--contain' : ''}`}>
        {p.image ? (
          <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
        ) : (
          <div className="project__placeholder" aria-hidden="true">
            <Icon name="folder" size={34} />
            <span>{p.title}</span>
          </div>
        )}
      </div>
      <div className="project__body">
        <p className="project__type">{p.type}</p>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        {p.features?.length > 0 && (
          <ul className="project__features">
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        )}
        {p.tech?.length > 0 && (
          <ul className="chips">
            {p.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
        {(p.github || p.demo) && (
          <div className="project__links">
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer">
                <Icon name="github" size={18} /> Code
              </a>
            )}
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noopener noreferrer">
                <Icon name="external" size={18} /> Live Demo
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <SectionHeading title="Projects" intro="Projects from my training, internships and degree." />
        <div className="grid grid--3">
          {projects.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
