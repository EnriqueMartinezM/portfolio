import { writeFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { Layout } from "./Layout";

function Home() {
  return (
    <Layout title="Enrique Martínez · Portfolio">
      <h1>Portfolio</h1>
      <p>En construcción.</p>
    </Layout>
  );
}

writeFileSync(
  "index.html",
  "<!doctype html>" + renderToStaticMarkup(<Home />)
);