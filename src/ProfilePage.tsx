import { Layout } from "./Layout";

export function ProfilePage() {
  return (
    <Layout
      title="Contacto · Enrique Martínez"
      description="Enrique Martínez, desarrollador web junior vigués. Experiencia con Java, Javascript, TypeScript, React y Node.js."
    >
      <article className="profile">
        <h1>Perfil y contacto</h1>
        <p>
          Soy Enrique Martínez, desarrollador web junior vigués.
          Me he formado en Desarrollo de Aplicaciones Web, Estadística y Periodismo.
        </p>

        <section>
          <h2>Experiencia</h2>
          <p>
            Durante mis prácticas en <a href="https://datcisions.com/">Datcisions</a>,
            entre otras tareas, configuré la monitorización de errores con Sentry y contribuí al
            MVP de un módulo de optimización de descuentos con React y Node.js.
          </p>
        </section>

        <section>
          <h2>Proyecto destacado</h2>
          <p>
            <a href="/projects/piso-compartido-simulator/">
              Piso Compartido Simulator
            </a>{" "}
            fue mi proyecto de fin de ciclo. Puedes jugar ya a su primera versión.
            Vuelve de vez en cuando, porque estoy desarrollando nuevas funcionalidades para hacerlo aún más desquiciante.
          </p>
        </section>

        <section>
          <h2>Contacto</h2>
          <p>
            Puedes escribirme por{" "}
            <a href="https://www.linkedin.com/in/enrique-martinez-m/">LinkedIn</a>{" "}
            y ver mi trabajo público, como el código de este mismo portfolio, en{" "}
            <a href="https://github.com/EnriqueMartinezM">GitHub</a>.
          </p>
        </section>
      </article>
    </Layout>
  );
}