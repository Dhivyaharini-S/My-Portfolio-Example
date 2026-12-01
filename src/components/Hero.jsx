import Icon from './Icon.jsx'
import { profile, socials } from '../data/portfolio.js'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__text">
          <p className="hero__hello">Hello, I am</p>
          <h1>{profile.name}</h1>
          <p className="hero__role">{profile.role}</p>
          <p className="hero__tagline">{profile.tagline}</p>
          <p className="hero__intro">{profile.intro}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">
              View My Projects <Icon name="arrow" size={18} />
            </a>
            <a className="btn btn--ghost" href={profile.resumePdf} download="Dhivyaharini_Resume.pdf">
              <Icon name="download" size={18} /> Download Resume
            </a>
          </div>
          <div className="socials" aria-label="Social links">
            {socials.linkedin && (
              <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                <Icon name="linkedin" />
              </a>
            )}
            {socials.github && (
              <a href={socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                <Icon name="github" />
              </a>
            )}
            <a href={`mailto:${profile.email}`} aria-label="Send an email">
              <Icon name="mail" />
            </a>
          </div>
        </div>
        <figure className="hero__photo">
          <div className="hero__frame">
            <picture>
              <source srcSet={profile.photo} type="image/webp" />
              <img src={profile.photoFallback} alt={`Portrait of ${profile.name}`} width="413" height="531" fetchpriority="high" />
            </picture>
          </div>
        </figure>
      </div>
    </section>
  )
}
