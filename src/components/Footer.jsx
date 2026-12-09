import { profile } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>&copy; {new Date().getFullYear()} {profile.name}</p>
        <p>Built with React and Vite</p>
      </div>
    </footer>
  );
}
