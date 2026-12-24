export const OWNER = {
  name: "Vaibhav Jathar",
  title: "AI & Backend Systems Engineer",
  location: "Pune, Maharashtra, India",
  email: "vaibhavjathar287@gmail.com",
  github: "https://github.com/vaibhavjathar",
  linkedin: "https://www.linkedin.com/in/vaibhav-jathar-567565221/",
  education: "B.Tech Computer Science, MNNIT Prayagraj (May 2026)",
  languages: "English, Hindi, Marathi",
  seeking: "Applied AI, Agentic AI, AI/ML Internships & Full-Time Roles",
};

export const ABOUT = {
  paragraphs: [
    "I’m a software engineer working across applied AI, backend systems and product development. I’ve built tools for enterprise procurement, clinical decision support and financial services. My work spans the model, the API and the interface people use to check a result.",
    "I design AI workflows around clear permissions and verifiable outputs. I separate read access from actions that change data, give reviewers the evidence behind a recommendation and test when an agent should ask for clarification or decline a request.",
    "For backend services, I focus on how the system behaves under load and after a failure. I use database constraints to handle retries, queues to distribute work and checkpoints to resume it. I test those decisions with concurrent requests, recovery scenarios and end-to-end browser tests.",
  ],
  techStack: [
    {
      label: "Languages & UI",
      items:
        "Python, SQL, TypeScript, JavaScript, C++, React, Next.js, Tailwind CSS, Streamlit, OHIF Viewer",
    },
    {
      label: "Agentic AI",
      items:
        "LangGraph, LangChain, FastMCP, multi-agent orchestration, tool calling, human-in-the-loop, Model Context Protocol (MCP), Agent2Agent Protocol (A2A)",
    },
    {
      label: "Agent Evaluation",
      items:
        "Golden datasets, offline regression tests, shadow testing, prompt injection tests, guardrails",
    },
    {
      label: "AI, ML & Retrieval",
      items:
        "Large Language Models (LLMs), Claude, Gemini, Qwen, Groq, Ollama, RAG, FAISS, ChromaDB, Deep Learning, NLP, PyTorch, scikit-learn, OpenCV, NumPy, Pandas, DenseNet121, edge AI, DICOM, PACS",
    },
    {
      label: "AI Coding Tools",
      items:
        "Codex, Claude Code, Google Antigravity (Swarm orchestration), OpenCode",
    },
    {
      label: "Backend & Data",
      items:
        "FastAPI, REST APIs, asyncio, Pydantic, SQLAlchemy, Alembic, PostgreSQL, SQLite, Redis, RabbitMQ",
    },
    {
      label: "DevOps & Security",
      items:
        "Docker, Kubernetes, Helm, Argo CD, nginx, AWS CodeBuild, Bitbucket Pipelines, GitHub Actions, RBAC, tenant isolation, audit logging, pytest, Playwright, mypy",
    },
  ],
};

export const EXPERIENCE = [
  {
    id: "zycus",
    company: "Zycus",
    role: "AI Intern",
    period: "June 2026 – Present",
    location: "Mumbai, Maharashtra (Hybrid)",
    bullets: [
      "Designed 250 agent evaluation cases across 10 categories for offline regression testing. Compared agent recommendations with human decisions in shadow mode without modifying live data.",
      "Built a Gemini agent for multi-tenant applications with role-based access control for tool calls, human approval for sensitive changes and an audit trail for every action.",
      "Developed a distributed job orchestrator from scratch with FastAPI and Kubernetes. Operators can launch and monitor jobs for 2 enterprise services across environments from a single interface.",
      "Reduced dashboard scoring API calls by 98% through request batching and caching. Measured the reduction with Playwright and verified identical scores across all 58 test cycles.",
      "Enforced tenant isolation with consistent authorization checks across the UI and backend. Used batch load tests to tune CPU and memory allocations before deployment.",
    ],
  },
  {
    id: "rises",
    company: "Rises Analytics Solutions Pvt Ltd",
    role: "Applied AI Intern",
    period: "May 2026 – June 2026",
    location: "Pune, Maharashtra (Remote)",
    bullets: [
      "Engineered a multi-agent clinical decision support system (CDSS) that assigned diagnostic tasks to specialist agents. Each agent verified its findings before the system combined them into one assessment for clinician review.",
      "Served PyTorch DenseNet121 via FastAPI for multi-label chest X-ray triage across 14 thoracic pathologies.",
      "Integrated Llama 3 into OHIF Viewer v3 so radiologists could review draft reports alongside DICOM images, dictate revisions and export the final report as a DICOM Structured Report.",
    ],
  },
  {
    id: "savla",
    company: "Savla Associates",
    role: "Software Developer Intern",
    period: "June 2025 – July 2025",
    location: "Pune, Maharashtra (Remote)",
    bullets: [
      "Launched the firm’s first responsive website with Next.js and Tailwind CSS. Inbound client inquiries rose an estimated 30%.",
      "Automated life insurance quotes with Next.js and Firebase, saving senior associates an estimated 6+ hours per week.",
    ],
  },
];

