import Section from './Section'
import { experience } from '../data/experience'
import './Experience.css'

function Experience() {
  return (
    <Section id="experiencia" title="Experiência">
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.company + job.period} className="timeline__item">
            <p className="timeline__period">{job.period}</p>
            <h3 className="timeline__role">{job.role}</h3>
            <p className="timeline__company">{job.company}</p>
            <ul className="timeline__points">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export default Experience