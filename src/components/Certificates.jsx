import SectionHeading from './SectionHeading.jsx'
import Icon from './Icon.jsx'
import { certificates, licenses } from '../data/portfolio.js'

export default function Certificates() {
  return (
    <section id="certificates" className="section">
      <div className="container">
        <SectionHeading
          title="Certificates and achievements"
          intro="Training, internships, recognition and presentations."
        />
        <div className="grid grid--3">
          {certificates.map((c) => (
            <article key={c.title} className="card cert reveal">
              <div className="cert__preview">
                {c.image ? (
                  <img src={c.image} alt={`${c.title} certificate`} loading="lazy" />
                ) : (
                  <div className="cert__placeholder" aria-hidden="true">
                    <Icon name="award" size={30} />
                  </div>
                )}
              </div>
              <p className="project__type">{c.kind}</p>
              <h3>{c.title}</h3>
              <p className="cert__issuer">{c.issuer}{c.date ? `, ${c.date}` : ''}</p>
              {c.detail && <p>{c.detail}</p>}
              {c.link && (
                <a className="text-link" href={c.link} target="_blank" rel="noopener noreferrer">
                  View credential <Icon name="external" size={15} />
                </a>
              )}
            </article>
          ))}
        </div>

        <div id="licenses" className="licenses reveal">
          <h3>Licenses and certifications</h3>
          <ul className="licenses__list">
            {licenses.map((l) => (
              <li key={l.name}>
                <span className="card__icon card__icon--sm"><Icon name="award" size={18} /></span>
                <div>
                  <strong>{l.name}</strong>
                  <p>
                    {[l.issuer, l.date && `Issued ${l.date}`, l.credentialId && `ID ${l.credentialId}`]
                      .filter(Boolean)
                      .join(' | ') || l.note}
                  </p>
                  {l.link && (
                    <a className="text-link" href={l.link} target="_blank" rel="noopener noreferrer">
                      Verify <Icon name="external" size={15} />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
