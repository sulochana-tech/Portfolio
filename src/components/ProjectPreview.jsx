/**
 * Screenshot when one exists in /public/projects, otherwise a quiet typographic
 * preview. It never pretends to be a screenshot of the real application.
 */
export default function ProjectPreview({ project }) {
  if (project.image) {
    return (
      <div className="preview">
        <img src={project.image} alt={`Screenshot of ${project.name}`} loading="lazy" width="800" height="500" />
      </div>
    );
  }
  return (
    <div className="preview preview-fallback" aria-hidden="true">
      <span className="preview-initial">{project.name.charAt(0)}</span>
    </div>
  );
}
