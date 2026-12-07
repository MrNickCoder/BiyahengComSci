import type { PostMilestone } from "@/types/blog";

export interface Milestone {
  id: string;
  point: number;
  label: string;
  shortLabel: string;
  title: string;
  description: string;
  key: PostMilestone | "intro";
}

export const MILESTONES: Milestone[] = [
  {
    id: "intro",
    point: 1,
    label: "Introduction",
    shortLabel: "Intro",
    title: "Welcome aboard",
    description: "A quick introduction before the journey begins.",
    key: "intro",
  },
  {
    id: "1st-year",
    point: 2,
    label: "1st Year",
    shortLabel: "1st Yr",
    title: "Foundations & first lines of code",
    description: "From Hello World to learning how to think like a programmer.",
    key: "1st-year",
  },
  {
    id: "2nd-year",
    point: 3,
    label: "2nd Year",
    shortLabel: "2nd Yr",
    title: "Data structures & core computer science",
    description: "Building stronger fundamentals, one algorithm at a time.",
    key: "2nd-year",
  },
  {
    id: "3rd-year",
    point: 4,
    label: "3rd Year",
    shortLabel: "3rd Yr",
    title: "Software engineering, web & capstone prep",
    description: "Collaborating, shipping projects, and preparing for capstone.",
    key: "3rd-year",
  },
  {
    id: "ojt",
    point: 5,
    label: "OJT Experience",
    shortLabel: "OJT",
    title: "Industry immersion & real-world engineering",
    description: "Lessons from joining a team and working on production software.",
    key: "ojt",
  },
  {
    id: "4th-year",
    point: 6,
    label: "4th Year",
    shortLabel: "4th Yr",
    title: "Capstone deployment & specialization",
    description: "Bringing the big ideas to life and preparing for industry.",
    key: "4th-year",
  },
  {
    id: "reflection",
    point: 7,
    label: "Final Reflection",
    shortLabel: "Reflection",
    title: "Looking back on the ride",
    description: "The lessons, people, and small wins that made the journey.",
    key: "reflection",
  },
];
