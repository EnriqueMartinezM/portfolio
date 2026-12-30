import { Layout } from "./Layout";
import type { Project } from "./content/projects";

export function ProjectPage({
  project,
}: {
  project: Project;
}) {
  return (
    <Layout
      title={`${project.title} · Enrique Martínez`}
      description={project.summary}
    >
      <article className="detail">
        <a href="/#projects-title">
          ← Volver a proyectos
        </a>

        <h1>{project.title}</h1>

        <p>{project.summary}</p>

        <a href={project.demoUrl}>
          Jugar ↗
        </a>

        {project.repositoryUrl && (
          <a href={project.repositoryUrl}>
            GitHub ↗
          </a>
        )}

        {project.story && (
          <p>{project.story}</p>
        )}

        <p>{project.technologies.join(" · ")}</p>
      </article>
    </Layout>
  );
}