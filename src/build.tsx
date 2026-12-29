import { writeFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";

function Home() {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Portfolio</title>
      </head>
      <body>
        <main>
          <h1>Portfolio</h1>
          <p>Work in progress.</p>
        </main>
      </body>
    </html>
  );
}

writeFileSync("index.html", "<!doctype html>" + renderToStaticMarkup(<Home />));
