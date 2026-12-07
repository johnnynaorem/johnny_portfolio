// ============================================================
//  ALL YOUR PORTFOLIO CONTENT LIVES HERE.
//  Edit this file only — every section reads from it.
//  Source: resume (Johnny Naorem — Software Engineer, Full Stack).
// ============================================================

// Start of full-time work at Celsior Technologies. "Years in IT" is
// calculated from this date, so it stays correct without manual edits.
const CAREER_START = new Date(2024, 8, 1); // Sep 2024 (month is 0-based)
const yearsSince = (date) =>
  Math.max(0, Math.floor((Date.now() - date.getTime()) / (365.25 * 24 * 60 * 60 * 1000)));

export const personal = {
  name: "Johnny Naorem",
  initials: "JN",
  title: "Software Engineer | Full Stack",
  roles: ["Full Stack Software Engineer", "React.js Developer", "Nest.js Developer", "TypeScript Engineer"],
  tagline:
    "I build reliable, scalable web applications end to end — React.js interfaces, Nest.js & Node.js backends, all in TypeScript.",
  location: "Chhatarpur, Delhi, India",
  email: "johnnynaorem7@gmail.com",
  phone: "+91 8787470933",
  resumeUrl: "/Johnny_Naorem_Resume.pdf",
  // Profile photo shown in the hero (a square crop of public/images/dp.jpg).
  // If the file is missing, your initials are shown instead.
  photo: "/images/dp-avatar.jpg",
  socials: {
    github: "https://github.com/johnnynaorem",
    linkedin: "https://www.linkedin.com/in/johnny-naorem-2a353a2aa/",
    twitter: "", // optional — leave empty to hide
  },
};

export const about = {
  paragraphs: [
    "I'm a Junior Software Engineer (Full Stack) at Celsior Technologies, where I've worked since September 2024. I've worked across every phase of the SDLC, and I like owning features end to end — database and API design, backend services, responsive UIs, testing and deployment — in agile teams.",
    "I'm a full stack developer on Hoonr.ai, Celsior's in-house AI-powered product platform, which is now live in production. Inside it, I single-handedly designed, built and shipped PayPrism, a consultant onboarding application, from scratch to production.",
    "Before that, I migrated UI from .NET to React.js for Comporium, a US telecom client, and the application went live. My stack is React.js, Nest.js, Node.js and TypeScript, and I've also worked with Vue.js, Angular, .NET Core (C#) and GoLang.",
    "My goal is to keep growing as a full stack engineer in a product-focused team, building reliable, scalable applications.",
  ],
  stats: [
    { value: yearsSince(CAREER_START), suffix: "+", label: "Years in IT" },
    { value: 3, suffix: "", label: "Production Projects" },
    { value: 1, suffix: "", label: "App Built Solo" },
    { value: 100, suffix: "%", label: "Commitment" },
  ],
};

// level: 0–100 (drives the animated ring)
export const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React.js", level: 90 },
      { name: "Vue.js", level: 70 },
      { name: "Angular", level: 60 },
      { name: "HTML5", level: 92 },
      { name: "CSS3", level: 85 },
      { name: "Tailwind CSS", level: 80 },
      { name: "Bootstrap", level: 82 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Nest.js", level: 82 },
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 78 },
      { name: ".NET Core Web API", level: 62 },
      { name: "REST APIs", level: 85 },
    ],
  },
  {
    category: "Languages",
    items: [
      { name: "JavaScript (ES6+)", level: 88 },
      { name: "TypeScript", level: 82 },
      { name: "C#", level: 60 },
      { name: "GoLang", level: 60 },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "PostgreSQL", level: 75 },
      { name: "MySQL", level: 72 },
      { name: "SQL Server", level: 65 },
      { name: "MongoDB", level: 75 },
    ],
  },
  {
    category: "Cloud & Tools",
    items: [
      { name: "Docker", level: 65 },
      { name: "Kubernetes", level: 55 },
      { name: "GCP", level: 58 },
      { name: "Git & GitHub", level: 85 },
      { name: "VS Code", level: 90 },
      { name: "GitHub Copilot", level: 85 },
      { name: "Agile / Scrum", level: 80 },
      { name: "Unit & Integration Testing", level: 72 },
    ],
  },
];

