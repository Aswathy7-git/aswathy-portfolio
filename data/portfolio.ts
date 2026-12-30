// ---------------------------------------------------------------------------
// All portfolio content lives here. Edit this file to update the website.
// Every entry below comes from the candidate's résumé and LinkedIn profile.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Aswathy C",
  title: "Full-Stack Developer",
  focus: "LLM & RAG applications",
  tagline:
    "I build full-stack web apps and LLM-powered features, from React interfaces and FastAPI services to multi-agent pipelines.",
  location: "Kochi, Kerala, India",
  email: "caswathy11@gmail.com",
  phone: "+91 8590768175",
  linkedin: "https://www.linkedin.com/in/aswathy-c-290a652a7",
  github: "https://github.com/Aswathy7-git",
  resume: "/Aswathy_C_Resume.pdf",
};

export const about = [
  "I'm an MCA graduate and full-stack developer working across React, Node.js, FastAPI, Python and MongoDB. I'm most interested in building practical AI features into real applications.",
  "My project work includes a fully offline, multi-agent code debugger powered by a local LLM with a RAG pipeline, and a full-stack e-commerce marketplace with AI image recognition. During a four-month internship I delivered client web features using Wix Velo and Odoo.",
  "I work comfortably with OOP, REST APIs and agile practices, and have a solid grasp of data structures fundamentals.",
];

export const highlights = [
  { value: "13/13", label: "test cases passing on the AI debugger" },
  { value: "4", label: "agents in the debugging pipeline" },
  { value: "3", label: "languages supported: Python, C, Java" },
];

export type Project = {
  name: string;
  kind: string;
  problem: string;
  solution: string;
  contribution: string[];
  outcome: string;
  stack: string[];
  repo: string;
  featured?: boolean;
};

// NOTE: the résumé links each project to its GitHub repository, but the exact
// repository URLs were not included in the source documents. Replace the
// `repo` values below with the direct repository links.
export const projects: Project[] = [
  {
    name: "Offline Multi-Language AI Code Debugger",
    kind: "AI / LLM application",
    problem:
      "Debugging assistants usually depend on cloud services. This project needed to work fully offline and keep source code private.",
    solution:
      "A privacy-first debugger for Python, C and Java. A React front end talks to a FastAPI backend that runs a local Qwen2.5-Coder model with a RAG pipeline.",
    contribution: [
      "Designed a multi-agent pipeline (Analyzer, Explainer, Fixer, Critic) that detects, explains and auto-patches bugs.",
      "Added security analysis and complexity grading to the results.",
      "Stored debug history in SQLite.",
    ],
    outcome:
      "Validated with 13/13 test cases passing across unit, integration and user-level tests.",
    stack: ["React", "FastAPI", "Python", "Qwen2.5-Coder", "RAG", "SQLite"],
    repo: "https://github.com/Aswathy7-git/Offline-Multi-Language-AI-Powered-Code-Debugger-Using-RAG-Architecture",
    featured: true,
  },
  {
    name: "CraftKart",
    kind: "Full-stack marketplace",
    problem:
      "An e-commerce marketplace needed separate experiences for Users, Sellers and Admins.",
    solution:
      "A full-stack marketplace with role-based interfaces, protected routing and JWT authentication, built on the MERN stack with Tailwind CSS.",
    contribution: [
      "Built role-based interfaces for Users, Sellers and Admins.",
      "Integrated AI image recognition for product categorization using the OpenAI API.",
      "Integrated PayU payments, Cloudinary image hosting and SendGrid email notifications.",
    ],
    outcome:
      "Delivered a complete marketplace covering authentication, payments, image handling and email notifications.",
    stack: [
      "React.js",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "OpenAI API",
      "Cloudinary",
    ],
    repo: "https://github.com/Aswathy7-git/craftKart-Mini-Project",
  },
];

export const experience = [
  {
    role: "Web and Tech Intern",
    company: "CD Business Solutions",
    location: "Kochi",
    period: "Jan 2026 – Apr 2026",
    duration: "4 months",
    points: [
      "Built back-end components and integrated them into complete web application features for active client deployments, following SDLC and agile practices.",
      "Developed client-facing features using Wix Studio, Wix Velo (JavaScript) and Odoo.",
      "Took part in code reviews and debugging.",
      "Maintained technical documentation, CRM records and a version-controlled codebase for smooth handoffs and client reporting.",
    ],
  },
];

export const skillGroups = [
  {
    title: "AI / LLM",
    items: ["LLM Integration", "RAG Pipelines", "AI Agents", "OpenAI API", "Prompt Engineering"],
    primary: true,
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "FastAPI", "Django", "REST APIs", "JWT Authentication"],
  },
  {
    title: "Frontend",
    items: ["React.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Languages",
    items: ["Python", "JavaScript", "Java", "C"],
  },
  {
    title: "Databases",
    items: ["MongoDB", "SQL", "SQLite"],
  },
  {
    title: "Tools & Platforms",
    items: ["Git", "GitHub", "VS Code", "Wix Studio", "Wix Velo", "Odoo"],
  },
];

export const education = [
  { degree: "MCA", school: "FISAT, Kochi", period: "2024 – 2026", score: "76%" },
  {
    degree: "BCA",
    school: "Don Bosco College, Calicut University",
    period: "2021 – 2024",
    score: "70.08%",
  },
];

export const certifications = [
  "AWS Cloud Foundations",
  "IBM DevOps",
  "Deloitte Australia Data Analytics",
  "NPTEL Database Management Systems (DBMS)",
  "PMI Talking to AI: Prompt Engineering for Project Managers",
];

export const achievements = [
  "ACM-W Member",
  "Joint Secretary, Don Bosco College (2023–24)",
];
