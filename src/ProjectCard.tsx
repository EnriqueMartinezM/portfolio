import type { Project } from "./content/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project">
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <ul aria-label="Tecnologías">
        {project.technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
      <a href={project.demoUrl} aria-label={`Jugar a ${project.title}`}>
        Jugar <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}