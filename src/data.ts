// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: "Myo Ko Aung",
  initials: "MK",
  avatar: `${import.meta.env.BASE_URL}avatar.webp`,
  role: "Full Stack Developer",
  location: "Myanmar",
  currentCompany: "A2000 Myanmar Co., Ltd",
  email: "komyo.asia021@gmail.com",
  github: "https://github.com/my0k0",
  linkedin: "https://linkedin.com/in/myo-ko-aung-13702417a",
};

export type Job = {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  summary?: string;
  points?: string[];
  tags?: string[];
};

export const experience: Job[] = [
  {
    company: "A2000 Myanmar Co., Ltd",
    role: "Full Stack Developer",
    period: "Aug 2026 — Present",
    current: true,
    summary:
      "Building business web applications end to end with React and TypeScript on the frontend, .NET Core and Supabase on the backend, deployed to Vercel through GitHub CI/CD.",
    tags: ["React", "TypeScript", ".NET Core", "Supabase", "Vercel", "GitHub CI/CD"],
  },
  {
    company: "BaganLab",
    role: "Frontend Developer",
    period: "Dec 2025 — Jul 2026",
    points: [
      "Built inventory management, Supplier Admin and Supplier User portals with React, Next.js and TypeScript.",
      "Turned Figma designs into responsive UI for inventory tracking, supplier onboarding and order fulfilment.",
      "Designed state management (Zustand / Redux) for real-time stock, catalogue and purchase-order data.",
      "Sped up data-heavy tables with code splitting, memoization, virtualized lists and server-side pagination.",
      "Ran CI/CD releases across all three portals with post-launch support and hotfixes.",
    ],
    tags: ["React", "Next.js", "TypeScript", "Zustand", "Redux"],
  },
  {
    company: "Partner Associates Intl Co., Ltd",
    role: "Junior Full-Stack Developer",
    period: "Aug 2023 — Nov 2025",
    points: [
      "Delivered accounting modules end to end: Petty Cash, Cash Books, double-entry Journal Entries and Chart of Accounts.",
      "Engineered cloud-ready microservices for ledger processing and multi-account posting.",
      "Worked in Agile Scrum with code reviews and continuous integration for core financial services.",
      "Managed production on Microsoft Azure with Windows IIS and Linux Nginx.",
    ],
    tags: ["Angular", "C#", "MS SQL", "Azure", "Microservices"],
  },
  {
    company: "Hydro Plant Agri-Tech Co., Ltd",
    role: "Freelance Full-Stack Developer",
    period: "Contract",
    points: [
      "Built a real-time environmental monitoring system with live temperature and moisture feeds.",
      "Full-stack build with vanilla JS, PHP and MySQL, plus Chart.js dashboards for sensor data.",
    ],
    tags: ["JavaScript", "PHP", "MySQL", "Chart.js"],
  },
  {
    company: "NEX4 ICT Solutions Co., Ltd",
    role: "Network Engineer Intern",
    period: "Jul 2020 — Oct 2020",
    summary: "Configured and troubleshot Cisco enterprise networks across VLANs, VTP, STP, EIGRP and OSPF.",
  },
  {
    company: "Myanmar Speednet Co., Ltd",
    role: "Network Engineer Intern",
    period: "Oct 2018 — Dec 2018",
    summary: "Provisioned Cisco equipment and maintained virtual machines on VMware and AWS EC2.",
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  icon: "box" | "ledger" | "leaf" | "video" | "car";
  href?: string;
};

export const projects: Project[] = [
  {
    title: "Inventory & Supplier Portals",
    description:
      "Three connected portals for inventory, supplier admin and supplier users, with real-time stock data and fast, virtualized tables.",
    tags: ["Web App", "Dashboard"],
    icon: "box",
  },
  {
    title: "Accounting Platform",
    description:
      "Double-entry journals, cash books, petty cash and a dynamic chart of accounts, backed by ledger microservices on Azure.",
    tags: ["Web App", "Finance"],
    icon: "ledger",
  },
  {
    title: "Hydroponic Monitoring",
    description:
      "Live temperature and moisture tracking for an agri-tech farm, turning raw sensor data into interactive Chart.js views.",
    tags: ["IoT", "Dashboard"],
    icon: "leaf",
  },
  {
    title: "Video Conferencing Bot",
    description:
      "A remote-controlled robot with an LCD panel and peer-to-peer video over WebRTC and WebSockets, running on a Raspberry Pi.",
    tags: ["Hardware", "WebRTC"],
    icon: "video",
  },
  {
    title: "Autonomous Obstacle-Avoiding Car",
    description:
      "An Arduino vehicle that navigates on its own using low-latency sensor arrays and custom microcontroller logic.",
    tags: ["Embedded", "C"],
    icon: "car",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "C#", "PHP", "Rust", "HTML5", "CSS3"] },
  { group: "Frontend", items: ["React", "Next.js", "Angular", "Tailwind CSS", "Zustand", "Redux"] },
  { group: "Backend", items: [".NET Core / C#", "Supabase", "NestJS", "Node.js", "Microservices", "WebSockets"] },
  { group: "Databases", items: ["MS SQL Server", "PostgreSQL (Supabase)", "MySQL", "MongoDB"] },
  { group: "Cloud & DevOps", items: ["Vercel", "GitHub Actions CI/CD", "Microsoft Azure", "AWS EC2", "IIS", "Nginx"] },
  { group: "Tools", items: ["Git & GitHub", "VS Code", "Visual Studio", "SSMS", "Figma", "Agile Scrum"] },
];

export const education = {
  school: "University of Technology",
  campus: "Yatanarpon Cyber City",
  certifications: [
    { issuer: "HackerRank", name: "JavaScript (Intermediate)" },
    { issuer: "HackerRank", name: "JavaScript (Basic)" },
    { issuer: "Udemy", name: "Enterprise DevOps Ansible Bootcamp" },
    { issuer: "Udemy", name: "Advanced Node.js Backend" },
  ],
};
