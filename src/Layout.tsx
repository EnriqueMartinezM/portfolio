import type { ReactNode } from "react";

type LayoutProps = {
  title: string;
  description:string;
  children: ReactNode;
};

export function Layout({ title, description, children }: LayoutProps) {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="stylesheet" href="/src/styles.css" />
      </head>

      <body>
        <header>
          <a href="/" aria-label="Enrique Martínez · Inicio">
            E.M.
          </a>
        </header>

        <main>{children}</main>

        <footer>
          <span>Enrique Martínez</span>
          <span className="aside-note" lang="en">
            Didn't find any major issues.
          </span>
        </footer>
      </body>
    </html>
  );
}