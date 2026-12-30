import { defineConfig } from "vite";
import { projects } from "./src/content/projects";

export default defineConfig({
  appType: "mpa",
  build: {
    rolldownOptions: {
      input: [
        "index.html",
        ...projects.map(({ slug }) => `projects/${slug}/index.html`),
      ],
    },
  },
});