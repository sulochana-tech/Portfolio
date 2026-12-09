import {
  siC, siCplusplus, siCss, siDart, siExpress, siFlutter, siGit, siGithub, siHtml5,
  siJavascript, siMongodb, siNextdotjs, siNodedotjs, siReact, siSupabase, siTailwindcss,
  siTypescript, siVercel, siVite, siWordpress,
} from 'simple-icons';

const icons = {
  c: siC, cpp: siCplusplus, css: siCss, dart: siDart, express: siExpress, flutter: siFlutter,
  git: siGit, github: siGithub, html5: siHtml5, javascript: siJavascript, mongodb: siMongodb,
  nextjs: siNextdotjs, nodejs: siNodedotjs, react: siReact, supabase: siSupabase,
  tailwind: siTailwindcss, typescript: siTypescript, vercel: siVercel, vite: siVite,
  wordpress: siWordpress,
};

/** Monochrome technology glyph; colour comes from CSS (currentColor). */
export default function TechIcon({ name, size = 18 }) {
  const icon = icons[name];
  if (!icon) return null;
  return (
    <svg
      className="tech-icon"
      role="img"
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d={icon.path} />
    </svg>
  );
}
