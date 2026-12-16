// All portfolio content, structured from Abdul Moiz's CV + GitHub.
// Edit values here to update the site — components read from this file.

export const profile = {
  name: "Abdul Moiz",
  role: "Computer Science Undergraduate",
  location: "Rawalpindi, Pakistan",
  email: "abdulmoiz56898@gmail.com",
  github: "https://github.com/Myt1x54",
  linkedin: "https://www.linkedin.com/in/abdul-moiz-615781365/",
  resume: "/AbdulMoiz_CV.pdf",
  tagline:
    "I build AI agents, MLOps pipelines, full-stack web apps & Android software.",
  summary:
    "Computer Science undergraduate with hands-on experience across AI/LLM agents, MLOps, full-stack web, and mobile development. I've built production-style MLOps pipelines, autonomous AI agents, Android apps in Kotlin, and backend systems with Node.js, FastAPI and .NET. Strong foundation in data structures, algorithms, and software design — with a growing focus on applied AI and developer tooling.",
  stats: [
    { value: "25+", label: "Projects Built" },
    { value: "9", label: "Languages" },
    { value: "2027", label: "Grad Year" },
  ],
};

// Filter categories used by the Projects section.
export const categories = [
  "All",
  "AI & ML",
  "Web & Backend",
  "Mobile",
  "Desktop",
  "Games & XR",
  "Systems & DSA",
  "Networking",
];

export const experience = [
  {
    role: "Web & App Developer Intern",
    company: "Fauji Fertilizer Company (FFC)",
    period: "Jul 2026 – Aug 2026",
    location: "Rawalpindi, Pakistan",
    tech: [".NET 8", "Blazor", "C#", "ASP.NET Identity", "EF Core", "SQL Server", "Whisper", "LLM"],
    link: "https://github.com/HamzaSaeed7/minutesheet",
    highlights: [
      "Contributed to Minute Sheet — an internal tool for authoring minute sheets and routing them through a dynamic multi-step approval workflow.",
      "Built backend features with .NET 8 Blazor, ASP.NET Core Identity (email-OTP verification), and EF Core / SQL Server.",
      "Developed an AI meeting feature: real-time speech-to-text dictation via Whisper (English & Urdu) with Urdu→English translation.",
      "Integrated LLM-powered document summarization to auto-generate summaries, action items, and agendas from transcribed content.",
    ],
  },
];

