export type EducationEntry = {
  id: string;
  period: string;
  school: string;
  program: string;
  points: string[];
};

export const EDUCATION = [
  {
    id: "esdie-game-development-bachelor",
    period: "2024-2026",
    school: "ESDIE",
    program: "Bachelor in Game Development",
    points: [
      "Building a foundation in gameplay programming, interactive systems, and production-ready game architecture.",
      "Practicing game loops, player feedback, level flow, and the small design decisions that make mechanics feel responsive.",
      "Combining software engineering habits with creative prototyping so projects can move from rough idea to playable build.",
    ],
  },
] as const satisfies readonly EducationEntry[];
