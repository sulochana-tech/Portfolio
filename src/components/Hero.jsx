import { ArrowDown, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/site.js';
import ContributionGraph from './ContributionGraph.jsx';

export default function Hero() {
  return (
    <section className="hero container" id="top" aria-labelledby="hero-title">
      <p className="hero-role">{profile.title}</p>
      <h1 className="hero-name" id="hero-title">{profile.name}</h1>
      <p className="hero-headline">{profile.headline}</p>
      <p className="hero-intro">{profile.intro}</p>

      <div className="hero-actions">
        <a className="button" href="#projects">
          View projects <ArrowDown size={16} aria-hidden="true" />
        </a>
        <a className="icon-link" href={profile.github} target="_blank" rel="noopener noreferrer">
          <Github size={18} aria-hidden="true" /> GitHub
        </a>
        <a className="icon-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          <Linkedin size={18} aria-hidden="true" /> LinkedIn
        </a>
      </div>

      <ContributionGraph username={profile.githubUser} />
    </section>
  );
}
