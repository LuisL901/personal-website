import type { IconType } from "react-icons";
import {
  FaReact,
  FaPython,
  FaGit,
  FaHtml5,
  FaCss3Alt,
  FaJava,
  FaJsSquare,
} from "react-icons/fa";
import {
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiNextdotjs,
  SiChakraui,
  SiSplunk,
  SiDrupal,
} from "react-icons/si";

// 1. Define a type for all your skill names
export type SkillName =
  | "Java"
  | "C++"
  | "Javascript"
  | "Typescript"
  | "Python"
  | "HTML"
  | "CSS"
  | "React"
  | "Node.js"
  | "Express.js"
  | "Next.js"
  | "Chakra UI"
  | "Git"
  | "RESTful APIs"
  | "CORS"
  | "Splunk"
  | "Drupal";

// 2. Define a type for your skill categories
type SkillCategory = {
  title: string;
  items: SkillName[];
};

// 3. Properly type the skillIcons map to ensure type safety
export const skillIcons: Record<SkillName, IconType> = {
  Java: FaJava,
  "C++": FaReact, // Example icon
  Javascript: FaJsSquare,
  Typescript: SiTypescript,
  Python: FaPython,
  HTML: FaHtml5,
  CSS: FaCss3Alt,
  React: FaReact,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  "Next.js": SiNextdotjs,
  "Chakra UI": SiChakraui,
  Git: FaGit,
  "RESTful APIs": FaReact, // Example icon
  CORS: FaReact, // Example icon
  Splunk: SiSplunk,
  Drupal: SiDrupal,
};

// 4. Properly type your skillsData constant
export const skillsData: SkillCategory[] = [
  {
    title: "Programming Languages",
    items: ["Java", "C++", "Javascript", "Typescript", "Python", "HTML", "CSS"],
  },
  {
    title: "Frameworks & Libraries",
    items: ["React", "Node.js", "Express.js", "Next.js", "Chakra UI"],
  },
  {
    title: "Tools & APIs",
    items: ["Git", "RESTful APIs", "CORS", "Splunk", "Drupal"],
  },
];
