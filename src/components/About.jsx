import { about } from '../data/site.js';
import Section from './Section.jsx';

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="prose">
        {about.paragraphs.map((text) => <p key={text}>{text}</p>)}
      </div>
      <dl className="facts">
        {about.facts.map((fact) => (
          <div className="fact" key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
