import { defineConfig } from "vite";
import { projects } from "./src/content/projects";

export default defineConfig({
  appType: "mpa",
  build: {
    rolldownOptions: {
      input: [
        "index.html",
        // Include the generated profile page in Vite's production build.
        "about/index.html",
        ...projects.map(({ slug }) => `projects/${slug}/index.html`),
      ],
    },
  },
});