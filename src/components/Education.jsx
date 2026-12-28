import Section from './Section'
import { education, courses } from '../data/education'
import './Education.css'

function Education() {
  return (
    <Section id="cursos" title="Formação e Cursos">
      <div className="edu">
        <div>
          <h3 className="edu__heading">Formação acadêmica</h3>
          {education.map((item) => (
            <article key={item.title} className="edu__card">
              <p className="edu__period">{item.period}</p>
              <h4 className="edu__title">{item.title}</h4>
              <p className="edu__institution">
                {item.institution}
                {item.status && <span className="edu__status">{item.status}</span>}
              </p>
            </article>
          ))}
        </div>

        <div>
          <h3 className="edu__heading">Cursos complementares</h3>
          {courses.map((item) => (
            <article key={item.title} className="edu__card">
              <p className="edu__period">{item.period}</p>
              <h4 className="edu__title">{item.title}</h4>
              <p className="edu__institution">{item.institution}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}

export default Education