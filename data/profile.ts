export const profile = {
  name: "Muhammad Zia Khalil",
  brand: "MZK",
  location: "Lahore, Pakistan",
  title: "Artificial Intelligence Student | Aspiring AI Engineer | Software Developer",
  headline: "Building Intelligent Solutions Through Code.",
  intro:
    "I'm Muhammad Zia Khalil, an Artificial Intelligence student and aspiring AI Engineer interested in intelligent applications, software development, and automation.",
  summary:
    "I am a Bachelor of Science in Artificial Intelligence student at the University of Central Punjab, Lahore. I am building my foundation in artificial intelligence, programming, algorithms, software development, and data-driven systems.",
  bio: [
    "Hi, I'm Muhammad Zia Khalil, an Artificial Intelligence student and aspiring AI Engineer passionate about building intelligent applications, software solutions, and automation systems.",
    "I enjoy turning ideas into practical projects, exploring new technologies, and solving problems through code. I apply what I learn in class to things I can actually run, and I'm continuously learning and building toward a career in AI Engineering.",
    "Alongside AI, I'm interested in the rest of the stack: frontend interfaces, backend logic, databases, and how a complete application fits together from idea to working workflow.",
  ],
  facts: [
    { label: "Based in", value: "Lahore, Pakistan" },
    { label: "Studying", value: "BS Artificial Intelligence, UCP" },
    { label: "Progress", value: "4th semester completed" },
    { label: "Graduating", value: "2028 (expected)" },
  ],
  email: "mziakhalil123@gmail.com",
  github: "https://github.com/m-zia-khalil",
  linkedin: "https://www.linkedin.com/in/muhammad-zia-khalil-25ba85372/",
  education: [
    {
      institution: "University of Central Punjab (UCP)",
      credential: "Bachelor of Science in Artificial Intelligence",
      place: "Lahore, Pakistan",
      status: "In progress",
      details: ["4th semester completed", "Expected graduation: 2028"],
    },
    {
      institution: "Punjab College",
      credential: "Intermediate in Computer Science (ICS)",
      place: "Lahore",
      status: "Completed",
      details: [],
    },
  ],
  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "AI Agents",
    "Retrieval-Augmented Generation",
    "Software Engineering",
    "Backend Development",
    "Database Systems",
    "Big Data",
    "Workflow Automation",
  ],
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;
