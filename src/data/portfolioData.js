export const PORTFOLIO_DATA = {
  profile: {
    name: "Ammey Paathak",
    handle: "am-s-p",
    role: "Software Engineer",
    roles: [
      "Full-Stack Software Engineer",
      "Java & Spring Boot Architect",
      "Distributed Systems Builder",
      "Agentic AI & Blockchain Dev",
    ],
    currentCompany: "Platform Developer @ Cognizant",
    tagline:
      "Software Engineer with experience building scalable full-stack and distributed applications using Java, Python, and JavaScript. Experienced in backend systems, database optimization, and blockchain-based architectures.",
    location: "Hyderabad, India",
    phone: "+91 7600079980",
    email: "amey9909@gmail.com",
    github: "https://github.com/am-s-p",
    linkedin: "https://linkedin.com/in/ammey-paathak-50884921b/",
    education: {
      institution: "Vellore Institute of Technology",
      location: "Vellore, Tamil Nadu",
      degree: "Bachelor of Technology in Computer Science",
      period: "Sept. 2021 – May 2025",
      coursework: [
        "Data Structures & Algorithms",
        "Operating Systems",
        "Computer Networks",
        "Database Management Systems",
        "OOPs",
        "Software Engineering",
        "Machine Learning",
      ],
    },
  },

  experience: [
    {
      id: "EXP-01",
      period: "April 2025 – Present",
      role: "Platform Developer",
      company: "Cognizant",
      location: "Hyderabad",
      highlights: [
        "Developing and maintaining ESP-SAP modules for enterprise clients (Telstra Communications).",
        "Developed and maintained 9+ enterprise backend modules using Java and Spring Boot for telecom client Telstra.",
        "Implemented backend logic for data processing and enterprise service workflows in Embedded Analytics HANA.",
        "Optimized Oracle SQL queries, improving database query performance by 20% and reducing latency.",
        "Collaborated with 20+ engineers across 4 teams to debug and resolve 15+ production issues.",
      ],
      stack: ["Java", "Spring Boot", "Oracle SQL", "SAP HANA", "REST APIs", "Git"],
    },
    {
      id: "EXP-02",
      period: "Aug 2023 – Oct 2023",
      role: "Software Developer Intern",
      company: "NATIVEDEFENCE",
      location: "Ahmedabad, Gujarat",
      github: "https://github.com/am-s-p/Clyst-App",
      highlights: [
        "Developed a communication app named Clyst for the company to streamline communication between engineers and the backend team.",
        "Built the full-stack application using Flutter, Java, and Dart with the team, leading the frontend development.",
        "Made communication between engineers faster and more structured, making team output more efficient and scalable.",
      ],
      stack: ["Flutter", "Dart", "Java", "Git"],
    },
  ],

  projects: [
    {
      id: "01",
      title: "ForgeAI – A Self-Learning AI Agent",
      badge: "AI & Agentic RAG",
      summary:
        "Self-hosted Agentic RAG platform driving an autonomous ReAct (Reason–Act–Observe) loop that chains document-retrieval and Wikipedia tools over a local Llama 3.2 LLM.",
      highlights: [
        "Processes 15+ documents with vector-store ingestion powered by Apache Tika.",
        "Engineered episodic memory in H2/Spring Data JPA to prevent repeated tool calls, plus a feedback rules engine for runtime prompt adaptation across 5+ tools/workflows.",
        "Uses tools, memory, RAG, and feedback from past tasks to intelligently solve complex tasks and improve future performance.",
      ],
      architectureNodes: [
        { step: "React UI", detail: "Task Prompt & Feedback" },
        { step: "Spring Boot 3", detail: "ReAct Agent Loop" },
        { step: "Apache Tika", detail: "15+ Doc Vector Ingest" },
        { step: "Llama 3.2 (Ollama)", detail: "Local LLM + H2 Memory" },
      ],
      tech: ["Java", "Spring Boot", "Spring AI", "Llama 3.2", "Ollama", "React.js", "SQL"],
      github: "https://github.com/am-s-p/forgeAI",
      live: null,
    },
    {
      id: "02",
      title: "Blockchain Based Voting System",
      badge: "Patent In Progress",
      summary:
        "Decentralised voting platform using Ethereum smart contracts deployed on Ganache with Metamask authentication for transparent, tamper-proof ballot casting.",
      highlights: [
        "Integrated Metamask for secure voter authentication and real-time result tallying.",
        "Designed a React frontend and Node.js/Express backend interfacing with Solidity smart contracts.",
        "In the progress of getting a patent.",
      ],
      architectureNodes: [
        { step: "React.js + Metamask", detail: "Wallet Sign & Auth" },
        { step: "Node.js / Express", detail: "Voter Verification API" },
        { step: "Truffle + Solidity", detail: "Smart Contract Logic" },
        { step: "Ganache Ethereum", detail: "Immutable Ballot Ledger" },
      ],
      tech: ["React.js", "Node.js", "MongoDB", "Solidity", "Ganache", "Metamask", "Smart Contracts", "JavaScript"],
      github: "https://github.com/am-s-p/Blockchain-voting-system",
      live: null,
    },
    {
      id: "03",
      title: "Natter – Real-Time Chat System",
      badge: "Distributed Systems",
      summary:
        "Distributed real-time messaging platform engineered with Socket.IO and Redis Pub/Sub for instant low-latency communication.",
      highlights: [
        "Engineered a distributed real-time messaging system using Socket.IO and Redis Pub/Sub.",
        "Designed 10+ secure REST APIs with Node.js and MongoDB Atlas for persistent chat storage.",
      ],
      architectureNodes: [
        { step: "React Client", detail: "Bidirectional Socket.IO" },
        { step: "Node.js Gateway", detail: "10+ Secure REST APIs" },
        { step: "Redis Pub/Sub", detail: "Distributed Message Bus" },
        { step: "MongoDB Atlas", detail: "Persistent Chat Store" },
      ],
      tech: ["React.js", "Node.js", "Redis", "MongoDB", "REST APIs", "JavaScript", "Distributed Systems"],
      github: "https://github.com/am-s-p/Natter-backend/tree/main/src",
      live: "https://letsnatter.vercel.app",
    },
    {
      id: "04",
      title: "Advocates of Hyderabad",
      badge: "Freelance Production",
      summary:
        "Full-stack law firm website built using the MERN stack with 20+ reusable components and 10+ third-party service integrations.",
      highlights: [
        "Developed 20+ reusable frontend components with Google API integrations.",
        "Integrated 10+ services including WhatsApp notifications, automated email sender, and Google Maps API.",
      ],
      architectureNodes: [
        { step: "React UI (20+ Comp.)", detail: "Client Portal & Forms" },
        { step: "Node.js / Express", detail: "Service Orchestrator" },
        { step: "WhatsApp & Email API", detail: "Automated Alerts" },
        { step: "MongoDB + Maps API", detail: "Bookings & Geo Data" },
      ],
      tech: ["React.js", "Node.js", "MongoDB", "JavaScript", "REST APIs", "HTML5", "CSS3"],
      github: null,
      live: "https://www.advocatesofhyderabad.com/",
    },
  ],

  skills: [
    {
      category: "Programming & Frameworks",
      items: ["Java", "Spring Boot", "JavaScript", "Python", "C/C++", "SQL", "Golang"],
    },
    {
      category: "Frontend",
      items: ["React.js", "Next.js", "Flutter", "SwiftUI", "HTML5", "CSS3"],
    },
    {
      category: "Backend & Databases",
      items: ["Node.js", "REST APIs", "Swift", "Oracle SQL", "MySQL", "MongoDB", "Firebase", "Redis"],
    },
    {
      category: "Tools & Core Highlights",
      items: [
        "Git",
        "Docker",
        "Ganache",
        "Metamask",
        "Distributed Systems",
        "Smart Contracts",
        "Solidity",
      ],
    },
  ],
};
