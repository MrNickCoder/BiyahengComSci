import type { PostMilestone } from "@/types/blog";

export interface Milestone {
  id: string;
  point: number;
  label: string;
  shortLabel: string;
  title: string;
  description: string;
  key: PostMilestone | "intro";
  accent: string;
}

export const MILESTONES: Milestone[] = [
  {
    id: "point-1",
    point: 1,
    label: "Introduction",
    shortLabel: "Intro",
    title: "Welcome aboard",
    description: "A quick introduction before the journey begins.",
    key: "intro",
    accent: "amber",
  },
  {
    id: "point-2",
    point: 2,
    label: "1st Year",
    shortLabel: "1st Yr",
    title: "Foundations & first lines of code",
    description: "From Hello World to learning how to think like a programmer.",
    key: "1st-year",
    accent: "blue",
  },
  {
    id: "point-3",
    point: 3,
    label: "2nd Year",
    shortLabel: "2nd Yr",
    title: "Data structures & core computer science",
    description: "Building stronger fundamentals, one algorithm at a time.",
    key: "2nd-year",
    accent: "teal",
  },
  {
    id: "point-4",
    point: 4,
    label: "3rd Year",
    shortLabel: "3rd Yr",
    title: "Software engineering, web & capstone prep",
    description: "Collaborating, shipping projects, and preparing for capstone.",
    key: "3rd-year",
    accent: "indigo",
  },
  {
    id: "point-5",
    point: 5,
    label: "4th Year",
    shortLabel: "4th Yr",
    title: "Capstone deployment & specialization",
    description: "Bringing the big ideas to life and preparing for industry.",
    key: "4th-year",
    accent: "amber",
  },
  {
    id: "point-6",
    point: 6,
    label: "OJT Experience",
    shortLabel: "OJT",
    title: "Industry immersion & real-world engineering",
    description: "Lessons from joining a team and working on production software.",
    key: "ojt",
    accent: "emerald",
  },
  {
    id: "point-7",
    point: 7,
    label: "Final Reflection",
    shortLabel: "Reflection",
    title: "Looking back on the ride",
    description: "The lessons, people, and small wins that made the journey.",
    key: "reflection",
    accent: "rose",
  },
];
