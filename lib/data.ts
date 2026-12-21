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
      label: "AI systems",
      items:
        "LangGraph, LangChain, Gemini, MCP, A2A, multi-agent orchestration, tool calling, RAG",
    },
    {
      label: "Evaluation & security",
      items:
        "Agent evaluation, regression datasets, human approval, RBAC, tenant isolation, audit logging",
    },
    {
      label: "Backend & data",
      items:
        "Python, FastAPI, Pydantic, SQLAlchemy, PostgreSQL, Redis, RabbitMQ",
    },
    {
      label: "Machine learning",
      items:
        "PyTorch, OpenCV, scikit-learn, FAISS, computer vision, on-device inference",
    },
    {
      label: "Interfaces",
      items: "React, TypeScript, Next.js, Tailwind CSS, OHIF, DICOM",
    },
    {
      label: "Delivery & testing",
      items: "Docker, Kubernetes, GitHub Actions, pytest, Playwright",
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
      "Added two tools to a Gemini assistant for a multi-tenant contract application, bringing the total to 21. Users can inspect extraction jobs and confirm changes in one conversation.",
      "Separated read-only tools from operations that modify data. Required a single-use approval token that expires after 15 minutes. Verified that requests without confirmation could not write to the database.",
      "Unified audit events across the application and all 21 tools so reviewers can trace a change back to a user or agent. Added automatic credential redaction.",
      "Aligned role checks across the interface and backend and corrected how file transfers enforce tenant boundaries.",
    ],
  },
  {
    id: "rises",
    company: "Rises Analytics Solutions Pvt Ltd",
    role: "Applied AI Intern",
    period: "May 2026 – June 2026",
    location: "Pune, Maharashtra (Remote)",
    bullets: [
      "Built a multi-agent clinical decision support system. Each agent assessed a distinct part of the case and verified its findings before the system combined them into one assessment for clinician review.",
      "Integrated a PyTorch DenseNet121 model with FastAPI and React to flag 14 chest X-ray findings and prioritize studies by model confidence.",
      "Extended OHIF Viewer with voice dictation and Llama-generated report drafts. Clinicians could review the draft beside the DICOM study and export a structured report.",
    ],
  },
  {
    id: "savla",
    company: "Savla Associates",
    role: "Software Developer Intern",
    period: "June 2025 – July 2025",
    location: "Pune, Maharashtra (Remote)",
    bullets: [
      "Worked with senior associates to turn their life insurance quoting process into a Firebase calculator. Automating preliminary quotes saved the team an estimated six hours per week.",
      "Built and deployed the firm’s first responsive website with Next.js and Tailwind CSS, giving prospective clients a direct way to request a consultation.",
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
    github: "",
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
