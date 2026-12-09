import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/site.js';
import Section from './Section.jsx';
import ContactForm from './ContactForm.jsx';

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="contact-lead">
        I'm open to internships, collaborations and conversations about software. The quickest way to reach me is below.
      </p>
      <ul className="contact-links">
        {profile.email && (
          <li>
            <a href={`mailto:${profile.email}`}><Mail size={18} aria-hidden="true" /> {profile.email}</a>
          </li>
        )}
        <li>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            <Github size={18} aria-hidden="true" /> github.com/{profile.githubUser}
          </a>
        </li>
        <li>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <Linkedin size={18} aria-hidden="true" /> LinkedIn profile
          </a>
        </li>
      </ul>
      <ContactForm />
    </Section>
  );
}
