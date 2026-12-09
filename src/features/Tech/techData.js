import Icons from "./components/Icons";

export const TECH_CATEGORIES = [
  {
    id: "backend",
    accent: "#67e8f9",
    techs: [
      { id: "go", name: "Go", icon: Icons.go },
      { id: "php", name: "PHP", icon: Icons.php },
      { id: "laravel", name: "Laravel", icon: Icons.laravel },
    ],
  },
  {
    id: "frontend",
    accent: "#7dd3fc",
    techs: [
      { id: "javascript", name: "JavaScript", icon: Icons.javascript },
      { id: "react", name: "React", icon: Icons.react },
      { id: "next", name: "Next.js", icon: Icons.next },
      { id: "tailwind", name: "Tailwind CSS", icon: Icons.tailwind },
    ],
  },
  {
    id: "data",
    accent: "#ffd0a1",
    techs: [
      { id: "postgre", name: "PostgreSQL", icon: Icons.postgre },
      { id: "mysql", name: "MySQL", icon: Icons.mysql },
      { id: "github", name: "GitHub", icon: Icons.github },
    ],
  },
];

export const ALL_TECHS = TECH_CATEGORIES.flatMap((category) =>
  category.techs.map((tech) => ({ ...tech, cat: category.id })),
);

export const findCategory = (techId) =>
  TECH_CATEGORIES.find((category) =>
    category.techs.some((tech) => tech.id === techId),
  );

export const CATEGORY_LABEL_KEYS = {
  backend: "tech.categories.backend",
  frontend: "tech.categories.frontend",
  data: "tech.categories.data",
};
