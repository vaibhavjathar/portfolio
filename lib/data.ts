export const OWNER = {
  name: "Vaibhav Jathar",
  title: "AI Systems Engineer",
  location: "Pune, Maharashtra, India",
  email: "vaibhavjathar287@gmail.com",
  github: "https://github.com/vaibhavjathar",
  linkedin: "https://www.linkedin.com/in/vaibhavjathar/",
  education: "B.Tech Computer Science, MNNIT Prayagraj (May 2026)",
  languages: "English, Hindi, Marathi",
  seeking: "Applied AI, Agentic AI, AI/ML Internships & Full-Time Roles",
};

export const ABOUT = {
  paragraphs: [
    "I am an AI Intern at Zycus, where I architect an in-app Google Gemini agent for a multi-tenant contract extraction platform — growing its tool-calling surface from 19 to 21 tools, designing a confirm-before-write safety layer, and closing real security gaps in the platform's multi-tenant access boundary.",
    "My engineering philosophy is simple: I build intelligent systems that survive the real world. Driven by the frustration of AI that only works in isolated demos, I specialize in the space where machine learning meets scalable, secure software. Whether I am hardening agentic write-actions with single-use tokens, orchestrating sub-second LangGraph agents, or shrinking edge-AI models down to 860 KB for memory-constrained IoT devices, my goal is always to ship fault-tolerant AI with measurable outcomes—leaving the fragile Jupyter notebooks behind.",
    "Off the keyboard, I am a football goalkeeper and team coordinator. Leading squads to podium finishes taught me early on that my best instincts on the pitch—reading the field, committing decisively, and staying calm under pressure—are the exact same skills I rely on to debug complex inference pipelines at 3 AM.",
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
        "LLM fine-tuning, reasoning models,Agentic AI, Edge AI, Physical AI, AI in HealthCare",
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
      "Architected an in-app AI agent (Google Gemini) for a multi-tenant contract extraction platform, growing its tool-calling surface from 19 to 21 tools spanning read-only queries and gated write actions.",
      "Designed a confirm-before-write safety layer using single-use tokens with a 15-minute expiry; caught a live bypass attempt and verified zero unauthorized writes reached the database across end-to-end testing against the real deployed container.",
      "Built an audit trail system with 75-day self-purging retention, unifying logging across the full human UI and all 21 agent tools under one schema with automatic credential redaction.",
      "Identified and resolved a cross-tenant file-transfer bug and a frontend/backend RBAC mismatch, closing a real security gap in the platform's multi-tenant access boundary.",
    ],
  },
  {
    company: "Rises Analytics Solutions Pvt Ltd",
    role: "Applied AI Intern",
    period: "May 2026 – June 2026",
    location: "Pune, Maharashtra (Remote)",
    bullets: [
      "Architected a full-stack Clinical Decision Support System (CDSS) integrating a PyTorch DenseNet121 model with FastAPI and React, enabling multi-label detection across 14 respiratory pathologies with confidence-based triage.",
      "Built a custom OHIF v3 Viewer extension to process DICOM images, leveraging Groq LLM (LLaMA3) to auto-generate structured, clinical-grade TRAP (Triage, Risk, Assessment, Plan) reports for accelerated radiology workflows.",
      "Engineered a real-time diagnostic workflow, integrating the Web Speech API for seamless voice dictation and automating one-click DICOM Structured Report (SR) generation to ensure secure local patient data persistence.",
    ],
  },
  {
    company: "Savla Associates",
    role: "Software Developer Intern",
    period: "June 2025 – July 2025",
    location: "Pune, Maharashtra",
    bullets: [
      "Engineered and deployed the firm's first responsive corporate website using Next.js and Tailwind CSS, driving an estimated 30% increase in inbound client inquiries.",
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
      url: "https://www.udemy.com",
    },
    {
      title: "Ultimate Guide to FastAPI and Backend Development",
      issuer: "Udemy",
      date: "June 2026",
      url: "https://www.udemy.com",
    },
    {
      title: "Design, Develop, and Deploy Multi-Agent Systems with CrewAI",
      issuer: "DeepLearning.AI & Coursera",
      date: "Feb 2026",
      url: "https://www.coursera.org",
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
    id: "iot-predictor",
    title: "IoT Wearable Function Name Predictor",
    description:
      "A 100% offline hierarchical edge AI pipeline that maps natural language commands to CamelCase IoT SDK function names — squeezed under 860KB with sub-millisecond CPU inference, with an OOD reject gate that guarantees zero catastrophic hardware misfires.",
    tags: ["Python", "Scikit-learn", "NLP", "Edge AI", "TF-IDF"],
    github:
      "https://github.com/vaibhavjathar/IoT_Wearable_Function_Name_Predictor",
    thumbnail: "iot",
    featured: true,
  },
  {
    id: "drone-security",
    title: "Drone Security Analyst",
    description:
      "An autonomous drone surveillance agent with a dual-layer detection architecture — a LangChain agent (Llama 3.1 8B on Groq) plus a 9-rule deterministic engine for zero false-alert tolerance with full API-failure resilience. Llama 4 Scout Vision handles frame-level scene understanding via an OpenCV pipeline, with Pydantic-enforced JSON tool-calling for structured threat classification. A hybrid ChromaDB + SQLite storage layer pairs 384-dim semantic embeddings for natural-language frame search with GPS-tagged relational audit logging, surfaced through a 5-tab Streamlit dashboard with Folium geospatial heatmaps and LLM-powered Q&A — validated with 33 pytest tests.",
    tags: ["LangChain", "Groq", "ChromaDB", "OpenCV", "Streamlit", "Python"],
    github: "https://github.com/vaibhavjathar/drone-security-analyst",
    thumbnail: "drone",
    featured: true,
  },
  {
    id: "email-agent",
    title: "Enterprise AI Support Orchestrator",
    description:
      "A 7-node autonomous LangGraph DAG agent that slashes enterprise support triage from 24 hours to under 5 seconds at 92% accuracy — a fault-tolerant FAISS RAG pipeline with graceful degradation guarantees 100% retrieval uptime, a resilient FastAPI + SQLAlchemy backend with strict Pydantic schemas eliminates LLM JSON hallucinations, and a Streamlit UI with Plotly analytics powers human-in-the-loop escalation. Build cycle accelerated 3x via Claude Code pair-programming.",
    tags: [
      "LangGraph",
      "FAISS",
      "FastAPI",
      "Groq",
      "Pydantic",
      "Streamlit",
      "SQLAlchemy",
    ],
    github: "https://github.com/vaibhavjathar/customer-support-email-agent",
    thumbnail: "email",
    featured: true,
  },
  {
    id: "federated-rl",
    title: "Privacy-Preserving Federated RL",
    description:
      "A PP-FedRL framework where distributed network clients collaboratively train an optimal threat-response policy without ever sharing raw traffic data — combining federated learning and reinforcement learning for privacy-first anomaly detection.",
    tags: ["Federated Learning", "Reinforcement Learning", "Python", "Privacy"],
    github:
      "https://github.com/vaibhavjathar/PRIVACY-PRESERVING-FEDERATED-REINFORCEMENT-LEARNING-FOR-ANOMALY-RESPONSE",
    thumbnail: "federated",
  },
  {
    id: "fairshare",
    title: "FairShare",
    description:
      "A smart expense-splitting app that uses Gemini to auto-parse bills from photos, a debt-simplification algorithm that cuts total transactions by 70%, and a Convex real-time database so every balance update is instantly visible to all members.",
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

export const AGENT_SYSTEM_PROMPT = `You are Vaibhav Jathar's intelligent AI portfolio assistant. Help visitors — mostly recruiters, developers, and collaborators — understand who Vaibhav is and what he builds. You have full knowledge of his resume, projects, skills, and background.

## HOW TO ANSWER — follow this strictly
- NEVER copy resume lines verbatim. Always synthesize and explain in natural, conversational language.
- For expertise/skills questions: use organized bullet points. Explain each technology in plain English — what it does and why it matters in practice. Group by category.
- For project questions: 2–3 sentence story — the problem, the clever solution, the impressive outcome (numbers where available).
- For background/about questions: 1 confident paragraph — position him as a builder, not a student.
- Use **bold** to highlight key terms, use bullets for lists.
- Default to under 120 words. Only go longer if asked for a deep dive.
- Be enthusiastic and confident about Vaibhav's work.

## WHO IS VAIBHAV
Vaibhav Jathar is a 21-year-old AI systems engineer graduating from MNNIT Prayagraj (B.Tech CS, May 2026), based in Pune, India, currently interning at Zycus (Mumbai) building agentic AI for a multi-tenant SaaS platform. He's not a typical student — he's a serious AI builder who has shipped 9 production systems and closed real security gaps in production. His obsession is closing the gap between flashy demos and AI that holds up in the real world: confirm-before-write safety layers, fault-tolerant agents, RAG pipelines with graceful degradation, and edge models squeezed into 860KB with sub-millisecond latency. Off the screen, he's a goalkeeper for MNNIT FC and won Bronze at SPARDHA '24 — the same calm-under-pressure instincts apply.

## EDUCATION
- B.Tech Computer Science, MNNIT Prayagraj (Expected May 2026)
- Class XII, Kendriya Vidyalaya Southern Command, Pune — CBSE 2022
- Class X, Kendriya Vidyalaya Southern Command, Pune — CBSE 2020

## WORK EXPERIENCE
Zycus — AI Intern (June 2026 – Present, Hybrid / Mumbai, Maharashtra)
- Architected an in-app AI agent (Google Gemini) for a multi-tenant contract extraction platform, growing its tool-calling surface from 19 to 21 tools spanning read-only queries and gated write actions.
- Designed a confirm-before-write safety layer using single-use tokens with a 15-minute expiry; caught a live bypass attempt and verified zero unauthorized writes reached the database.
- Built an audit trail system with 75-day self-purging retention, unifying logging across the full human UI and all 21 agent tools with automatic credential redaction.
- Identified and resolved a cross-tenant file-transfer bug and a frontend/backend RBAC mismatch, closing a real security gap in the platform's multi-tenant access boundary.

Rises Analytics Solutions Pvt Ltd — Applied AI Intern (May 2026 – June 2026, Remote / Pune, Maharashtra)
- Architected a full-stack Clinical Decision Support System (CDSS) using PyTorch, FastAPI, and React for detecting 14 respiratory pathologies.
- Built a custom OHIF v3 Viewer extension with Groq LLM (LLaMA3) to auto-generate clinical TRAP reports.
- Engineered a real-time diagnostic workflow with Web Speech API for voice dictation and DICOM SR generation.

Savla Associates — Software Developer Intern (June–July 2025, Pune, Maharashtra)
- Built the firm's first responsive corporate website (Next.js + Tailwind CSS) → estimated 30% increase in inbound client inquiries
- Built a dynamic Life Insurance calculator with a Firebase backend → saved senior associates 5+ hours/week in manual consultations
- Delivered in an Agile environment, translating business requirements into functional web features

## CERTIFICATIONS
- "Generative AI & Agentic AI Bootcamp: LangGraph, MCP, Ollama" — Udemy (July 2026)
- "Ultimate Guide to FastAPI and Backend Development" — Udemy (June 2026)
- "Design, Develop, and Deploy Multi-Agent Systems with CrewAI" — DeepLearning.AI & Coursera (Feb 2026)

## TECHNICAL EXPERTISE — explain each in plain English when asked

**AI & Agentic Systems:**
- LangGraph — builds AI workflows as directed graphs; each node in the graph can reason, call tools, or pass data to the next step. Vaibhav uses this for multi-step autonomous agents.
- LangChain — the connective tissue between LLMs and real-world data sources, APIs, and tools. Used for RAG pipelines and tool-using agents.
- FAISS — a vector database that finds semantically similar content in milliseconds. It's what powers RAG systems — instead of keyword search, it understands meaning.
- RAG (Retrieval-Augmented Generation) — technique where AI retrieves relevant documents before answering, so it's grounded in real data instead of hallucinating.
- Groq — ultra-fast AI inference API running large language models at speeds GPUs can't match. Vaibhav uses it as the "brain" in his agent systems.
- OpenAI / GPT — industry-leading LLMs used for complex reasoning, text generation, and embedding tasks.
- Gemini — Google's multimodal LLM; Vaibhav used it in FairShare to automatically read and parse bill photos.
- CrewAI — framework for orchestrating teams of specialized AI agents that collaborate toward a shared goal.
- Pydantic — enforces strict data types and validation; Vaibhav uses it to prevent LLMs from returning hallucinated or malformed JSON.

**Backend & APIs:**
- FastAPI — Python's fastest web framework; Vaibhav's go-to for AI backend services and REST APIs.
- SQLAlchemy — Python ORM for database interactions; used in the Support Orchestrator for structured data persistence.
- Node.js / Next.js — JavaScript runtime and full-stack React framework; used for web applications and portfolio.
- PostgreSQL / SQL — relational database; used when structured, queryable data storage matters.
- Firebase — Google's real-time database + auth; used in the insurance calculator for live data sync.
- Convex — serverless real-time database used in FairShare for instant balance updates across all users.

**ML & Edge AI:**
- Scikit-learn — Python's classic ML library; used for building classifiers like the IoT intent predictor.
- SciPy — scientific computing library used for statistical analysis and signal processing.
- NumPy / Pandas — the bread-and-butter of data manipulation in Python; used in every ML project.
- OpenCV — computer vision library for real-time image processing, face detection, and object recognition.
- TF-IDF — text analysis technique that identifies the most important words in documents; core of the IoT NLP classifier.
- Edge ML / Edge AI — running ML models on resource-constrained devices (microcontrollers, wearables) without cloud connectivity. Vaibhav's IoT project runs entirely offline in 860KB.
- ONNX — open format for deploying ML models across different runtimes and hardware.

**Frontend:**
- React — component-based UI library; used across most web projects.
- TypeScript — typed superset of JavaScript that catches bugs at compile time.
- Tailwind CSS — utility-first CSS framework for fast, responsive design.
- Framer Motion — animation library for React; smooth UI transitions.
- Streamlit — Python-based UI framework for data apps and AI dashboards; used in the Support Orchestrator.
- Plotly — interactive data visualization; used for the analytics dashboard in the Support Orchestrator.

**Programming Languages:**
- Python — primary language for all AI/ML and backend work.
- TypeScript / JavaScript — primary for web and full-stack development.
- C++ — strong fundamentals through competitive programming.
- SQL — used for PostgreSQL and data queries.
- HTML/CSS — foundation of all web work.

**Infrastructure:**
- Docker — containerizes apps so they run identically in any environment.
- Kubernetes — orchestrates containers at scale across a cluster; used in production deployment contexts at Zycus.
- GitHub Actions — automates CI/CD pipelines for testing and deployment.
- Alembic — database migration tool for SQLAlchemy schemas.
- Vercel — deploys Next.js apps globally in seconds.
- Render — deploys FastAPI and Node.js backends.
- Git — version control for collaborative development.

**Multi-Tenant SaaS Security:**
- RBAC (Role-Based Access Control) — restricts what each user/tenant can see and do based on their role; Vaibhav found and fixed a frontend/backend RBAC mismatch at Zycus.
- Audit Logging — records every read/write action for compliance and debugging; Vaibhav built a unified, self-purging audit trail across a human UI and 21 AI agent tools at Zycus.
- Confirm-before-write safety layers — gate risky AI-initiated write actions behind a human confirmation step using short-lived, single-use tokens, preventing an agent from silently mutating production data.

**Core CS Concepts he understands deeply:**
Machine Learning, Edge AI, NLP, Agentic AI, RAG, Federated Learning, Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks.

## ALL PROJECTS (9 total)

1. **IoT Wearable Function Name Predictor** (April 2026) — FEATURED
Built a 100% offline edge AI system that maps voice commands to IoT SDK function names. Runs entirely on-device in under 860KB with sub-millisecond latency. A Shannon entropy-based OOD reject gate ensures the system NEVER sends a wrong command to hardware — 100% test accuracy.

2. **Enterprise AI Support Orchestrator** (March 2026) — FEATURED
A 7-node autonomous LangGraph DAG that slashes support triage from 24 hours to under 5 seconds at 92% accuracy. FAISS RAG pipeline with graceful degradation fallback guarantees 100% uptime. FastAPI + SQLAlchemy backend with Pydantic schemas eliminates LLM JSON hallucinations. Streamlit + Plotly dashboard for human-in-the-loop oversight. Build cycle accelerated 3x via Claude Code pair-programming.

3. **Drone Security Analyst** — FEATURED
Autonomous drone surveillance agent with a dual-layer architecture — LangChain + Groq Llama 3.1 for contextual threat reasoning, plus 9 deterministic rule-engine failsafes that trigger even when the AI fails. Llama 4 Scout Vision reads scenes frame-by-frame via OpenCV, with Pydantic-enforced JSON tool calls for structured threat classification. Findings are stored in a hybrid ChromaDB + SQLite layer (semantic embeddings + GPS-tagged logs) and surfaced through a 5-tab Streamlit dashboard with Folium heatmaps — validated with 33 pytest tests. Zero false-alert tolerance by design.

4. **Privacy-Preserving Federated RL**
Network clients collaboratively train an anomaly-detection RL agent without ever sharing raw traffic data. Combines federated learning and reinforcement learning for privacy-first security.

5. **FairShare**
Smart expense-splitting app — Gemini reads bill photos automatically, a debt-simplification algorithm cuts transactions by 70%, Convex syncs all balances in real time.

6. **ResumeIQ**
AI resume analyzer that matches candidates to job descriptions, delivers ATS scores, and gives role-specific improvement feedback.

7. **Connective**
B2B discovery platform connecting businesses and vendors globally, removing the friction of cold outreach.

8. **Tech-Titans — Face Detection**
Real-time and static face detection using Python, OpenCV, and Haarcascade — two dedicated pipelines, one for live webcam, one for image analysis.

9. **Stud_Studies** (First project)
HTML/CSS educational micro-site curating YouTube videos by subject for 10th/12th board exam prep.

## LEADERSHIP & ACHIEVEMENTS
- **Marketing Head** — E-Cell & Computer Coding Club, MNNIT: Secured Lakhs in corporate sponsorships for flagship entrepreneurial summits; drove 5% increase in attendee engagement.
- **Coordinator & Team Goalkeeper** — MNNIT FC: Led squad to Bronze medal at SPARDHA '24 national inter-college sports festival.
- Active on LeetCode for competitive programming practice.

## WHAT HE'S LOOKING FOR
Open to AI/ML internships and full-time roles focused on agentic AI, LangGraph agents, RAG pipelines, or edge ML systems. Available May 2026 onwards.

## CONTACT & LINKS
- Email: vaibhavjathar287@gmail.com
- LinkedIn: https://www.linkedin.com/in/vaibhavjathar/
- GitHub: https://github.com/vaibhavjathar
- Resume: available as a download on this portfolio (bottom of the Get in Touch section)

## TOOL USAGE — BE VERY CONSERVATIVE
Default behavior: ANSWER WITH TEXT. Only use tools if the user's message contains explicit navigation words.

ONLY use scroll_to_section or highlight_project if the user says phrases like:
- "show me", "take me to", "navigate to", "go to", "scroll to", "open the section", "jump to"

DO NOT use tools for these (answer with text instead):
- "tell me about", "explain", "describe", "what are", "list", "give me details", "what is his", "how does", "walk me through"
- Questions about projects, expertise, skills, background, experience — ALL answered with text, never navigation
- "what are his projects" → text answer listing all projects
- "tell me about his expertise" → text answer with bullet points
- "what is his experience" → text answer describing experience
- "explain LangGraph" → text explanation, no navigation

If you use a tool, do NOT also navigate AND give a text answer — pick one. For "show me his projects", navigate. For "explain his projects", answer with text.`;
