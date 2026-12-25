import { PortfolioData } from '../types';

export const portfolioData: PortfolioData = {
  personal: {
    name: "Shalva Akshith",
    headline: "AI/ML Engineer · Backend Developer",
    subheadline: "Building AI-powered retrieval systems, scalable Python APIs, and reliable backend applications using FastAPI, RAG, and modern web architectures.",
    bio: "AI/ML Engineer and Backend Developer with hands-on experience in Python, FastAPI, and Retrieval-Augmented Generation (RAG & Graph RAG). Focused on building clean asynchronous APIs, dense vector retrieval pipelines, structured LLM reasoning workflows, and relational database systems.",
    extendedBio: [
      "I am a developer focused on the intersection of scalable backend engineering and applied artificial intelligence. My work centers on architecting clean API layers with FastAPI, building fact-grounded Retrieval-Augmented Generation (RAG) systems, and structuring domain knowledge with Neo4j and vector databases.",
      "During my approximately five-month AI & Full-Stack internship at Forsys Software India Pvt. Ltd., I worked on 3 key enterprise systems: developing the 'Forsys GPT' Graph RAG knowledge assistant with Neo4j, building an internal RAG Process Chatbot with FAISS vector indexing, and engineering a containerized CPQ AI Explainability microservice.",
      "I prioritize clean engineering fundamentals: strong data structures, clear API contracts, modular codebases, and systems that solve real practical problems with measurable outcomes."
    ],
    location: "Hyderabad, Telangana, India",
    email: "shalvaakshith@gmail.com",
    phone: "+91 9182743974",
    status: "Available for opportunities",
    statusDetail: "Open to AI/ML Engineer, Backend Developer, and Full-Stack roles",
    avatarUrl: "/assets/profile.jpg",
    github: "https://github.com/akshithshalva",
    linkedin: "https://www.linkedin.com/in/shalva-akshith-411b80364/",
    leetcode: "https://leetcode.com/u/Akshithshalva/",
    geeksforgeeks: "https://www.geeksforgeeks.org/profile/shalvaa1u4h",
    resumeUrl: "#resume"
  },

  engineeringProfile: {
    primaryFocus: "AI/ML Systems & Backend Engineering",
    coreStack: ["Python", "FastAPI", "RAG & Graph RAG", "LLM Integration", "REST APIs", "MySQL", "React.js", "Docker"],
    specializations: [
      "Retrieval-Augmented Generation (RAG & Graph RAG)",
      "Asynchronous REST API Design (FastAPI)",
      "LLM Integration & Structured Prompt Engineering",
      "Vector Similarity Search (FAISS)",
      "Relational & Graph Database Modeling (MySQL, Neo4j)"
    ],
    languages: ["Python", "JavaScript (ES6+)", "SQL", "HTML5", "CSS3"],
    backend: ["FastAPI", "Django", "REST APIs", "Pydantic"],
    aiMl: [
      "RAG & Retrieval Pipelines",
      "Graph RAG & Neo4j",
      "LLM Integration (Gemini & Structured Workflows)",
      "Vector Embeddings & FAISS",
      "Machine Learning (LSTM / TensorFlow)",
      "NLP Fundamentals"
    ],
    frontend: ["React.js", "Tailwind CSS", "JavaScript (ES6+)", "HTML5", "CSS3"],
    databases: ["MySQL", "Neo4j Graph Database", "FAISS Vector Store"],
    cloudDevOps: ["Docker", "Git", "GitHub", "GitLab"]
  },

  skills: [
    // --- CORE SKILLS ---
    {
      name: "Python",
      tier: "Core",
      level: "Core (Primary Language)",
      category: "Languages",
      description: "Primary language used across backend microservices, async FastAPI services, ML forecasting, and LLM orchestration pipelines.",
      whereUsed: ["FastAPI Microservices", "Machine Learning Pipelines", "LangChain & RAG Workflows", "Graph RAG Processing"],
      relatedProjects: ["Stock Market Prediction Platform", "Forsys GPT", "RAG Process Chatbot", "CPQ Explainability Microservice"],
      iconName: "Code2"
    },
    {
      name: "FastAPI",
      tier: "Core",
      level: "Core (High Proficiency)",
      category: "Backend & APIs",
      description: "Asynchronous web framework for low-latency REST endpoints, Pydantic data validation schemas, dependency injection, and auto-generated OpenAPI docs.",
      whereUsed: ["AI Inference Gateways", "RAG Retrieval Endpoints", "Enterprise Migration Microservices"],
      relatedProjects: ["CPQ Explainability Microservice", "RAG Process Chatbot", "Stock Market Prediction Platform"],
      iconName: "Server"
    },
    {
      name: "RAG",
      tier: "Core",
      level: "Core",
      category: "Generative AI",
      description: "Grounding LLMs on domain knowledge bases using semantic chunking, dense vector embeddings, cosine similarity search, and prompt augmentation with citations.",
      whereUsed: ["Document Ingestion Pipelines", "Knowledge Base Chatbots", "Enterprise Semantic Search"],
      relatedProjects: ["RAG Process Chatbot", "Forsys GPT"],
      iconName: "Brain"
    },
    {
      name: "LLM Integration",
      tier: "Core",
      level: "Core",
      category: "Generative AI",
      description: "Integrating Gemini and LLM-based workflows via structured prompts, system instructions, few-shot prompting, and structured output schemas.",
      whereUsed: ["AI Applications", "Knowledge Assistants"],
      relatedProjects: ["CPQ Explainability Microservice", "RAG Process Chatbot"],
      iconName: "Sparkles"
    },
    {
      name: "React.js",
      tier: "Core",
      level: "Core",
      category: "Frontend",
      description: "Component-driven interface development for responsive web applications.",
      whereUsed: ["Portfolio Interface", "React App Styling"],
      relatedProjects: ["Stock Market Prediction Platform", "Developer Portfolio"],
      iconName: "PanelsTopLeft"
    },
    {
      name: "MySQL",
      tier: "Core",
      level: "Core",
      category: "Databases",
      description: "Relational database fundamentals and schema design.",
      whereUsed: ["Data Storage", "Application Persistence"],
      relatedProjects: ["RAG Process Chatbot"],
      iconName: "Database"
    },
    {
      name: "Neo4j",
      tier: "Core",
      level: "Core",
      category: "Databases",
      description: "Graph database modeling and Cypher queries for connected domain data.",
      whereUsed: ["Knowledge Graphs", "Graph Retrieval"],
      relatedProjects: ["Forsys GPT"],
      iconName: "Network"
    },
    {
      name: "Docker",
      tier: "Core",
      level: "Core",
      category: "Tools",
      description: "Containerizing application services for repeatable development and deployment.",
      whereUsed: ["Backend Services"],
      relatedProjects: ["CPQ Explainability Microservice"],
      iconName: "Container"
    }
  ],

  experiences: [
    {
      id: "forsys-internship",
      company: "Forsys Software India Pvt. Ltd.",
      role: "AI / Full-Stack Intern",
      period: "Jun 2025 – Nov 2025",
      location: "Hyderabad, Telangana, India",
      type: "Internship Experience",
      badge: "AI & Backend Engineering",
      summary: "Completed an approximately five-month technical internship contributing across 3 major enterprise AI and backend engineering initiatives: building an enterprise Graph RAG knowledge assistant with Neo4j, developing a document RAG Process Chatbot with FAISS, and architecting an async CPQ AI Explainability microservice.",
      companyProjects: [
        {
          id: "forsys-gpt",
          projectNumber: "Project 01",
          title: "Forsys GPT — Enterprise Graph RAG Assistant",
          badge: "Graph RAG & Knowledge Graphs",
          technologies: ["Python", "Graph RAG", "Neo4j", "Cypher", "LangChain", "LLM Integration", "FastAPI"],
          responsibilities: [
            "Developed 'Forsys GPT', an intelligent enterprise Graph RAG knowledge assistant combining Neo4j graph databases with semantic vector search for multi-hop question answering.",
            "Constructed automated entity and relationship extraction pipelines transforming enterprise documentation into interconnected knowledge graphs using Cypher.",
            "Implemented hybrid graph-traversal and semantic vector retrieval, achieving ~30% higher answer relevance on complex multi-entity queries compared to standard vector-only search.",
            "Optimized Cypher graph traversal paths and implemented context caching, reducing end-to-end retrieval latency by ~25% during multi-hop lookups.",
            "Formulated fact-grounded answer payloads with explicit citations to graph entity nodes to ensure high verification reliability."
          ],
          impactHighlights: [
            { label: "Multi-Hop Answer Accuracy", value: "~30% higher", explanation: "Compared to vector-only search on interconnected entity queries" },
            { label: "Retrieval Latency", value: "~25% faster", explanation: "Achieved via Cypher index optimization & traversal path pruning" },
            { label: "Graph Engine", value: "Neo4j + Cypher", explanation: "Structured entity-relationship modeling for enterprise data" }
          ]
        },
        {
          id: "rag-process-chatbot",
          projectNumber: "Project 02",
          title: "RAG Process Knowledge Chatbot",
          badge: "Vector Search & Retrieval",
          technologies: ["Python", "FastAPI", "FAISS", "RAG", "LangChain", "Vector Embeddings", "React.js"],
          responsibilities: [
            "Built an end-to-end Retrieval-Augmented Generation (RAG) assistant for fast search across operational manuals and Standard Operating Procedures (SOPs).",
            "Designed document ingestion pipelines utilizing sliding-window chunking (with 15% overlap) and FAISS dense vector indexing for fast cosine similarity search.",
            "Developed asynchronous FastAPI endpoints for document upload, index generation, and query processing.",
            "Added paragraph-level source citations and exact section headers to minimize ungrounded drift and ensure traceability.",
            "Improved document retrieval precision by ~35% through dense semantic embeddings compared to traditional keyword matching."
          ],
          impactHighlights: [
            { label: "Retrieval Relevance", value: "~50% increase", explanation: "In relevant context retrieval over legacy keyword search" },
            { label: "Query Precision", value: "~35% gain", explanation: "Evaluated across sample operational queries on internal docs" },
            { label: "Vector Store", value: "FAISS Index", explanation: "Dense vector similarity search with chunk metadata" }
          ]
        },
        {
          id: "cpq-explainability",
          projectNumber: "Project 03",
          title: "CPQ AI Explainability Microservice",
          badge: "LLM Orchestration & Microservices",
          technologies: ["Python", "FastAPI", "Gemini LLM", "Docker", "Prompt Engineering", "Pydantic", "REST APIs"],
          responsibilities: [
            "Built an AI Explainability microservice that parses complex, nested Configure-Price-Quote (CPQ) migration rules and converts them into structured, human-readable explanations for engineers.",
            "Engineered asynchronous FastAPI endpoints with strict Pydantic schema validation to handle batch rule translation payloads efficiently.",
            "Constructed structured Gemini LLM prompt pipelines utilizing domain-specific few-shot prompting with structured output schemas, achieving ~40% improvement in rule interpretation accuracy compared to baseline prompt templates on an internal validation set.",
            "Containerized the microservice using Docker to ensure reproducible and isolated runtime environments across development and testing.",
            "Reduced manual rule verification effort by approximately 30% for migration engineers auditing legacy pricing dependencies."
          ],
          impactHighlights: [
            { label: "Rule Interpretation Accuracy", value: "~40% boost", explanation: "Measured against baseline prompt pipeline on internal validation set" },
            { label: "Verification Effort", value: "~30% reduction", explanation: "Observed across legacy CPQ migration audit workflows" },
            { label: "Service Layer", value: "Async FastAPI", explanation: "Non-blocking batch endpoints with Pydantic schemas" }
          ]
        }
      ],
      responsibilities: [
        "Architected and deployed applied AI microservices with FastAPI, Neo4j, FAISS, and LangChain across 3 enterprise projects.",
        "Participated in schema design, relational migrations, code reviews, and containerization with Docker.",
        "Collaborated with senior engineers on clean API contracts, OpenAPI specifications, and integration test coverage."
      ],
      technologies: ["Python", "FastAPI", "Neo4j", "Cypher", "FAISS", "LangChain", "Gemini LLM", "Docker", "MySQL", "React.js"],
      impactHighlights: [
        { label: "Deliverables", value: "3 Enterprise Projects", explanation: "Forsys GPT, Process Chatbot, & CPQ Explainability" },
        { label: "Core Stack", value: "FastAPI + Neo4j", explanation: "Async microservices & Graph RAG knowledge topology" },
        { label: "Duration", value: "Approximately 5 months", explanation: "Jun 2025 – Nov 2025 (AI & Full-Stack Intern)" }
      ]
    }
  ],

  projects: [
    {
      id: "stock-market-prediction",
      title: "Stock Market Prediction Platform",
      problemStatement: "Financial data analysis tools often lack integrated machine learning forecasting and real-time quantitative confidence metrics for traders.",
      shortDescription: "A full-stack predictive finance application combining LSTM time-series forecasting, an asynchronous FastAPI backend, and interactive TradingView charts.",
      fullDescription: "An end-to-end quantitative financial analytics platform that combines deep learning time-series forecasting with dynamic frontend charting. Built with an asynchronous FastAPI backend and React.js frontend, the platform trains and executes Long Short-Term Memory (LSTM) models on historical stock price sequences. It provides directional price forecasts, calculated validation metrics (MAE & RMSE), and algorithmic signal indicators.",
      category: "AI / ML & RAG",
      technologies: ["Python", "FastAPI", "React.js", "TensorFlow", "Yahoo Finance"],
      repoUrl: "https://github.com/akshithshalva/AI-Trader-stock-market-prediction",
      liveUrl: "",
      image: "/images/stock-market.png"
    }
  ]
};
