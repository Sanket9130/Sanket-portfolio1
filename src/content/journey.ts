export interface JourneyMilestone {
  id: string;
  year: string | null;
  kind: "EDUCATION" | "PROJECT";
  title: string;
  institution: string;
  detail: string;
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: "bca",
    year: null,
    kind: "EDUCATION",
    title: "Bachelor of Computer Applications (BCA)",
    institution: "Undergraduate Degree",
    detail:
      "Foundational computer applications coursework covering programming fundamentals, databases, and software development.",
  },
  {
    id: "mca",
    year: null,
    kind: "EDUCATION",
    title: "Master of Computer Applications (MCA)",
    institution: "MIT ADT University",
    detail:
      "Postgraduate focus on Web Development, Android Development, Cloud Computing, DevOps, and building practical software solutions.",
  },
];
