import codepath from "../assets/codepath-logo.png";
import abs from "../assets/ABS.jpg";
import shibley from "../assets/shibley.png";
import theDifference from "../assets/The-Difference-Icon.png";
import certificateCodePath from "../assets/certificate.png";

export const experienceData = [
  {
    title: "Art Beyond Sight",
    role: "Software Engineer Intern",
    icon: abs,
    date: "Summer 2025",
    description: [
      "Developed a fully responsive internal dashboard using React and TypeScript, enabling 30+ employees to efficiently log timesheets, track tasks, and view team updates, which reduced task reporting delays by 40%.",
      "Integrated RESTful API endpoints to enable real-time syncing between the frontend and backend systems, enhancing cross-departmental visibility and reducing data discrepancies by 35%.",
      "Collaborated with product and design teams to implement a user-friendly interface using component-based architecture, cutting onboarding time for new employees by 50%.",
    ],
  },
  {
    title: "TheDifference",
    role: "Software Engineer Volunteer",
    icon: theDifference,
    date: "Summer 2025",
    description: [
      "Resolved critical backend failures by identifying and fixing faulty queries across key Express.js API routes, increasing API response accuracy by 45% and restoring stable data flow to the frontend.",
      "Revamped route logic and optimized asynchronous operations across the Node.js + React stack, reducing frontend data-fetching latency by 30% and enhancing user experience.",
      "Collaborated in a cross-functional team of 5 engineers, conducting code reviews and pair debugging, which led to the early detection of 50+ bugs and ensured full-stack consistency during product rollout.",
    ],
  },
  {
    title: "CodePath Remote",
    role: "Cybersecurity Fellow",
    icon: codepath,
    image: certificateCodePath,
    date: "Fall 2024",
    description: [
      "Completed a rigorous intermediate-level cybersecurity program focused on real-world threat analysis and response using the MITRE ATT&CK framework and Splunk.",
      "Applied concepts in phishing defense, incident response, and log analysis, culminating in practical simulations and case studies.",
      "Collaborated with a cohort of 100+ students in weekly labs and threat simulations, reinforcing hands-on technical skills while learning to communicate findings in a team setting.",
    ],
  },
  {
    title: "Shibley Day Camp — Roslyn, NY",
    role: "Camp Counselor",
    icon: shibley,
    date: "Summer 2023",
    description: [
      "Supervised and actively engaged with a group of 30 campers aged 9–11 in sports, arts, and team-building activities.",
      "Promoted the camp's GREEN values (Generosity, Respect, Empathy, Endurance, Nurture) to encourage positive behavior.",
      "Worked with a team of 4 counselors to create weekly schedules and ensure a fun, inclusive camp experience.",
    ],
  },
];
