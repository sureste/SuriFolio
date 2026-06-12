export type Job = {
  id: string;
  period: string;
  role: string;
  company: string;
  points: string[];
};

export const JOBS = [
  {
    id: "acxiom-solutions-developer",
    period: "2024-2026",
    role: "Solutions developer",
    company: "Acxiom",
    points: [
      "Implemented major enhancements to backend logic in response to evolving frontend demands, including restructuring endpoints to support dynamic dropdowns and multi-select fields.",
      "Refactored legacy service classes to handle new parameter flows and modularized logic into reusable external functions, improving code maintainability.",
      "Created new endpoints and SQL queries to support refund systems, PDF generation, and high-impact production workflows.",
      "Reviewed peer pull requests regularly, contributing to overall code quality, mentoring junior developers, and ensuring adherence to internal standards.",
      "Diagnosed and resolved complex bugs related to failed transactions, database inconsistencies, and edge-case data flows.",
    ],
  },
  {
    id: "onecarnow-backend-developer",
    period: "2022-2024",
    role: "Backend Developer (Full Stack)",
    company: "OneCarNow!",
    points: [
      "Joined as the company's first developer and defined the backend tech stack with Node.js, Firebase, MongoDB, and Vercel.",
      "Designed and deployed internal tools for authentication, vehicle tracking, and document automation.",
      "Built backend services integrating third-party APIs and chatbot systems to streamline customer support.",
      "Reduced average response time by 60% through system automation and bot integration.",
      "Migrated core business operations from manual processes to fully automated backend systems.",
    ],
  },
] as const satisfies readonly Job[];
