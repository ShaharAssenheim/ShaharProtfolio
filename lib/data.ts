export const personal = {
  name: "Shahar Assenheim",
  role: "Software Engineer",
  email: "assenheim.shahar@gmail.com",
  phone: "053-3402610",
  github: "https://github.com/ShaharAssenheim",
  linkedin: "https://www.linkedin.com/in/shahar-assenheim/",
  bio: "Software Engineer with 4 years of experience in designing, developing, and delivering high-quality software solutions. Proficient in multiple programming languages and technologies. Passionate about problem-solving and staying updated with industry trends.",
};

export const education = {
  school: "ORT Braude College",
  degree: "B.Sc. Software Engineering",
  location: "Karmiel, Israel",
};

export const skills = [
  {
    category: "Frontend",
    items: ["React.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "WPF", "Material Design"],
  },
  {
    category: "Backend",
    items: ["C#", ".NET", "Node.js", "Express.js", "REST APIs", "MVVM", "OOP"],
  },
  {
    category: "Database",
    items: ["MSSQL", "SQL Server", "MySQL", "MongoDB", "NoSQL"],
  },
  {
    category: "Tools",
    items: ["Git", "Azure DevOps", "Tableau", "Cloudinary", "JWT"],
  },
];

export interface Experience {
  company: string;
  role: string;
  subtitle?: string;
  logo?: string;
  logoAlt?: string;
  period: string;
  type: "work" | "education" | "military";
  location?: string;
  bullets: string[];
  tech?: string[];
}

export const experiences: Experience[] = [
  {
    company: "Rigaku Semiconductor",
    role: "Software Engineer",
    subtitle: "Semiconductor Inspection & Metrology Systems",
    logo: "/rigaku.png",
    logoAlt: "Rigaku logo",
    period: "2024 – Present",
    type: "work",
    location: "Israel",
    bullets: [
      "Develop and maintain advanced software for semiconductor inspection and metrology systems, working on complex multidisciplinary systems integrating software, machine vision, motion control, and hardware.",
      "Design and develop desktop applications using C#, .NET, WPF, MVVM, and Syncfusion, with a focus on scalable architecture, usability, performance, and maintainability.",
      "Develop and optimize machine vision and image-processing algorithms using HALCON and OpenCV, including template matching, feature recognition, image preprocessing, object detection, and scoring algorithms.",
      "Design and implement automated wafer inspection and mapping workflows, including recognition algorithms, configurable inspection parameters, recipe management, and detection validation.",
      "Integrate software with ACS motion controllers, implementing motion sequences, controller communication, data tables, synchronization, and real-time machine operations.",
      "Develop software interfaces with machine hardware, sensors, PLC/I/O systems, and safety mechanisms, handling machine states, alarms, recovery flows, and equipment-level automation.",
      "Investigate and resolve complex issues involving multithreading, performance, hardware communication, image-processing pipelines, and machine behavior.",
      "Improve existing algorithms and system performance through experimentation, validation on production machines, and analysis of inspection results.",
      "Participate throughout the full software development lifecycle, from requirements and technical design through implementation, debugging, integration, testing, release, and production support.",
      "Collaborate closely with software, algorithms, hardware, application, and system engineers in a multidisciplinary R&D environment.",
    ],
    tech: ["C#", ".NET", "WPF", "MVVM", "Syncfusion", "HALCON", "OpenCV", "ACS Motion Control", "PLC/I/O"],
  },
  {
    company: "Rafael Advanced Defense Systems",
    role: "Software Engineer",
    logo: "/rafael.jpeg",
    logoAlt: "Rafael Advanced Defense Systems logo",
    period: "2022 – 2024",
    type: "work",
    location: "Israel",
    bullets: [
      "Developed several projects in the fields of calibration and electronics as part of the core development team.",
      "Built applications in C# and WPF using MVVM architecture while maintaining OOP principles and SQL Server databases.",
      "Used Azure DevOps and Git to streamline collaborative development, enhancing version control, CI/CD and automated deployment practices.",
    ],
    tech: ["C#", "WPF", "MVVM", "SQL Server", "Azure DevOps", "Git"],
  },
  {
    company: "Flex",
    role: "Software Engineer",
    logo: "/flex.png",
    logoAlt: "Flex logo",
    period: "2019 – 2022",
    type: "work",
    location: "Israel",
    bullets: [
      "Developed 20+ software tools in daily use by many employees — preventing mistakes, monitoring manufacturing failures, and saving the company money.",
      "Built desktop applications and Windows services using C#, .NET, WPF, Material Design, and OOP.",
      "Developed full-stack web applications using the MERN stack: React, Node.js, Express, and MongoDB.",
      "Worked with both SQL (MSSQL, MySQL) and NoSQL (MongoDB) databases.",
      "Implemented dashboarding, data visualisation, and analytics using Tableau desktop and server.",
    ],
    tech: ["C#", ".NET", "WPF", "React", "Node.js", "Express", "MongoDB", "MSSQL", "Tableau"],
  },
];

export const educationHistory: Experience[] = [
  {
    company: "Braude College of Engineering",
    role: "B.Sc. in Software Engineering",
    period: "2015 – 2019",
    type: "education",
    location: "Karmiel, Israel",
    bullets: [
      "Studied software engineering fundamentals, data structures, algorithms, databases, and software architecture.",
    ],
  },
];

export interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo?: string;
  gradient: string;
}

