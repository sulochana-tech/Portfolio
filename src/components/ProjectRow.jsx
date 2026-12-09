import { ArrowUpRight, Github } from 'lucide-react';
import ProjectPreview from './ProjectPreview.jsx';

export default function ProjectRow({ project }) {
  return (
    <article className="project">
      <ProjectPreview project={project} />
      <div className="project-info">
        <h3>{project.name}</h3>
        <p className="project-summary">{project.summary}</p>
        <p className="project-stack">{project.stack.join(', ')}</p>
        <ul className="project-links">
          <li>
            {project.live ? (
              <a href={project.live} target="_blank" rel="noopener noreferrer">
                Live demo <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ) : (
              <span className="is-muted">{project.liveNote || 'Not deployed yet'}</span>
            )}
          </li>
          <li>
            <a href={project.repo} target="_blank" rel="noopener noreferrer">
              <Github size={15} aria-hidden="true" /> Source code
            </a>
          </li>
          {project.extra.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
