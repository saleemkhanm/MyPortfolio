export const portfolio = {
  name: "Saleem Khan",
  role: "Full-Stack Developer · MERN · AI & Agents",
  eyebrow: "Lahore, Pakistan · Open to roles",
  pitch:
    "I build responsive MERN applications and AI workflows — authenticated products, REST APIs, and agent-driven automation.",
  proof: ["BSCS at UMT", "Full-stack MERN & AI", "AI agents & automation"],
  email: "saleemkhan.fullstack@gmail.com",
  phone: "+92 326 4606443",
  location: "Lahore, Pakistan",
  cvUrl: "/cv/Saleem-Khan-CV.pdf",
  linkedinUrl: "https://www.linkedin.com/in/saleemkhan-fullstack/",
  githubUrl: "https://github.com/saleemkhanm",

  about: [
    "I'm a full-stack developer who builds AI features into real products. I design agent workflows where an LLM does the writing or deciding, and the system around it handles approvals, scheduling, retries, and failures.",
    "GarageFlow is the clearest example. A Groq-powered agent drafts captions and image prompts for each user, posts wait in a per-user approval queue, and approved posts publish on schedule through the Facebook Graph API. If a post fails, the workflow retries it and sends a Gmail alert.",
    "I work with OpenAI GPT, Claude, Gemini, and Llama on Groq, and I connect them to real systems with n8n, webhooks, and MCP. Prompt engineering is part of the build, not an afterthought.",
    "Underneath is the MERN stack: React.js, Next.js, Node.js, Express.js, and MongoDB, with REST APIs and JWT authentication. That lets me ship the whole product, from the interface to the AI behind it.",
  ],
  skills: [
    { label: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "Python", "C++"] },
    { label: "Frontend", items: ["React.js", "Next.js", "Redux", "Tailwind CSS", "HTML5", "CSS3", "Bootstrap"] },
    { label: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT authentication"] },
    { label: "Databases", items: ["MongoDB", "Mongoose"] },
    {
      label: "AI & automation",
      items: ["AI agents", "OpenAI GPT", "Claude", "Gemini", "Llama (Groq)", "Prompt engineering", "n8n", "Webhooks", "MCP"],
    },
    { label: "Tools", items: ["Git", "GitHub", "Docker", "Postman", "VS Code", "Cursor"] },
  ],
  education: [
    {
      school: "University of Management and Technology (UMT)",
      place: "Lahore, Pakistan",
      credential: "Bachelor of Science in Computer Science",
      period: "2022 – Present",
    },
    {
      school: "EVS Lahore",
      place: "Lahore, Pakistan",
      credential: "Full-Stack MERN Development",
      period: "Completed",
    },
  ],
  projects: [
    {
      title: "PakClassified",
      summary:
        "A car marketplace where people publish vehicle listings, manage them from a dashboard, and search by keyword, category, and city.",
      points: [
        "Create, edit, and delete listings, upload images with Cloudinary, and manage advertisements from a personal dashboard.",
        "Keyword, category, and city-area search, live category counts, and a database-driven latest-listings feed.",
        "Email OTP signup, login, profile editing, and an email-enabled contact form.",
      ],
      stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Cloudinary", "Tailwind CSS", "JWT"],
      featured: true,
      repoUrl: "https://github.com/saleemkhanm/PakClassified",
      liveUrl: "https://pak-classified-eta.vercel.app",
    },
    {
      title: "GarageFlow",
      summary:
        "A multi-user workflow that drafts social captions and image prompts, then publishes only after approval.",
      points: [
        "Groq-powered AI agent that generates captions and image prompts for each user.",
        "Approval queue, per-user post queues, and scheduled publishing through the Facebook Graph API.",
        "Retry handling and Gmail alerts when a post fails.",
      ],
      stack: ["n8n", "AI agent", "Groq LLM", "Webhooks", "Facebook Graph API", "Data tables"],
      featured: true,
      repoUrl: "https://github.com/saleemkhanm/GarageFlow",
      liveUrl: "",
    },
    {
      title: "Tasker",
      summary: "A task manager with accounts, due dates, categories, and progress tracking.",
      points: [
        "Signup, login, and profile photo uploads.",
        "Due date and time, category, status, and progress on each task.",
        "Favorites, category views, edit and delete with confirmation, and loading states.",
      ],
      stack: ["React.js", "Express.js", "REST APIs", "MongoDB"],
      featured: false,
      repoUrl: "https://github.com/saleemkhanm/Tasker",
      liveUrl: "",
    },
  ],
}

export const nav = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
]