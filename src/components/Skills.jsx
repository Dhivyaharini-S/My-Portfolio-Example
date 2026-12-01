import SectionHeading from './SectionHeading.jsx'
import Icon from './Icon.jsx'
import { skills } from '../data/portfolio.js'

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <SectionHeading title="Technical skills" intro="The tools and technologies I have learned and worked with." />
        <div className="grid grid--3">
          {skills.map((s) => (
            <article key={s.title} className="card reveal">
              <span className="card__icon"><Icon name={s.icon} /></span>
              <h3>{s.title}</h3>
              <ul className="chips">
                {s.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
