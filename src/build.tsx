import { writeFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { Layout } from "./Layout";

function Home() {
  return (
    <Layout title="Enrique Martínez · Portfolio">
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
              <a href="https://piso-compartido-simulator.onrender.com/">
                Jugar a Piso Compartido Simulator ↗
              </a>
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
    </Layout>
  );
}

writeFileSync(
  "index.html",
  "<!doctype html>" + renderToStaticMarkup(<Home />)
);