export const projects = [
  {
    title: "ProcSense",
    subtitle: "VR Pre-Operative Training Simulator (FYP)",
    period: "Sep 2026 – Present",
    category: ["Games & XR", "Web & Backend"],
    featured: true,
    private: true,
    link: "https://github.com/ruhank-dev/procsense-fyp",
    tech: ["Unity 6", "C#", "Meta Quest", "VR", "CI/CD"],
    description:
      "Final Year Project: a VR training simulator (Meta Quest 2/3) for pre-operative surgical preparation.",
    highlights: [
      "Guides a trainee through pre-op preparation to the WHO 'Time Out' across 15 walkthrough steps.",
      "Two clinical scenarios: planned laparoscopic cholecystectomy and emergency appendectomy.",
      "Built in Unity 6 with a team, backed by a server + database and an automated CI pipeline.",
      "Educational simulation only — medical content pending clinician validation.",
    ],
  },
  {
    title: "NVDA Market Intelligence",
    subtitle: "Self-Operating MLOps Service",
    period: "Dec 2026",
    category: ["AI & ML"],
    featured: true,
    private: false,
    link: "https://github.com/Myt1x54/nvda-23i-0624",
    tech: ["Python", "Docker", "MLflow", "DVC", "Prometheus", "Grafana"],
    description:
      "An unattended MLOps service that predicts NVDA next-session direction, detects drift, retrains and promotes models.",
    highlights: [
      "Runs once per completed session, polling a market API in replay mode and submitting predictions.",
      "Automated drift detection, retraining, quality gates and model promotion.",
      "Full observability stack: MLflow, Prometheus, Grafana and Alertmanager via Docker Compose.",
      "Deployed on Render with keep-alive pings; research simulation only (not investment advice).",
    ],
  },
  {
    title: "GTA 6 News Radar",
    subtitle: "AI News Aggregation Pipeline",
    period: "Sep 2026 – Dec 2026",
    category: ["AI & ML", "Web & Backend"],
    featured: true,
    private: false,
    link: "https://github.com/Myt1x54/gta6-news-radar",
    tech: ["Python", "Next.js", "Supabase", "Gemini", "Groq", "Cloudflare"],
    description:
      "A $0-budget tool that collects, de-duplicates and clusters news into stories, then uses AI to summarize and rank it.",
    highlights: [
      "Python collector running on GitHub Actions cron; Supabase for database + auth.",
      "AI summarization, scoring and idea generation via Google Gemini (primary) + Groq (fallback).",
      "Next.js + Tailwind PWA dashboard deployed on Cloudflare Pages.",
      "Email alerts via Gmail SMTP when a big story breaks.",
    ],
  },
  {
    title: "MLOps AI Agent",
    subtitle: "Production-Ready ML System Operator",
    period: "Nov 2026",
    category: ["AI & ML", "Web & Backend"],
    featured: true,
    private: false,
    link: "https://github.com/Myt1x54/assignment-03-mlops-agent",
    tech: ["Python", "Gemini", "DVC", "MLflow", "Airflow", "Kubernetes"],
    description:
      "A conversational agent that inspects and operates a full ML system and answers only from real tool evidence.",
    highlights: [
      "Gemini function-calling over 27 typed tools spanning DVC, MLflow, Airflow 3 and Kubernetes.",
      "Runs independent calls in parallel, then answers as Facts / Uncertainties / Recommended actions.",
      "State-changing actions (restart, scale, retrain) require explicit human approval.",
      "Backed by a FastAPI inference service and 154 pytest tests (144 unit + 10 integration).",
    ],
  },
  {
    title: "DevOps Repo Auditor",
    subtitle: "AI Repository Auditing Agent",
    period: "Oct 2026",
    category: ["AI & ML"],
    private: false,
    link: "https://github.com/Myt1x54/devops-repo-auditor",
    tech: ["Python", "Gemini", "Claude", "LLM Agent"],
    description:
      "An AI agent that inspects a public GitHub repo and writes an evidence-based report of DevOps best-practice violations.",
    highlights: [
      "Hand-written Python agent loop (no LangChain/LangGraph) where the LLM drives the investigation.",
      "Safety harness: never runs target code, hides secrets, and verifies every finding against tool output.",
      "Outputs a JSON report plus a full reasoning trace with secrets redacted.",
      "Supports Gemini (free tier) or Anthropic Claude.",
    ],
  },
  {
    title: "ML Inference API",
    subtitle: "MLOps CI/CD Pipeline",
    period: "Sep 2026",
    category: ["AI & ML", "Web & Backend"],
    private: false,
    link: "https://github.com/Myt1x54/student-ml-api",
    tech: ["FastAPI", "Docker", "GitHub Actions", "GHCR", "Python"],
    description:
      "A minimal FastAPI inference service demonstrating a professional MLOps CI/CD workflow end to end.",
    highlights: [
      "Feature branches → PRs → automated CI → Docker → versioned images on a container registry.",
      "Full traceability chain: PR → Commit → Git Tag → Docker Image → Digest.",
      "Branch protection, merge strategy, rollback and OCI image labelling.",
      "Docker build caching and CI-vs-release workflow separation.",
    ],
  },
  {
    title: "Minute Sheet",
    subtitle: "FFC Internship — Approval Workflow + AI Minutes",
    period: "Jul 2026 – Aug 2026",
    category: ["AI & ML", "Web & Backend"],
    featured: true,
    private: false,
    link: "https://github.com/HamzaSaeed7/minutesheet",
    tech: [".NET 8", "Blazor", "C#", "EF Core", "SQL Server", "Whisper", "LLM"],
    description:
      "An internal tool (built during my FFC internship) for creating minute sheets and routing them through a multi-step approval workflow.",
    highlights: [
      ".NET 8 Blazor app with ASP.NET Core Identity and email-OTP verification.",
      "Dynamic approver chain with a review/resolve loop and per-user history.",
      "Audio dictation: real-time speech-to-text via Whisper (English & Urdu) with translation.",
      "LLM-powered summaries, action items and agendas from attachments (PDF/Word text extraction).",
    ],
  },
  {
    title: "eBay PC Parts Deal-Finder",
    subtitle: "Resale Arbitrage Tool",
    period: "Aug 2026 – Sep 2026",
    category: ["Web & Backend"],
    private: true,
    link: "https://github.com/Myt1x54/Profiteer",
    tech: ["Node.js", "JavaScript", "eBay API"],
    description:
      "Monitors eBay UK for underpriced desktop PCs, estimates resale value and alerts you to profitable deals.",
    highlights: [
      "Extracts components (CPU, GPU, RAM) from listings and prices them against a local database.",
      "Node.js backend with a separate frontend dashboard.",
      "Email alerts for profitable deals via Gmail.",
    ],
  },
  {
    title: "Ringo",
    subtitle: "Real-Time Chat Application",
    period: "May 2026",
    category: ["Web & Backend"],
    private: false,
    link: "https://github.com/sannan47/Ringo",
    tech: ["Next.js", "Node.js", "WebSockets", "WebRTC", "React"],
    description:
      "A lightweight real-time chat app (co-authored with a team) with servers, channels, DMs and voice.",
    highlights: [
      "Servers, channels, direct messages and threaded messaging over WebSockets.",
      "Auth (signup, login, password reset), friends, friend requests and user search.",
      "WebRTC helpers and voice rooms for audio chat; file uploads for attachments.",
      "Next.js (app router) frontend with a Node.js backend.",
    ],
  },
  {
    title: "Property Dealer CRM",
    subtitle: "Real-Estate Lead Management System",
    period: "Apr 2026",
    category: ["Web & Backend"],
    private: false,
    link: "https://github.com/Myt1x54/WebAssignment3",
    tech: ["Next.js 14", "MongoDB", "JWT", "Tailwind"],
    description:
      "An industry-style CRM to help property dealers manage leads, track sales activity and boost productivity.",
    highlights: [
      "Lead CRUD with rule-based scoring, assignment to agents and a full activity audit trail.",
      "Role-based access control (Admin / Agent) with JWT auth and bcrypt hashing.",
      "Analytics dashboard: budget analysis, agent performance and lead-source tracking.",
      "WhatsApp click-to-chat and automated email notifications.",
    ],
  },
  {
    title: "Parking Management System",
    subtitle: "Java Swing Desktop Application",
    period: "Apr 2026",
    category: ["Desktop"],
    private: true,
    link: "https://github.com/Myt1x54/ParkingManagementSystem",
    tech: ["Java", "Swing", "MySQL"],
    description:
      "A desktop app managing parking operations with separate Admin, Customer and Staff modules.",
    highlights: [
      "Parking-slot management with live status, reservations and vehicle entry/exit.",
      "User authentication, staff management and an admin dashboard.",
      "Payments, reports and customer profile management backed by MySQL.",
    ],
  },
  {
    title: "SkillLink",
    subtitle: "Local Service Marketplace Application",
    period: "Oct 2025 – Dec 2025",
    category: ["Mobile", "Web & Backend"],
    featured: true,
    private: false,
    link: "https://github.com/Myt1x54",
    tech: ["Kotlin", "Node.js", "MySQL", "REST API", "Android"],
    description:
      "Hybrid two-sided marketplace connecting users with nearby service providers.",
    highlights: [
      "Android frontend in Kotlin with offline request drafting and auto cloud sync.",
      "RESTful APIs in Node.js for request management and provider interactions.",
      "MySQL schema for users, service requests, quotes, and status tracking.",
      "Two-sided workflows: providers can accept, reject, or quote requests.",
      "Search & filtering by category, rating, and location; push notifications.",
    ],
  },
  {
    title: "Socially",
    subtitle: "Social Networking Mobile Application",
    period: "Sep 2025 – Nov 2025",
    category: ["Mobile", "Web & Backend"],
    featured: true,
    private: false,
    link: "https://github.com/Myt1x54/i230624_Socially",
    tech: ["Kotlin", "Firebase", "PHP", "MySQL", "SQLite", "REST API"],
    description:
      "Full-stack Android social media app with real-time chat and calls.",
    highlights: [
      "Authentication, posts, likes, comments, stories, and messaging.",
      "Firebase Authentication, Realtime Database, and FCM notifications.",
      "RESTful APIs in PHP + MySQL to replace Firebase backend services.",
      "Offline support via SQLite with background data synchronization.",
      "Real-time chat, media sharing, voice/video calls, and follow system.",
    ],
  },
  {
    title: "PowerTrack",
    subtitle: "Electricity Usage & Billing System",
    period: "Sep 2025 – Dec 2025",
    category: ["Desktop", "Web & Backend"],
    private: false,
    link: "https://github.com/Myt1x54",
    tech: ["JavaFX", "Java", "SQL", "JDBC"],
    description:
      "Digital electricity billing and usage monitoring with real-time dashboards.",
    highlights: [
      "User and admin modules for consumption tracking, billing, and tariffs.",
      "Load-shedding notification system with scheduled outage alerts.",
      "Secure digital payment workflows for monthly bill settlement.",
      "Relational data modeled and managed with SQL and JDBC.",
    ],
  },
  {
    title: "Treaps vs BST",
    subtitle: "Randomized Search Trees — Case Study",
    period: "Nov 2025 – Dec 2025",
    category: ["Systems & DSA"],
    private: false,
    link: "https://github.com/Myt1x54",
    tech: ["C++", "Data Structures", "Algorithms"],
    description:
      "Treaps vs Binary Search Trees for social-media feed analysis on Reddit data.",
    highlights: [
      "Implemented Treap (randomized BST with heap properties) and BST from scratch.",
      "Evaluated complexity of insert, delete, search, and priority-update ops.",
      "Processed large Reddit datasets with memory-efficient stream processing.",
      "Compared tree height, rotations, and balancing under identical workloads.",
    ],
  },
  {
    title: "CNET",
    subtitle: "Enterprise Network Design & Simulation",
    period: "Nov 2025 – Dec 2025",
    category: ["Networking"],
    private: false,
    link: "https://github.com/Myt1x54",
    tech: ["Cisco Packet Tracer", "OSPF", "EIGRP", "RIP"],
    description:
      "Large-scale enterprise network designed and simulated end to end.",
    highlights: [
      "VLSM-based subnetting with detailed IP planning and host allocation.",
      "OSPF (multi-area), EIGRP, and RIP with route redistribution.",
      "DHCP, NAT, and ACLs to enforce network policies.",
      "Verified end-to-end connectivity and routing convergence.",
    ],
  },
  {
    title: "TravelEase",
    subtitle: "Travel Management System",
    period: "Apr 2025 – May 2025",
    category: ["Desktop", "Web & Backend"],
    private: false,
    link: "https://github.com/Myt1x54",
    tech: ["C#", ".NET", "Windows Forms", "SQL Server"],
    description:
      "Full-stack desktop app with four portals: Traveler, Provider, Operator, Admin.",
    highlights: [
      "Built with Windows Forms (.NET Framework in C#).",
      "Relational schema with 22+ tables in SQL Server.",
    ],
  },
  {
    title: "Air Traffic Control OS Simulator",
    subtitle: "Multithreaded Airport Operations",
    period: "Apr 2025 – May 2025",
    category: ["Systems & DSA"],
    private: false,
    link: "https://github.com/Myt1x54",
    tech: ["C++", "Multithreading", "OS", "Mutexes"],
    description:
      "Multithreaded simulation managing flights, runways, and airport operations.",
    highlights: [
      "Priority queues, mutexes, and process forking for AVN generation & payment.",
      "Speed monitoring and violation detection.",
    ],
  },
  {
    title: "GitLite",
    subtitle: "Custom Version Control System",
    period: "Dec 2024",
    category: ["Systems & DSA"],
    private: false,
    link: "https://github.com/Myt1x54/GitLite",
    tech: ["C++", "AVL Tree", "Red-Black Tree", "Merkle Tree"],
    description:
      "Git-inspired CLI version control using AVL & Red-Black Trees for storage.",
    highlights: [
      "Merkle Tree for file integrity verification.",
      "Custom commands for add, edit, and commit.",
    ],
  },
  {
    title: "Advanced Notepad",
    subtitle: "Editor with Smart Search",
    period: "Oct 2024 – Nov 2024",
    category: ["Systems & DSA"],
    private: false,
    link: "https://github.com/Myt1x54/Notepad",
    tech: ["C++", "Linked Lists", "Stacks", "N-ary Tree"],
    description:
      "Console editor using a 2D doubly linked list for character storage.",
    highlights: [
      "Stacks for undo and redo functionality.",
      "N-ary tree for searching and a custom tree for smart suggestions.",
      "File saving and loading support.",
    ],
  },
  {
    title: "Plagiarism Checker",
    subtitle: "Document Similarity Tool",
    period: "Sep 2024",
    category: ["Systems & DSA"],
    private: false,
    link: "https://github.com/Myt1x54",
    tech: ["C++", "Cosine Similarity"],
    description:
      "Console tool comparing two documents to detect textual overlap.",
    highlights: ["Uses the cosine similarity algorithm to score overlap."],
  },
  {
    title: "Zumba Game",
    subtitle: "x86 Assembly Game",
    period: "Dec 2024",
    category: ["Games & XR", "Systems & DSA"],
    private: false,
    link: "https://github.com/Myt1x54",
    tech: ["x86 Assembly", "Irvine32"],
    description:
      "Zumba-style game built in Assembly with procedures and memory manipulation.",
    highlights: [
      "Two levels with ball color matching.",
      "File handling using the Irvine32 library.",
    ],
  },
  {
    title: "Plants vs. Zombies Remake",
    subtitle: "Tower Defense Game",
    period: "Apr 2024 – May 2024",
    category: ["Games & XR"],
    private: false,
    link: "https://github.com/Myt1x54/Plants-Vs-Zombies",
    tech: ["C++", "SFML", "OOP"],
    description: "GUI-based tower defense game built in C++ with SFML.",
    highlights: [
      "OOP structure with multiple maps and a wave system.",
      "Custom plant and zombie behaviors.",
    ],
  },
  {
    title: "Centipede Remake",
    subtitle: "2D Arcade Shooter",
    period: "Dec 2023",
    category: ["Games & XR"],
    private: false,
    link: "https://github.com/Myt1x54/Centipede-Atari-Remake",
    tech: ["C++", "SFML"],
    description: "2D arcade shooter in C++ using SFML.",
    highlights: [
      "Player controls, centipede movement, shooting, and collision logic.",
    ],
  },
  {
    title: "Hangman Game",
    subtitle: "Console Word Game",
    period: "Oct 2023",
    category: ["Games & XR"],
    private: false,
    link: "https://github.com/Myt1x54",
    tech: ["C++"],
    description: "Console word-guessing game with random word selection.",
    highlights: ["Life tracking and input validation."],
  },
];

