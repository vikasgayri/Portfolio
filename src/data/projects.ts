import scholarhubImg from "../assets/projects/scholarhub.png";

export type Project = {
  id: string;
  number: string;
  title: string;
  description: string;
  features: string[];
  tech: string[];
  category: "Frontend" | "Full Stack" | "Backend" | "Other";
  github: string;
  demo: string;
  image: string;
};

export const projects: Project[] = [
  {
    id: "scholarhub",
    number: "1",
    title: "ScholarHub",
    description:
      "A full-stack scholarship management platform with student and admin workflows, secure authentication, and document handling.",
    features: [
      "Student registration, email OTP verification, and login with JWT-secured sessions",
      "Scholarship browsing and search, with applications tied to deadline and duplicate checks",
      "Document upload, verification, and review, with 5MB limit and PDF/PNG/JPEG restrictions",
      "Admin panel for user management, application review, document review, and scholarship management",
      "Dockerized deployment with MongoDB, backend, and frontend services",
    ],
    tech: [
      "React 18",
      "React Router",
      "Spring Boot 3.4.4",
      "Java 21",
      "Spring Security",
      "MongoDB",
      "JWT",
      "Docker",
    ],
    category: "Full Stack",
    github: "https://github.com/vikasgayri/scholarship-portal",
    demo: "https://scholarhubproject.netlify.app/",
    image: scholarhubImg,
  },

  {
    id: "java-bank",
    number: "2",
    title: "Java Bank",
    description:
      "A menu-driven console banking system built with core Java, supporting multiple accounts, secure login and fund transfers.",
    features: [
      "Account creation and login with username/password authentication",
      "Deposit and withdraw funds with balance validation",
      "Transfer funds directly between two accounts",
      "Per-account transaction history log",
      "Menu-driven CLI built with object-oriented design",
    ],
    tech: ["Java", "OOP", "Collections (HashMap, ArrayList)"],
    category: "Backend",
    github: "https://github.com/vikasgayri/java",
    demo: "#",
    image: "",
  },
];

export const filterCategories = [
  "All",
  "Frontend",
  "Full Stack",
  "Backend",
] as const;