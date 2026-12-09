import { experience } from '../data/site.js';
import Section from './Section.jsx';

export default function Experience() {
  return (
    <Section id="experience" title="Experience and community">
      <ol className="timeline">
        {experience.map((item) => (
          <li className="timeline-item" key={`${item.org}-${item.period}`}>
            <p className="timeline-period">{item.period}</p>
            <div>
              <h3>
                {item.role}, {item.org}
              </h3>
              <p className="timeline-kind">{item.kind}</p>
              <p className="timeline-detail">{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