export const experience = [
  {
    role: "Full Stack Developer — Hoonr.ai",
    company: "Celsior Technologies · Junior Software Engineer",
    period: "~1 year · Ongoing",
    about: "An in-house, AI-powered product platform built by Celsior Technologies, now live in production.",
    points: [
      "Develop features across the full stack, building React.js user interfaces and Nest.js backend services and REST APIs.",
      "Turn product requirements into complete features, from data model and API design through to the UI.",
      "Helped take the platform to production; continue to ship enhancements, bug fixes and performance improvements.",
      "Work in agile sprints with product, design and QA teams, and take part in code reviews.",
    ],
    tech: ["React.js", "Nest.js", "Node.js", "TypeScript"],
  },
  {
    role: "Sole Developer — PayPrism (within Hoonr.ai)",
    company: "Celsior Technologies · Built from scratch to production",
    period: "Hoonr.ai · Production",
    about: "A consultant onboarding application within the Hoonr.ai platform.",
    points: [
      "Designed, built and launched PayPrism single-handedly, owning frontend, backend and database.",
      "Designed the application architecture, data model and REST APIs using Nest.js.",
      "Built the React.js interface for the complete consultant onboarding flow, from sign-up to completion.",
      "Took the application from first build to production deployment.",
    ],
    tech: ["React.js", "Nest.js", "Node.js", "TypeScript"],
  },
  {
    role: "React Developer — Comporium (US Telecom Client)",
    company: "Celsior Technologies · Team of 7",
    period: "6 months",
    about:
      "A telecommunications company providing internet, TV, phone, security and smart-home services across parts of South and North Carolina.",
    points: [
      "Migrated existing UI components from .NET to React.js, ensuring seamless integration and improved performance; the application went live.",
      "Developed responsive, user-friendly interfaces using HTML, CSS, JavaScript, Bootstrap and React.js.",
      "Implemented new features and enhanced existing functionality based on client requirements and feedback.",
      "Took part in daily stand-ups, sprint planning and code reviews.",
    ],
    tech: ["React.js", "JavaScript", "Bootstrap"],
  },
  {
    role: "Software Engineer Trainee — GenSpark Training Program",
    company: "Celsior Technologies",
    period: "Sep 2024 – Dec 2024",
    points: [
      "Completed a 4-month training program with hands-on experience in C#, Vue.js and GoLang, strengthening full stack skills.",
      "Built a MovieRental web app (Vue.js + .NET Core Web API) and a Flight Booking web app (Vue.js + GoLang).",
      "Improved skills in software design, debugging and testing; reviewed and optimized code with peers.",
    ],
    tech: ["Vue.js", ".NET Core", "C#", "GoLang"],
  },
  {
    role: "MERN Full-Stack Developer Intern",
    company: "Edureka",
    period: "Oct 2023 – Feb 2024",
    points: [
      "Developed full-stack web applications using the MERN stack (MongoDB, Express.js, React, Node.js).",
      "Built REST APIs, handled state management in React, and focused on application security and performance.",
      "Collaborated with team members to design, develop, debug, test and deploy responsive applications.",
    ],
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
  },
  {
    role: "Intern",
    company: "NIC Manipur",
    period: "Internship",
    points: ["Built an AI-powered OCR system to extract text from scanned documents."],
    tech: ["OCR", "AI"],
  },
];

