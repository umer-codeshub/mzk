/**
 * Skill levels are intentionally descriptive, not numeric.
 *  - practical: used in real practice or projects
 *  - academic:  studied in university coursework
 *  - exploring: currently learning or experimenting
 *
 * Edit `level` below as your experience grows.
 */
export type SkillLevel = "practical" | "academic" | "exploring";

export interface Skill {
  name: string;
  level: SkillLevel;
  note?: string;
}

export interface SkillGroup {
  title: string;
  blurb: string;
  skills: Skill[];
}

export const levelMeta: Record<SkillLevel, { label: string; description: string }> = {
  practical: { label: "In regular use", description: "Used in practice and projects" },
  academic: { label: "Studied", description: "Learned through coursework" },
  exploring: { label: "Exploring", description: "Currently learning" },
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming languages",
    blurb: "C++ is my strongest foundation; Python carries my AI coursework.",
    skills: [
      { name: "C++", level: "practical", note: "intermediate foundation" },
      { name: "Python", level: "practical", note: "AI coursework and practice" },
      { name: "JavaScript", level: "practical" },
      { name: "C", level: "academic", note: "operating systems practice" },
    ],
  },
  {
    title: "Web development",
    blurb: "Comfortable with the fundamentals, now moving into frameworks.",
    skills: [
      { name: "HTML", level: "practical" },
      { name: "CSS", level: "practical" },
      { name: "JavaScript", level: "practical" },
      { name: "React", level: "exploring" },
      { name: "Next.js", level: "exploring" },
      { name: "Node.js", level: "exploring" },
      { name: "Django", level: "exploring" },
    ],
  },
  {
    title: "AI and automation",
    blurb: "The area I'm most focused on learning next.",
    skills: [
      { name: "Artificial Intelligence", level: "academic" },
      { name: "RAG chatbot development", level: "exploring" },
      { name: "AI agents", level: "exploring" },
      { name: "n8n workflow automation", level: "exploring" },
      { name: "API integrations", level: "exploring" },
      { name: "AI-powered applications", level: "exploring" },
      { name: "Voice assistant concepts", level: "exploring" },
    ],
  },
  {
    title: "Computer science foundations",
    blurb: "Core theory from my degree.",
    skills: [
      { name: "Data Structures and Algorithms", level: "academic" },
      { name: "Linked Lists", level: "academic" },
      { name: "Stacks and Queues", level: "academic" },
      { name: "Trees", level: "academic" },
      { name: "Graphs", level: "academic" },
      { name: "Hashing", level: "academic" },
      { name: "BFS and DFS", level: "academic" },
      { name: "Dijkstra", level: "academic" },
      { name: "A*", level: "academic" },
      { name: "Minimax", level: "academic" },
      { name: "Alpha-Beta Pruning", level: "academic" },
      { name: "Operating Systems", level: "academic" },
      { name: "Database Management Systems", level: "academic" },
      { name: "SQL", level: "academic" },
    ],
  },
  {
    title: "Tools",
    blurb: "My everyday setup, plus tooling I'm picking up.",
    skills: [
      { name: "Visual Studio Code", level: "practical" },
      { name: "Git", level: "practical" },
      { name: "GitHub", level: "practical" },
      { name: "Google Colab", level: "practical" },
      { name: "MySQL", level: "academic" },
      { name: "Hadoop ecosystem", level: "academic" },
      { name: "n8n", level: "exploring" },
      { name: "Docker", level: "exploring" },
      { name: "Ollama", level: "exploring" },
    ],
  },
];
