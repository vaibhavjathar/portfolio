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
    "I’m Vaibhav, an AI intern at Zycus and a computer science graduate from MNNIT Prayagraj. I work on the parts of AI products that decide when to run a tool, when to ask for approval and how to recover after a failure.",
    "My recent projects explore those decisions in three settings. A support worker can resume after a restart, a video reviewer links each observation to a frame, and an offline classifier can decline an ambiguous command.",
    "Away from the keyboard, I played goalkeeper and coordinated the MNNIT football team.",
  ],
  techStack: [
    {
      label: "AI & Agents",
      items:
        "LangGraph / LangChain, CrewAI, Groq, OpenAI, Gemini, FAISS, Pydantic",
    },
    {
      label: "ML & Edge AI",
      items:
        "PyTorch (TorchXRayVision), Scikit-learn, OpenCV, NumPy / Pandas, Edge ML, TF-IDF",
    },
    {
      label: "Domain Expertise",
      items:
        "Multi-Tenant SaaS Security (RBAC, Audit Logging), Medical Imaging Standards (DICOM, PACS), XAI, Clinical Decision Support Systems (CDSS)",
    },
    {
      label: "Backend",
      items: "FastAPI, React.js / Next.js, Node.js, PostgreSQL, Redis",
    },
    {
      label: "Frontend",
      items: "React, TypeScript, Tailwind CSS, Framer Motion, OHIF Viewer v3",
    },
    {
      label: "Infrastructure",
      items: "Docker, Kubernetes, GitHub Actions, Alembic, Vercel, Render, Git",
    },
    {
      label: "Currently Exploring",
      items:
        "LLM fine-tuning, reasoning models, Agentic AI, Edge AI, Physical AI, AI in HealthCare",
    },
  ],
};

export const EXPERIENCE = [
  {
    company: "Zycus",
    role: "AI Intern",
    period: "June 2026 – Present",
    location: "Mumbai, Maharashtra (Hybrid)",
    bullets: [
      "Developed a Gemini assistant for a multi-tenant contract application, with separate tools for queries and changes.",
      "Added confirmation before writes and unified audit logging for user and agent actions.",
    ],
  },
  {
    company: "Rises Analytics Solutions Pvt Ltd",
    role: "Applied AI Intern",
    period: "May 2026 – June 2026",
    location: "Pune, Maharashtra (Remote)",
    bullets: [
      "Architected a full-stack Clinical Decision Support System (CDSS) integrating a PyTorch DenseNet121 model with FastAPI and React, enabling multi-label detection across 14 respiratory pathologies with confidence-based triage.",
      "Built a custom OHIF v3 Viewer extension to process DICOM images, leveraging Groq LLM (LLaMA3) to auto-generate structured draft TRAP (Triage, Risk, Assessment, Plan) reports for accelerated radiology workflows.",
      "Engineered a real-time diagnostic workflow, integrating the Web Speech API for seamless voice dictation and automating one-click DICOM Structured Report (SR) generation to ensure secure local patient data persistence.",
    ],
  },
  {
    company: "Savla Associates",
    role: "Software Developer Intern",
    period: "June 2025 – July 2025",
    location: "Pune, Maharashtra",
    bullets: [
      "Engineered and deployed the firm's first responsive corporate website using Next.js and Tailwind CSS, giving prospective clients a way to submit inquiries.",
      "Designed a dynamic Life Insurance calculator with a Firebase backend, automating preliminary policy quotes and saving senior associates 5+ hours per week in manual consultations.",
      "Collaborated with senior associates in an Agile environment to translate business needs into user-centric web features.",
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
};

export const PROJECTS: Project[] = [
  {
    id: "email-agent",
    title: "AI Support Orchestrator",
    description:
      "A support inbox that checks drafts against policy and waits for human approval. Twelve concurrent submissions with one delivery key produced a single PostgreSQL job in testing.",
    tags: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "LangGraph",
      "RAG",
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
      "A local video reviewer that ties observations to source frames. A companion telemetry service checks five anomaly conditions and restores per-device history after restarts.",
    tags: [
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
      "An offline classifier that maps requests to 70 wearable SDK functions. It rejects conflicting actions and multiple targets before returning a function name.",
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
