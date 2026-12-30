export type Project = {
  slug: string;
  title: string;
  summary: string;
  technologies: string[];
  demoUrl: string;
};

export const projects: Project[] = [
  {
    slug: "piso-compartido-simulator",
    title: "Piso Compartido Simulator",
    summary:
      "Intenta trabajar en la hostelería y conseguir un lugar digno en el que vivir",
    technologies: ["React", "TypeScript", "Vite"],
    demoUrl: "https://piso-compartido-simulator.onrender.com/",
  },
];