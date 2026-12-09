import { ArrowUpRight } from 'lucide-react';
import { profile, projects } from '../data/site.js';
import Section from './Section.jsx';
import ProjectRow from './ProjectRow.jsx';

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="projects">
        {projects.map((project) => <ProjectRow key={project.slug} project={project} />)}
      </div>
      <p className="projects-more">
        More experiments and coursework live on{' '}
        <a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">
          GitHub <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </p>
    </Section>
  );
}
