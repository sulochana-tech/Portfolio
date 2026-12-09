import { skillGroups } from '../data/site.js';
import Section from './Section.jsx';
import TechIcon from './TechIcon.jsx';

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="skill-groups">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.group}>
            <h3>{group.group}</h3>
            <ul className="skill-list">
              {group.items.map((item) => (
                <li key={item.name}>
                  <TechIcon name={item.icon} />
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