// category is used by the filter tabs
export const projects = [
  {
    title: "PayPrism",
    category: "Full Stack",
    description:
      "Consultant onboarding application within the Hoonr.ai platform. Designed, built and launched single-handedly — architecture, data model, Nest.js REST APIs and the complete React.js onboarding flow — from first build to production.",
    tech: ["React.js", "Nest.js", "Node.js", "TypeScript"],
    github: "",
    // Internal app — no public URL of its own, so link to the platform it lives in.
    live: "https://hoonr.ai",
    liveLabel: "Internal app · Hoonr.ai",
    featured: true,
  },
  {
    title: "Hoonr.ai",
    category: "Full Stack",
    description:
      "In-house, AI-powered product platform at Celsior Technologies, now live in production. I build features across the React.js frontend and Nest.js backend, from data model and API design to the UI.",
    tech: ["React.js", "Nest.js", "Node.js", "TypeScript"],
    github: "",
    live: "https://hoonr.ai",
    liveLabel: "hoonr.ai",
    featured: true,
  },
  {
    title: "Comporium Migration",
    category: "Frontend",
    description:
      "Migrated UI components from .NET to React.js for a US telecom client, as part of a team of 7. Built responsive interfaces and new features; the application went live.",
    tech: ["React.js", "JavaScript", "Bootstrap"],
    github: "",
    live: "",
  },
  {
    title: "Flight Booking Web App",
    category: "Full Stack",
    description:
      "Vue.js UI with GoLang backend services for booking and payment processing, backed by unit and integration tests. Built during the GenSpark training program.",
    tech: ["Vue.js", "GoLang"],
    github: "https://github.com/johnnynaorem/FlightBookingApp",
    live: "",
  },
  {
    title: "MovieRental Web App",
    category: "Full Stack",
    description:
      "Vue.js frontend with a .NET Core Web API (C#) backend, featuring user authentication, movie browsing and rental management. Built during the GenSpark training program.",
    tech: ["Vue.js", ".NET Core", "C#"],
    github: "",
    live: "",
  },
  {
    title: "E-commerce Pharmacy Website",
    category: "Full Stack",
    description:
      "B.Tech final year project: a full-stack e-commerce platform for an online pharmacy with product search, user authentication, payment gateway and order management.",
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
    github: "https://github.com/johnnynaorem/E-commerce-Pharmacy_App",
    // live: "https://adomgi-hidak.vercel.app",
  },
  {
    title: "Restaurant App",
    category: "Full Stack",
    description:
      "Edureka internship project (Dec 2023 – Mar 2024): a full-stack restaurant app with menu browsing, online ordering and table reservations, focused on a responsive, user-friendly interface.",
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
    github: "",
    live: "",
  },
  {
    title: "AI-Powered OCR System",
    category: "AI / ML",
    description: "Built at NIC Manipur: an AI-powered OCR system that extracts text from scanned documents.",
    tech: ["OCR", "AI"],
    github: "",
    live: "",
  },
  {
    title: "Animated Portfolio",
    category: "Frontend",
    description: "This website — React, Vite and Framer Motion with scroll animations and a data-driven design.",
    tech: ["React", "Framer Motion", "Vite"],
    github: "",
    live: "",
  },
];

export const education = [
  {
    degree: "B.Tech, Computer Science and Engineering",
    school: "Manipur Technical University, Takyel, Imphal",
    period: "Jul 2019 – Jun 2024",
  },
  {
    degree: "Class XII (Science)",
    school: "Meci Explorer Academy, Changangei Uchekon",
    period: "2019",
    score: "1st Division",
    details: "Board: COHSEM",
  },
  {
    degree: "Class X (Matriculation)",
    school: "The Comprehensive School, Oinam",
    period: "2017",
    score: "1st Division",
    details: "Board: BOSEM",
  },
];

// Photos for the Gallery section. Put the files in public/images/ and list them here.
// The section (and its menu link) only appears when this list has photos.
// A photo that fails to load is hidden automatically.
// Example:
//   { src: "/images/office.jpg", caption: "Team day at Celsior" },
//   { src: "/images/football.jpg", caption: "Sunday football" },
export const gallery = [];

export const certifications = [
  { name: "Go: The Completed Developer's Guide", issuer: "Udemy", year: "2025" },
  { name: "Microservices Tech Ready Program with Go and GCP - Advance", issuer: "Celsior", year: "2025" },
];
