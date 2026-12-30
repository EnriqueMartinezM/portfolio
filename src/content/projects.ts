export type Project = {
  slug: string;
  title: string;
  summary: string;
  technologies: string[];
  demoUrl: string;
  story?: string;
  repositoryUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "piso-compartido-simulator",
    title: "Piso Compartido Simulator",
    summary:
      "Intenta trabajar en la hostelería, aguantar a tu jefe y a los clientes y conseguir un lugar digno para vivir",
    technologies: ["React", "TypeScript", "Vite"],
    story:
      "Un cliente te dice que el café sabe a lejía. Puedes pedirle disculpas cinco minutos, avisar al jefe o contestarle que os habéis quedado cortos con la lejía. La última opción es reconfortante pero te cuesta 10 puntos de desempeño. Y te devuelve 30 de dignidad. Haz click en el enlace para entenderlo",
    demoUrl:
      "https://piso-compartido-simulator.onrender.com/",
  },
];