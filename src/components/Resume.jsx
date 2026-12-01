import SectionHeading from './SectionHeading.jsx'
import Icon from './Icon.jsx'
import { profile } from '../data/portfolio.js'

export default function Resume() {
  return (
    <section id="resume" className="section section--alt">
      <div className="container">
        <SectionHeading title="Resume" intro="My original resume, unedited. Open it full size or save a copy." />
        <div className="resume reveal">
          <div className="resume__pages">
            {profile.resumePreviews.map((src, i) => (
              <a key={src} href={profile.resumePdf} target="_blank" rel="noopener noreferrer" aria-label={`Open resume page ${i + 1} as PDF`}>
                <img src={src} alt={`Resume page ${i + 1}`} loading="lazy" />
              </a>
            ))}
          </div>
          <div className="resume__actions">
            <a className="btn btn--primary" href={profile.resumePdf} download="Dhivyaharini_Resume.pdf">
              <Icon name="download" size={18} /> Download Resume
            </a>
            <a className="btn btn--ghost" href={profile.resumePdf} target="_blank" rel="noopener noreferrer">
              <Icon name="external" size={18} /> Open PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
