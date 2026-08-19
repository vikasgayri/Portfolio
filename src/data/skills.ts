export type SkillCategory = {
  id: string;
  label: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    id: "backend",
    label: "Backend",
    skills: ["Spring Boot"],
  },
  {
    id: "database",
    label: "Database",
    skills: ["MySQL", "MongoDB"],
  },
  {
    id: "programming",
    label: "Programming",
    skills: ["Java", "JavaScript"],
  },
  {
    id: "tools",
    label: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Maven", "INTELLIJ IDEA"],
  },
];

export const currentlyLearning = [
  "Full-Stack Development",
  "Spring Boot",
  "React",
  "MongoDB",
  "MySQL",
  "Software Development",
  "Real-world Projects",
];
