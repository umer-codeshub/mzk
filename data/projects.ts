
/**
 * Central project data. Update this file and the site follows.
 *
 * Rules used here:
 *  - Only facts supplied by the author are written down.
 *  - Optional fields are simply hidden in the UI until filled in.
 *  - `status` uses neutral labels. Only use "Completed" once verified.
 */

export type ProjectCategory =
  | "ai-automation"
  | "software"
  | "academic"
  | "security"
  | "concepts";

export type ProjectStatus =
  | "Academic Project"
  | "Software Project"
  | "Concept"
  | "In Development"
  | "Completed";

export interface Project {
  slug: string;
  title: string;
  summary: string;
  categories: ProjectCategory[];
  status: ProjectStatus;
  featured?: boolean;
  context?: string;
  modules?: string[];
  problem?: string;
  solution?: string;
  contribution?: string;
  technologies?: string[];
  features?: string[];
  challenges?: string;
  lessons?: string;
  screenshots?: { src: string; alt: string }[];
  github?: string;
  demo?: string;
}

export const categoryFilters: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All projects" },
  { id: "ai-automation", label: "AI and automation" },
  { id: "software", label: "Software development" },
  { id: "academic", label: "Academic projects" },
  { id: "security", label: "Security" },
  { id: "concepts", label: "Concepts and experiments" },
];

export const categoryLabels: Record<ProjectCategory, string> = {
  "ai-automation": "AI and automation",
  software: "Software development",
  academic: "Academic",
  security: "Security",
  concepts: "Concept",
};

export const projects: Project[] = [
  {
    slug: "ai-voice-assistant-jarvis",
    title: "AI Voice Assistant (JARVIS)",
    summary:
      "A personal assistant concept involving voice interaction, memory, research, coding support, and authorized computer control.",
    categories: ["ai-automation", "concepts"],
    status: "Concept",
    featured: true,
    features: [
      "Voice interaction",
      "Memory",
      "Research",
      "Coding support",
      "Authorized computer control",
    ],
    screenshots: [
      {
        src: "/projects/jarvis.jpeg",
        alt: "AI Voice Assistant JARVIS interface",
      },
    ],
  },
  {
    slug: "sentinelx",
    title: "SentinelX: Integrated Security Toolkit",
    summary:
      "An Information Security project concept with Overview, Threat Center, Investigation Workbench, and Phishing Lab modules.",
    categories: ["security", "concepts"],
    status: "Concept",
    featured: true,
    modules: ["Overview", "Threat Center", "Investigation Workbench", "Phishing Lab"],
    screenshots: [
      {
        src: "/projects/sentinelx.jpeg",
        alt: "SentinelX security toolkit interface",
      },
    ],
  },
  {
    slug: "library-management-system",
    title: "Library Management System",
    summary:
      "A software application developed as part of an ITC project to manage library-related records and operations.",
    categories: ["software", "academic"],
    status: "Academic Project",
    featured: true,
    context: "Developed as part of an ITC project.",
    screenshots: [
      {
        src: "/projects/library-management-system.jpeg",
        alt: "Library Management System interface",
      },
    ],
  },
  {
    slug: "global-event-intelligence-system",
    title: "Global Event Intelligence System",
    summary:
      "A Big Data Analysis project idea for real-time global event intelligence.",
    categories: ["concepts"],
    status: "Concept",
  },
  {
    slug: "ai-workflow-automation",
    title: "AI Workflow Automation",
    summary:
      "Workflow automation concepts using n8n, APIs, Google Sheets, Google Drive, and AI models.",
    categories: ["ai-automation", "concepts"],
    status: "Concept",
    technologies: ["n8n", "APIs", "Google Sheets", "Google Drive", "AI models"],
  },
  {
    slug: "instagram-content-automation-agent",
    title: "Instagram Content Automation Agent",
    summary:
      "An automation concept for organizing content folders and handling publishing workflows.",
    categories: ["ai-automation", "concepts"],
    status: "Concept",
  },
  {
    slug: "youtube-automation",
    title: "YouTube Automation",
    summary: "An automation concept for content-related workflows.",
    categories: ["ai-automation", "concepts"],
    status: "Concept",
  },
  {
    slug: "pharmacy-management-system",
    title: "Pharmacy Management System",
    summary:
      "A Programming Fundamentals project focused on managing pharmacy records and operations.",
    categories: ["software", "academic"],
    status: "Academic Project",
    context: "Built for the Programming Fundamentals course.",
  },
  {
    slug: "arduino-automatic-door",
    title: "Arduino Automatic Door Opening System",
    summary:
      "An academic electronics and automation project involving an automatic door-opening concept using Arduino.",
    categories: ["academic"],
    status: "Academic Project",
    technologies: ["Arduino"],
  },
  {
    slug: "smart-indoor-navigation",
    title: "Smart Indoor Navigation System",
    summary: "An indoor navigation concept involving maps, paths, and navigation.",
    categories: ["concepts"],
    status: "Concept",
  },
  {
    slug: "matrimonial-matchmaking-system",
    title: "Matrimonial Matchmaking System",
    summary:
      "A matchmaking application concept involving user information and matching.",
    categories: ["software", "concepts"],
    status: "Concept",
  },
  {
    slug: "student-information-system",
    title: "Student Information System",
    summary: "A student record management application.",
    categories: ["software"],
    status: "Software Project",
  },
  {
    slug: "clinic-management-system",
    title: "Clinic Management System",
    summary: "A software project related to clinic records and management.",
    categories: ["software"],
    status: "Software Project",
  },
];