export const projects: Project[] = [
  {
    title: "SMT Dashboard",
    description:
      "A full-stack analytics dashboard with a React.js frontend, Node.js/Express backend, and MSSQL database. Provides real-time data visualisation and management capabilities.",
    tech: ["React.js", "Node.js", "Express.js", "MSSQL"],
    github: "https://github.com/ShaharAssenheim",
    demo: "https://smt-main-dashboard.herokuapp.com/Home",
    gradient: "from-indigo-500 to-violet-500",
  },
  {
    title: "WorldCup App",
    description:
      "A full-stack web app where you and your friends predict FIFA World Cup 2022 match results and compete on a live leaderboard. Features JWT auth and Cloudinary media storage.",
    tech: ["React.js", "Node.js", "Express", "MongoDB", "JWT", "Cloudinary"],
    github: "https://github.com/ShaharAssenheim/WorldCup-App",
    demo: "https://myworldcup-2022.herokuapp.com/Home",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    title: "My Escape",
    description:
      "A Node.js web application that aggregates and recommends escape rooms from around the world. Discover new adventures no matter where you are.",
    tech: ["Node.js", "JavaScript", "HTML", "CSS"],
    github: "https://github.com/ShaharAssenheim/MyEscape",
    demo: "https://my-escape.herokuapp.com/",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    title: "Champions App",
    description:
      "An ASP.NET MVC application for predicting UEFA Champions League match outcomes with friends. Features user accounts and a competitive scoring system.",
    tech: ["ASP.NET MVC", "C#", "SQL Server"],
    github: "https://github.com/ShaharAssenheim/Champions-App",
    demo: "http://shachar366-002-site3.htempurl.com/",
    gradient: "from-orange-500 to-amber-500",
  },
  {
    title: "Place Of Beauty",
    description:
      "An ASP.NET MVC platform built for cosmetologists and beauty salon owners to showcase their services and manage bookings online.",
    tech: ["ASP.NET MVC", "C#", "SQL Server", "Bootstrap"],
    github: "https://github.com/ShaharAssenheim/PlaceOfBeauty",
    demo: "http://shachar366-002-site1.htempurl.com/",
    gradient: "from-pink-500 to-rose-500",
  },
];

export const stats = [
  { label: "Years Experience", value: 4 },
  { label: "Projects Built", value: 20 },
  { label: "Tech Stacks", value: 5 },
];