export const BATTLE_LOG = {
  certifications: [
    {
      title: "Generative AI & Agentic AI Bootcamp: LangGraph, MCP, Ollama",
      issuer: "Udemy",
      date: "July 2026",
      url: "https://ude.my/UC-90a6a222-61f5-4654-a75c-42ef428fef88",
    },
    {
      title: "Ultimate Guide to FastAPI and Backend Development",
      issuer: "Udemy",
      date: "June 2026",
      url: "https://ude.my/UC-21bc8ff8-b03d-4ec7-a94a-c3c630ff2e6e",
    },
    {
      title: "Design, Develop, and Deploy Multi-Agent Systems with CrewAI",
      issuer: "DeepLearning.AI & Coursera",
      date: "Feb 2026",
      url: "https://www.coursera.org/account/accomplishments/verify/0VPY2SUNI52P",
    },
  ],
  achievements: [
    {
      title: "Bronze Medal — SPARDHA '24 National Sports Festival",
      description:
        "Led MNNIT FC as Coordinator & Team Goalkeeper to a podium finish at the national inter-college sports festival.",
    },
    {
      title: "Marketing Head — E-Cell, MNNIT",
      description:
        "Directed marketing for flagship entrepreneurial summits, securing Lakhs in corporate sponsorships and driving a 5% increase in attendee engagement.",
    },
    {
      title: "Coordinator & Team Goalkeeper — MNNIT FC",
      description:
        "Managed match logistics, training schedules, and team operations for the official MNNIT football club.",
    },
  ],
};

export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  github: string;
  demo?: string;
  thumbnail: string;
  featured?: boolean;
  onResume?: boolean;
};

export const PROJECTS: Project[] = [
  {
    id: "email-agent",
    title: "Enterprise AI Support Orchestrator",
    description:
      "Built a FastAPI service that turns support emails into policy-backed drafts. LangGraph saves the review state so a human can edit, approve or reject a reply after a restart.",
    onResume: true,
    tags: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "LangGraph",
      "RAG",
      "Qwen",
      "LLMs",
      "NLP",
      "REST APIs",
      "RabbitMQ",
      "Redis",
      "Kubernetes",
      "Docker",
      "SQLAlchemy",
      "SQL",
      "Playwright",
      "pytest",
    ],
    github: OWNER.github + "/customer-support-email-agent",
    thumbnail: "email",
    featured: true,
  },
  {
    id: "drone-security",
    title: "Drone Security Analyst",
    description:
      "Built an on-device video review pipeline with OpenCV, Swift and Apple Vision. Reviewers can trace observations to individual frames and inspect telemetry anomalies without sending footage to a cloud model.",
    onResume: true,
    tags: [
      "Qwen",
      "Python",
      "FastAPI",
      "OpenCV",
      "Computer Vision",
      "Apple Vision",
      "Swift",
      "SQLite",
      "Streamlit",
    ],
    github: OWNER.github + "/drone-security-analyst",
    thumbnail: "drone",
    featured: true,
  },
  {
    id: "iot-predictor",
    title: "Wearable Function Predictor",
    description:
      "Trained an offline classifier to map natural-language commands to 70 wearable SDK functions. It ranks candidate functions and declines ambiguous commands before any device action.",
    tags: [
      "Python",
      "scikit-learn",
      "NLP",
      "TF-IDF",
      "Logistic regression",
      "Streamlit",
    ],
    github: OWNER.github + "/IoT_Wearable_Function_Name_Predictor",
    thumbnail: "iot",
    featured: true,
  },
  {
    id: "federated-rl",
    title: "Privacy-Preserving Federated RL",
    description:
      "A PP-FedRL framework where distributed network clients collaboratively train a shared anomaly response policy without ever sharing raw traffic data — combining federated learning and reinforcement learning for privacy-first anomaly detection.",
    tags: ["Federated Learning", "Reinforcement Learning", "Python", "Privacy"],
    github:
      "https://github.com/vaibhavjathar/PRIVACY-PRESERVING-FEDERATED-REINFORCEMENT-LEARNING-FOR-ANOMALY-RESPONSE",
    thumbnail: "federated",
  },
  {
    id: "fairshare",
    title: "FairShare",
    description:
      "A smart expense-splitting app that uses Gemini to auto-parse bills from photos, a debt-simplification algorithm that consolidates repayments, and a Convex real-time database so every balance update is instantly visible to all members.",
    tags: ["Next.js", "Gemini", "Convex", "TypeScript"],
    github: "https://github.com/vaibhavjathar/FairShare",
    thumbnail: "fairshare",
  },
  {
    id: "resumeiq",
    title: "ResumeIQ",
    description:
      "An AI-powered resume analyzer that matches candidates to job listings, delivers ATS scores and role-specific improvement feedback, and handles file upload, cloud storage, and OAuth seamlessly — built with React and Puter.js.",
    tags: ["React", "React Router", "Puter.js", "AI", "TypeScript"],
    github: "https://github.com/vaibhavjathar/ResumeIQ",
    thumbnail: "resumeiq",
  },
  {
    id: "connective",
    title: "Connective",
    description:
      "A B2B discovery platform enabling business owners, entrepreneurs, and vendors — local or global — to find, connect, and do better business together, removing the friction of cold outreach and informal referral networks.",
    tags: ["JavaScript", "React", "Node.js", "MongoDB"],
    github: "https://github.com/vaibhavjathar/Connective",
    thumbnail: "connective",
  },
  {
    id: "tech-titans",
    title: "Tech-Titans — Face Detection",
    description:
      "A computer vision project using Python, OpenCV, and the Haarcascade Classifier to detect single and multiple human faces across two dedicated pipelines — real-time webcam streams and static image analysis.",
    tags: ["Python", "OpenCV", "Computer Vision", "Haarcascade"],
    github: "https://github.com/vaibhavjathar/Tech-Titans",
    thumbnail: "techtitans",
  },
  {
    id: "stud-studies",
    title: "Stud_Studies",
    description:
      "My first project — a pure HTML educational micro-site organized by subject, curating YouTube chapter videos to give 10th and 12th grade students a single hub for board and competitive exam prep.",
    tags: ["HTML", "CSS"],
    github: "https://github.com/vaibhavjathar/Stud_Studies",
    thumbnail: "studstudy",
  },
];
