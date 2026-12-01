import SectionHeading from './SectionHeading.jsx'
import Icon from './Icon.jsx'
import { interests } from '../data/portfolio.js'

export default function Interests() {
  return (
    <section id="interests" className="section">
      <div className="container">
        <SectionHeading title="Areas of interest" />
        <div className="grid grid--3">
          {interests.map((i) => (
            <article key={i.title} className="card card--interest reveal">
              <span className="card__icon"><Icon name={i.icon} /></span>
              <h3>{i.title}</h3>
              <p>{i.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
