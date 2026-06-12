export type FeaturedSkillGroup = {
  id: string;
  title: string;
  skills: {
    name: string;
    percentage: number;
  }[];
};

export type TechStackCategory = {
  id: string;
  title: string;
  items: string[];
};

export const FEATURED_SKILL_GROUPS = [
  {
    id: "front-end",
    title: "Tech Stack : Front End",
    skills: [
      { name: "React", percentage: 100 },
      { name: "JavaScript", percentage: 100 },
      { name: "TypeScript", percentage: 90 },
      { name: "Next.js", percentage: 90 },
    ],
  },
  {
    id: "back-end",
    title: "Tech Stack : Back End",
    skills: [
      { name: "Node.js", percentage: 95 },
      { name: "Python", percentage: 95 },
      { name: "Java", percentage: 75 },
      { name: "C#", percentage: 65 },
    ],
  },
] as const satisfies readonly FeaturedSkillGroup[];

export const TECH_STACK_CATEGORIES = [
  {
    id: "languages",
    title: "Languages",
    items: ["Java", "JavaScript (Node.js)", "TypeScript", "C#", "Python"],
  },
  {
    id: "frameworks",
    title: "Frameworks",
    items: [
      "Spring Boot",
      "Express.js",
      "Next.js",
      "React.js",
      "NestJS",
      "Thymeleaf",
      "Tailwind",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    items: ["Oracle", "PostgreSQL", "MongoDB", "Firebase"],
  },
  {
    id: "devops-tools",
    title: "DevOps & Tools",
    items: [
      "GitHub Actions",
      "Jenkins",
      "AWS Lambda",
      "Tomcat",
      "Postman",
      "Kibana",
      "Vercel",
      "Unity",
    ],
  },
  {
    id: "testing",
    title: "Testing",
    items: ["Jest", "Playwright"],
  },
] as const satisfies readonly TechStackCategory[];