export const skills = [
  {
    group: "Programming Languages",
    items: ["Python", "C/C++", "C#", "Kotlin", "Java", "JavaScript", "TypeScript", "SQL", "PHP"],
  },
  {
    group: "AI / ML & MLOps",
    items: [
      "LLM Agents",
      "Google Gemini",
      "OpenRouter",
      "Whisper (STT)",
      "MLflow",
      "DVC",
      "Apache Airflow",
      "Prometheus / Grafana",
    ],
  },
  {
    group: "Web & Mobile",
    items: [
      "React",
      "Next.js",
      "Node.js",
      "FastAPI",
      "Android (Kotlin)",
      "Blazor / .NET",
      "REST APIs",
      "Firebase",
    ],
  },
  {
    group: "Databases",
    items: ["MySQL", "SQL Server", "MongoDB", "Supabase", "SQLite", "EF Core / JDBC"],
  },
  {
    group: "DevOps & Cloud",
    items: ["Docker", "Kubernetes", "GitHub Actions (CI/CD)", "Git / GitHub", "Cloudflare", "Render"],
  },
  {
    group: "Core CS",
    items: [
      "Data Structures & Algorithms",
      "OOP",
      "Software Design & Analysis",
      "Multithreading",
      "Computer Networks",
    ],
  },
];

export const education = [
  {
    degree: "Bachelor of Computer Science",
    school: "FAST National University (FAST NUCES), Islamabad",
    period: "08/2023 – 06/2027",
  },
  {
    degree: "Intermediate in Computer Science (ICS)",
    school: "FG Sir Syed College, Rawalpindi",
    period: "08/2021 – 06/2023",
  },
];
