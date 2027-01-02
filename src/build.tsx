import { mkdirSync, writeFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { Layout } from "./Layout";
import { ProjectCard } from "./ProjectCard";
import { ProjectPage } from "./ProjectPage";
import { projects } from "./content/projects";
import { ProfilePage } from "./ProfilePage";

function Home() {
  return (
    <Layout
      title="Enrique Martínez · Portfolio"
      description="Proyectos de software y escritos de Enrique Martínez, desarrollador y periodista en Vigo."
    >
      <section className="intro">
        <div>
          <h1>Hola, soy Enrique.</h1>

          <p>
            Estudié Periodismo, después Estadística y ahora desarrollo software.
            De momento.
          </p>

          <p className="location">
            <span aria-hidden="true">📍</span> Vigo, Galicia
          </p>

          <nav aria-label="Enlaces destacados">
            <div>
              Proyectos
              {projects.map((project) => (
                <a key={project.slug} href={project.demoUrl}>
                  Jugar a {project.title} ↗
                </a>
              ))}
            </div>

            <div>
              Escritos
              <a href="https://substack.com/@enriquesmm">
                Substack ↗
              </a>
              <a href="https://www.laregion.es/autores/enrique-martinez/">
                La Región ↗
              </a>
              <a href="https://letrasnegrasruidoblanco.blogspot.com/">
                Letras Negras sobre Ruido Blanco ↗
              </a>
            </div>

            <div>
              Perfiles
              <a href="/about/">Perfil y contacto</a>
              <a href="https://github.com/EnriqueMartinezM">
                GitHub ↗
              </a>
              <a href="https://www.linkedin.com/in/enrique-martinez-m/">
                LinkedIn ↗
              </a>
            </div>
          </nav>
        </div>

        <figure>
          <img
            src="/portrait.jpg"
            width="1600"
            height="1200"
            alt="Enrique Martínez junto al río"
          />
          <figcaption>Foto de Irene!</figcaption>
        </figure>
      </section>

      <section className="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">Proyectos</h2>

        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </section>
    </Layout>
  );
}

writeFileSync(
  "index.html",
  "<!doctype html>" + renderToStaticMarkup(<Home />)
);

// /about/ is served from the index.html file inside the about directory.
mkdirSync("about", { recursive: true });

writeFileSync(
  "about/index.html",
  "<!doctype html>" + renderToStaticMarkup(<ProfilePage />)
);

for (const project of projects) {
  const directory = `projects/${project.slug}`;

  mkdirSync(directory, { recursive: true });

  writeFileSync(
    `${directory}/index.html`,
    "<!doctype html>" +
      renderToStaticMarkup(<ProjectPage project={project} />)
  );
}