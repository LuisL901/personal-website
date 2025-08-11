import weatherApp from "../assets/weatherapp.png";
import tetrisApp from "../assets/tetris.png";

export interface Project {
  title: string;
  image: any;
  description: string;
  github: string;
  website: string;
  techStack: string[];
}

export const projectsData: Project[] = [
  {
    title: "Simply Weather",
    image: weatherApp, // Adjust path based on your setup
    description:
      "Simply Weather is a fully responsive weather application built with React, TypeScript, and Chakra UI, designed for clarity and performance. It fetches real-time data from a RESTful weather API to display 7-day forecasts, including temperature, humidity, wind speed, and sunrise/sunset times. The app features a dual-location system — auto-detecting user location via an IP geolocation API and supporting manual city searches through a secondary API. Built with 10+ reusable components, the UI leverages React hooks for asynchronous data fetching and state management, delivering fast updates and a seamless user experience across devices.",
    github: "https://github.com/LuisL901/weather-app",
    website: "https://weather-app-luis-lema.netlify.app/",
    techStack: [
      "React",
      "TypeScript",
      "Chakra UI",
      "RESTful API",
      "Geolocation API",
    ],
  },
  {
    title: "Tetris",
    image: tetrisApp,
    description:
      "A fully functional browser-based Tetris game built with HTML, CSS, and JavaScript. The game features real-time Tetrimino movement, collision detection, line clearing, and dynamic score tracking. It includes a responsive start/pause system, game restart functionality, and intuitive keyboard controls for smooth gameplay. Designed as a solo project to strengthen core JavaScript and DOM manipulation skills while recreating a classic game.",
    github: "https://github.com/LuisL901/Tetris",
    website: "https://tetris-luis-lema.netlify.app/",
    techStack: ["HTML", "CSS", "JavaScript"],
  },
];
