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
      iconName: "Zap"
    },
    {
      name: "RAG & Retrieval Pipelines",
      tier: "Core",
      level: "Core (High Proficiency)",
      category: "AI / Machine Learning",
      description: "Grounding LLMs on domain knowledge bases using semantic chunking, dense vector embeddings, cosine similarity search, and prompt augmentation with citations.",
      whereUsed: ["Document Ingestion Pipelines", "Knowledge Base Chatbots", "Enterprise Semantic Search"],
      relatedProjects: ["RAG Process Chatbot", "Forsys GPT"],
      iconName: "Cpu"
    },
    {
      name: "REST APIs",
      tier: "Core",
      level: "Core (High Proficiency)",
      category: "Backend & APIs",
      description: "Designing clean, stateless HTTP API endpoints with clear status codes, error handling, rate limiting, and structured JSON contracts.",
      whereUsed: ["Microservice Communications", "Frontend-Backend Contracts", "Enterprise Integrations"],
      relatedProjects: ["CPQ Explainability Microservice", "Stock Market Prediction Platform", "Airline Management System"],
      iconName: "Network"
    },
    {
      name: "SQL & MySQL",
      tier: "Core",
      level: "Core (High Proficiency)",
      category: "Databases",
      description: "Relational database schema normalization (3NF), ACID transactional integrity, foreign key constraints, composite indexing, and query optimization.",
      whereUsed: ["Transactional Storage", "Passenger Booking Records", "Normalized Relational Tables"],
      relatedProjects: ["Airline Management System"],
      iconName: "HardDrive"
    },
    {
      name: "LLM Integration",
      tier: "Core",
      level: "Core (High Proficiency)",
      category: "AI / Machine Learning",
      description: "Integrating Gemini and LLM-based workflows via structured prompts, system instructions, few-shot prompting, and structured output schemas.",
      whereUsed: ["CPQ Rule Explainability", "Graph RAG Answer Synthesis"],
      relatedProjects: ["CPQ Explainability Microservice", "Forsys GPT"],
      iconName: "Bot"
    },

    // --- STRONG SKILLS ---
    {
      name: "Neo4j & Graph RAG",
      tier: "Strong",
      level: "Strong (Hands-on)",
      category: "AI / Machine Learning",
      description: "Knowledge graph modeling using Neo4j and Cypher query language to capture multi-hop entity relationships and augment RAG context with structured topology.",
      whereUsed: ["Enterprise Knowledge Graphs", "Entity-Relationship Mapping", "Graph RAG Queries"],
      relatedProjects: ["Forsys GPT"],
      iconName: "Share2"
    },
    {
      name: "React.js",
      tier: "Strong",
      level: "Strong (Hands-on)",
      category: "Frontend / Web Development",
      description: "Component-driven frontend architecture, hooks-based state management, API integration, and interactive TradingView chart integration.",
      whereUsed: ["Stock Market TradingView UI", "Process Chatbot Web Interface"],
      relatedProjects: ["Stock Market Prediction Platform", "RAG Process Chatbot"],
      iconName: "FileCode"
    },
    {
      name: "LangChain",
      tier: "Strong",
      level: "Strong (Hands-on)",
      category: "AI / Machine Learning",
      description: "Chaining prompt templates, document loaders, text splitters, vector store retrievers, and structured output parsers.",
      whereUsed: ["Retrieval Chains", "Document Loaders", "Context Formatting"],
      relatedProjects: ["RAG Process Chatbot", "Forsys GPT"],
      iconName: "Workflow"
    },
    {
      name: "FAISS",
      tier: "Strong",
      level: "Strong (Hands-on)",
      category: "AI / Machine Learning",
      description: "Dense vector similarity indexing, inverted file indexing (IVF), and nearest-neighbor search for fast semantic document retrieval.",
      whereUsed: ["Local Vector Indices", "High-Speed Document Retrieval", "Semantic Search Embeddings"],
      relatedProjects: ["RAG Process Chatbot"],
      iconName: "Database"
    },
    {
      name: "Docker",
      tier: "Strong",
      level: "Strong (Hands-on)",
      category: "DevOps & Tools",
      description: "Containerizing FastAPI services, creating multi-stage Dockerfiles, managing isolated runtime dependencies, and ensuring reproducible deployment builds.",
      whereUsed: ["Microservice Packaging", "Containerized Ingestion Pipelines"],
      relatedProjects: ["CPQ Explainability Microservice"],
      iconName: "Box"
    },
    {
      name: "Django",
      tier: "Strong",
      level: "Strong (Hands-on)",
      category: "Backend & APIs",
      description: "Full-featured web framework utilizing Django ORM, authentication systems, administrative dashboards, and transactional locking.",
      whereUsed: ["Relational Database Management", "CRUD Architectures", "Session Management"],
      relatedProjects: ["Airline Management System"],
      iconName: "Server"
    },

    // --- FAMILIAR / SUPPORTING SKILLS ---
    {
      name: "Machine Learning (LSTM / TensorFlow)",
      tier: "Familiar",
      level: "Familiar (Applied in Project)",
      category: "AI / Machine Learning",
      description: "Sequential time-series forecasting with Long Short-Term Memory (LSTM) neural networks, data scaling (MinMaxScaler), and evaluation via MAE/RMSE.",
      whereUsed: ["Stock Price Trend Forecasting", "Sequence-to-Sequence Modeling"],
      relatedProjects: ["Stock Market Prediction Platform"],
      iconName: "Layers"
    },
    {
      name: "NLP Fundamentals",
      tier: "Familiar",
      level: "Familiar (Applied in Projects)",
      category: "AI / Machine Learning",
      description: "Text preprocessing, tokenization, semantic embeddings, named entity extraction, and similarity metrics.",
      whereUsed: ["Rule Parsing", "Semantic Query Interpretation", "Document Chunking"],
      relatedProjects: ["CPQ Explainability Microservice", "Forsys GPT"],
      iconName: "Sparkles"
    },
    {
      name: "JavaScript (ES6+)",
      tier: "Familiar",
      level: "Familiar (Frontend Logic)",
      category: "Languages",
      description: "Modern asynchronous JavaScript, fetch/Axios API communication, DOM events, and client-side data binding.",
      whereUsed: ["React Components", "Interactive Charts", "Frontend State Handling"],
      relatedProjects: ["Stock Market Prediction Platform", "Airline Management System"],
      iconName: "FileCode"
    },
    {
      name: "Tailwind CSS",
      tier: "Familiar",
      level: "Familiar (UI Styling)",
      category: "Frontend / Web Development",
      description: "Utility-first CSS styling, responsive grid and flexbox layouts, accessible color contrast, and dark mode interface design.",
      whereUsed: ["Portfolio Interface", "React App Styling"],
      relatedProjects: ["Stock Market Prediction Platform", "Developer Portfolio"],
      iconName: "Palette"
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
      technologies: ["FastAPI", "React.js", "Python", "LSTM", "TensorFlow", "Scikit-Learn", "TradingView Charts", "Tailwind CSS"],
      keyFeatures: [
        "LSTM Time-Series Forecasting: Neural network trained on sequential historical price windows to predict directional trends.",
        "Quantitative Validation: Calculates live Mean Absolute Error (MAE) and Root Mean Squared Error (RMSE) against baseline holdout data.",
        "TradingView Chart Integration: Embedded interactive candlestick charts featuring technical volume overlays and responsive zoom.",
        "Algorithmic Indicator Signals: Displays model predictions alongside quantitative confidence bands.",
        "Asynchronous FastAPI Service: Fast non-blocking endpoints for data pre-processing and model inference."
      ],
      structuredStory: {
        problem: "Financial decision-makers require accessible forecasting models backed by quantitative error metrics rather than black-box guesses.",
        built: "Full-stack time-series forecasting web app combining an async FastAPI backend, TensorFlow LSTM model, and interactive React/TradingView UI.",
        myContribution: "Built data pre-processing pipelines (MinMaxScaler sliding windows), trained multi-layer LSTM model with dropout regularization, and engineered FastAPI async inference routes.",
        result: "Implemented sub-second inference responses and evaluated model performance using MAE and RMSE on historical datasets."
      },
      architectureOverview: "Client UI requests forecast data from FastAPI gateway -> Backend normalizes historical OHLCV feeds into sliding windows -> LSTM inference pipeline predicts price vectors -> Server returns predictions with MAE/RMSE to TradingView UI charts.",
      architectureNodes: [
        {
          id: "node-frontend",
          title: "React.js Frontend",
          subtitle: "Interactive Charting UI",
          technology: "React + Tailwind CSS",
          purpose: "Renders interactive market charts, metric badges, and time-frame selectors.",
          details: "Handles state management, dynamic TradingView canvas rendering, and responsive controls."
        },
        {
          id: "node-api",
          title: "FastAPI Gateway",
          subtitle: "Async REST API Layer",
          technology: "FastAPI + Pydantic",
          purpose: "Manages endpoint routing, input validation, and asynchronous model request batching.",
          details: "Non-blocking event loop provides fast response times for cached prediction frames."
        },
        {
          id: "node-pipeline",
          title: "Feature Preprocessor",
          subtitle: "Data Scaling & Sequencing",
          technology: "NumPy / Pandas",
          purpose: "Converts raw OHLCV prices into normalized sequential sliding windows (lookback frames).",
          details: "Applies MinMax scaling and temporal feature alignment required by LSTM input tensors."
        },
        {
          id: "node-model",
          title: "LSTM Inference Engine",
          subtitle: "Sequential Neural Model",
          technology: "TensorFlow / Keras",
          purpose: "Forecasts next-step price trajectories and generates confidence distributions.",
          details: "Multi-layer LSTM architecture with dropout regularization to mitigate overfitting on noisy market data."
        },
        {
          id: "node-metrics",
          title: "Metrics & Evaluation",
          subtitle: "Error & Signal Engine",
          technology: "Scikit-Learn",
          purpose: "Calculates MAE & RMSE validation metrics and displays quantitative accuracy indicators.",
          details: "Provides transparent error boundaries displayed directly on the prediction interface."
        }
      ],
      engineeringChallenges: [
        "Mitigating Time-Series Overfitting: Applied rolling-window cross validation and dynamic dropout layers to prevent neural network overfitting on noisy market fluctuations.",
        "Low-Latency Frontend Rendering: Optimized TradingView chart series updates with React memoization, preventing UI frame drops during multi-ticker queries."
      ],
      resultsAndMetrics: [
        "Evaluated model accuracy against baseline benchmarks using standardized MAE and RMSE metrics.",
        "Implemented sub-second inference responses on historical datasets.",
        "Clean full-stack integration connecting React to Python async inference."
      ],
      impactHighlights: [
        { label: "Inference Latency", value: "Sub-Second", explanation: "Fast non-blocking responses via FastAPI async routes" },
        { label: "Model Validation", value: "MAE & RMSE", explanation: "Calculated error metrics against historical test splits" }
      ],
      projectType: "personal",
      projectBadge: "Personal Project · Open Source",
      githubUrl: "https://github.com/akshithshalva/AI-Trader-stock-market-prediction",
      liveDemoUrl: "",
      isFeatured: true,
      colorAccent: "cyan"
    },
    {
      id: "airline-management-system",
      title: "Airline Management & Flight Reservation Platform",
      problemStatement: "Flight booking systems require strict transactional consistency, seat reservation concurrency control, and normalized relational schemas.",
      shortDescription: "A web-based flight scheduling, seat reservation, and passenger management system built with Django and MySQL.",
      fullDescription: "A transactional airline operations and booking portal engineered with Django and MySQL. Designed to handle passenger scheduling, seat inventory management, dynamic route queries, and administrative flight dispatching. Emphasizes clean relational schema normalization (3NF), database query indexing, and atomic transaction handling to avoid double-booking conflicts.",
      category: "Backend & Distributed",
      technologies: ["Django", "MySQL", "Python", "REST APIs", "HTML5/CSS3", "JavaScript"],
      keyFeatures: [
        "Flight Scheduling & Dispatch: Dynamic schedule generation with departure, arrival, gate assignment, and status updates.",
        "Seat Reservation Engine: Interactive seat matrix with transactional locking to prevent double-booking conflicts.",
        "Passenger Management Portal: Booking histories, e-ticket generation, and check-in workflows.",
        "Normalized Relational Schema: 3NF normalized MySQL database with foreign key integrity and compound query indexing.",
        "Administrative Control Dashboard: Role-based permissions for flight operations managers and gate agents."
      ],
      structuredStory: {
        problem: "Simultaneous seat booking requests can cause race conditions and double-booking if not handled with strict database transactions.",
        built: "A transactional flight booking and operations management web app built on Django MVC architecture and MySQL.",
        myContribution: "Engineered the normalized MySQL schema (3NF), implemented row-level locks (`select_for_update`) during seat checkout, and built dynamic flight schedule queries.",
        result: "Prevented seat collisions during simulated concurrent booking tests using row-level database locking."
      },
      architectureOverview: "Client Web Interface -> Django URL Router -> Views & Controller Logic -> Django ORM -> Normalized MySQL Database with ACID Transactions.",
      architectureNodes: [
        {
          id: "node-ui",
          title: "Passenger Portal",
          subtitle: "Interactive Booking UI",
          technology: "Django Templates & JS",
          purpose: "Provides intuitive search for flights, seat selection, and e-ticket generation.",
          details: "Form validation safeguards against incomplete passenger credentials before dispatch."
        },
        {
          id: "node-backend",
          title: "Django Application Core",
          subtitle: "MVC Business Logic",
          technology: "Django Core",
          purpose: "Executes business rules, seat availability checks, and booking validation.",
          details: "Modular apps separating authentication, flights, reservations, and reporting."
        },
        {
          id: "node-orm",
          title: "Transaction & ORM Layer",
          subtitle: "Concurrency Control",
          technology: "Django ORM",
          purpose: "Enforces atomic transactions during seat checkout to ensure zero race conditions.",
          details: "Uses `select_for_update` row-level locks during checkout to safeguard seat inventory."
        },
        {
          id: "node-db",
          title: "MySQL Relational DB",
          subtitle: "Normalized Storage",
          technology: "MySQL 8.0",
          purpose: "Persists flights, airports, aircraft, passengers, and ticket records with ACID guarantees.",
          details: "Optimized indexes on departure times, route codes, and passenger IDs for fast filtering."
        }
      ],
      engineeringChallenges: [
        "Concurrency in Seat Selection: Prevented race conditions during simultaneous seat selections using database transactions and row-level locks.",
        "Query Optimization for Flight Searches: Created composite indexes across (origin_id, destination_id, departure_time) to optimize complex routing queries."
      ],
      resultsAndMetrics: [
        "Prevented seat collisions during simulated concurrent booking tests using row-level database locking.",
        "Achieved 100% data integrity with normalized schema design and database foreign key constraints.",
        "Streamlined administrative flight dispatching with role-based dashboard views."
      ],
      impactHighlights: [
        { label: "Concurrency Control", value: "ACID Compliant", explanation: "Row-level select_for_update locking during seat checkout" },
        { label: "Relational Schema", value: "Normalized 3NF", explanation: "Structured relational tables with foreign key constraints" }
      ],
      projectType: "personal",
      projectBadge: "Personal Project · Open Source",
      githubUrl: "https://github.com/akshithshalva/airline",
      liveDemoUrl: "",
      isFeatured: true,
      colorAccent: "amber"
    },
    {
      id: "forsys-gpt-graph-rag",
      title: "Forsys GPT — Enterprise Graph RAG Assistant",
      problemStatement: "Standard vector-only RAG systems struggle with multi-hop reasoning, complex relationship mapping, and interconnected corporate knowledge.",
      shortDescription: "A Graph RAG system combining Neo4j graph database knowledge structures with LLM reasoning for accurate multi-hop answers.",
      fullDescription: "Forsys GPT is an enterprise knowledge assistant architected around the Graph RAG paradigm. Instead of relying solely on vector similarity search, it models enterprise data as entities and relationships inside Neo4j. When a user submits questions requiring multi-step reasoning, the system executes Cypher graph traversals alongside semantic embeddings to construct relationship-aware context for the LLM.",
      category: "AI / ML & RAG",
      technologies: ["Python", "Graph RAG", "Neo4j", "Cypher", "LangChain", "LLM Integration", "FastAPI"],
      keyFeatures: [
        "Graph-Based Context Assembly: Traverses interconnected entity nodes in Neo4j to retrieve context across multi-hop domains.",
        "Automated Knowledge Graph Construction: Ingestion pipeline that parses documentation into typed entities, edges, and semantic attributes.",
        "Hybrid Search Strategy: Combines Cypher graph query results with semantic vector search for balanced recall and precision.",
        "Traversal Latency Optimization: Pruned Cypher multi-hop query paths with index lookups to reduce response latency.",
        "Auditable Context Attribution: Emits citation graphs illustrating the exact entity relationships used to synthesize answers."
      ],
      structuredStory: {
        problem: "Enterprise documents contained deeply interconnected information (dependencies, org workflows) that standard vector search alone struggled to retrieve across multiple hops.",
        built: "A Graph RAG pipeline integrating Neo4j knowledge graphs, LangChain orchestration, and LLM reasoning.",
        myContribution: "Designed the entity-relationship schema in Neo4j, wrote Cypher traversal algorithms, and implemented hybrid context synthesis combining graph paths with semantic chunks.",
        result: "Improved multi-hop question answering accuracy by ~30% and reduced query latency by ~25% through Cypher traversal optimization."
      },
      architectureOverview: "User Query -> Entity & Intent Parser -> Neo4j Cypher Traversal + Vector Search -> Hybrid Context Fusion -> LLM Reasoning -> Structured Answer with Node Citations.",
      architectureNodes: [
        {
          id: "node-query",
          title: "Query & Entity Extractor",
          subtitle: "Natural Language Ingestion",
          technology: "FastAPI + LangChain",
          purpose: "Deconstructs user queries into core entities, relations, and intent constraints.",
          details: "Identifies query scope and determines whether direct lookup or multi-hop graph traversal is required."
        },
        {
          id: "node-neo4j",
          title: "Neo4j Graph Engine",
          subtitle: "Knowledge Graph Store",
          technology: "Neo4j + Cypher",
          purpose: "Executes relationship traversals across interconnected enterprise data nodes.",
          details: "Maintains relational schema linking documents, departments, and system dependencies."
        },
        {
          id: "node-context",
          title: "Hybrid Context Synthesizer",
          subtitle: "Context Formulation",
          technology: "Python Pipeline",
          purpose: "Merges topological graph paths with dense vector chunks to form comprehensive prompt context.",
          details: "Deduplicates redundant relationships and filters irrelevant context tokens."
        },
        {
          id: "node-llm",
          title: "LLM Reasoning Core",
          subtitle: "Synthesis & Response",
          technology: "LLM Integration",
          purpose: "Synthesizes final answers with explicit citations to graph nodes and source references.",
          details: "Structured output formatting ensures fact-grounded responses."
        }
      ],
      engineeringChallenges: [
        "Resolving Ambiguous Entity Extraction: Implemented fuzzy matching and schema constraints in Cypher to prevent incorrect graph link assertions.",
        "Latency in Deep Traversals: Pruned multi-hop searches to 2-3 degrees of separation with pre-indexed entity hashes, cutting response time by ~25%."
      ],
      resultsAndMetrics: [
        "~30% improvement in answer accuracy over standard baseline vector search on complex multi-entity queries.",
        "~25% reduction in contextual retrieval latency via Cypher graph index optimization.",
        "Successfully structured heterogeneous enterprise data into a queryable knowledge graph."
      ],
      impactHighlights: [
        { label: "Multi-Hop Answer Accuracy", value: "~30% higher", explanation: "Compared to vector-only search on interconnected entity queries" },
        { label: "Retrieval Latency", value: "~25% faster", explanation: "Achieved via Cypher index optimization & traversal path pruning" },
        { label: "Graph Engine", value: "Neo4j + Cypher", explanation: "Structured entity-relationship modeling for enterprise data" }
      ],
      projectType: "internship",
      companyName: "Forsys Software India Pvt. Ltd.",
      projectBadge: "Enterprise Project · Forsys Software",
      liveDemoUrl: "",
      isFeatured: true,
      colorAccent: "emerald"
    },
    {
      id: "rag-process-chatbot",
      title: "RAG Process Knowledge Chatbot",
      problemStatement: "Internal teams spend excessive time manually searching through long PDFs, SOPs, and scattered operational documentation.",
      shortDescription: "A semantic retrieval and question-answering assistant for operational manuals, utilizing FAISS vector indexing and FastAPI.",
      fullDescription: "A Retrieval-Augmented Generation chatbot built for rapid knowledge extraction across operational manuals, policy documents, and process guidelines. Engineered with FastAPI, FAISS dense vector search, and LangChain orchestration, the system indexes documents into semantic chunks and provides accurate answers with exact page and section citations.",
      category: "AI / ML & RAG",
      technologies: ["Python", "FastAPI", "FAISS", "RAG", "LangChain", "Vector Embeddings", "React.js"],
      keyFeatures: [
        "Document Ingestion Pipeline: Automated text extraction and semantic chunking with overlapping context boundaries.",
        "Fast Vector Search: Leverages FAISS dense vector indexing for fast similarity matching.",
        "Citation & Verification Engine: Returns answer payloads with exact source paragraph matches to ensure factual grounding.",
        "Session Memory Management: Context-aware conversational history allowing iterative follow-up inquiries.",
        "Clean REST API Gateway: FastAPI endpoints for document upload, index re-building, and query processing."
      ],
      structuredStory: {
        problem: "Employees had difficulty finding specific procedures across 100+ pages of operational manuals using basic keyword search.",
        built: "An end-to-end RAG assistant combining document chunking pipelines, FAISS vector search, and FastAPI REST endpoints.",
        myContribution: "Implemented sliding-window chunking (15% overlap), tuned embedding similarity thresholds in FAISS, and built the FastAPI query pipeline with paragraph citation tracking.",
        result: "Achieved ~50% increase in relevant context retrieval and ~35% gain in query precision over traditional keyword search."
      },
      architectureOverview: "Document Ingestion Pipeline -> Chunking & Embeddings -> FAISS Vector Store -> FastAPI Semantic Search Handler -> LLM Augmentation -> Client UI.",
      architectureNodes: [
        {
          id: "node-ingest",
          title: "Ingestion Pipeline",
          subtitle: "Document Parsing",
          technology: "Python + LangChain",
          purpose: "Extracts text from unstructured PDFs and creates semantic chunks with metadata tags.",
          details: "Uses sliding window chunking with 15% overlap to preserve cross-boundary semantic context."
        },
        {
          id: "node-vector",
          title: "FAISS Vector Index",
          subtitle: "Embedding Indexing",
          technology: "FAISS Index",
          purpose: "Computes and indexes dense semantic vectors for high-speed similarity search.",
          details: "Enables fast nearest-neighbor candidate retrieval across extensive document collections."
        },
        {
          id: "node-api",
          title: "FastAPI Retrieval Service",
          subtitle: "Search & Routing",
          technology: "FastAPI Async",
          purpose: "Handles client queries, performs cosine similarity ranking, and compiles prompt context.",
          details: "Applies similarity score thresholding to discard low-confidence document fragments."
        },
        {
          id: "node-llm",
          title: "Generation Engine",
          subtitle: "Response Synthesis",
          technology: "LLM Orchestration",
          purpose: "Generates grounded answers strictly referencing the retrieved knowledge chunks.",
          details: "System prompts enforce factual grounding and cite specific document origins."
        }
      ],
      engineeringChallenges: [
        "Handling Fragmented Context: Designed a hierarchical chunking schema that tags chunks with parent section headers, preventing context isolation.",
        "Precision in Technical Queries: Tuned embedding similarity thresholds to eliminate hallucinated answers on niche domain questions."
      ],
      resultsAndMetrics: [
        "~50% increase in relevant context retrieval compared to legacy keyword search.",
        "~35% gain in query precision using dense semantic vector matching.",
        "Supported multi-format document ingestion pipeline with zero data loss."
      ],
      impactHighlights: [
        { label: "Retrieval Relevance", value: "~50% increase", explanation: "In relevant context retrieval over legacy keyword search" },
        { label: "Query Precision", value: "~35% gain", explanation: "Evaluated across sample operational queries on internal docs" },
        { label: "Vector Index", value: "FAISS Dense Search", explanation: "Cosine similarity matching across chunk embeddings" }
      ],
      projectType: "internship",
      companyName: "Forsys Software India Pvt. Ltd.",
      projectBadge: "Enterprise Project · Forsys Software",
      liveDemoUrl: "",
      isFeatured: true,
      colorAccent: "blue"
    },
    {
      id: "revramp-cpq-explainability",
      title: "CPQ AI Explainability Microservice",
      problemStatement: "Legacy Configure-Price-Quote (CPQ) migration workflows contain opaque nested rule logic that is difficult and time-consuming for engineers to decode manually.",
      shortDescription: "A specialized microservice integrating Gemini LLMs to parse and translate complex CPQ rule logic into clear, human-readable insights.",
      fullDescription: "Developed during the internship at Forsys Software, this enterprise migration microservice translates intricate CPQ pricing rules into human-understandable architectural explanations. Powered by asynchronous FastAPI endpoints and structured Gemini LLM prompt pipelines, the service significantly cuts down migration auditing time and manual verification effort.",
      category: "Backend & Distributed",
      technologies: ["Python", "FastAPI", "Gemini LLM", "Docker", "Prompt Engineering", "Pydantic", "REST APIs"],
      keyFeatures: [
        "Automated Rule Translation: Parses deeply nested logic expressions and converts them into structured English summaries.",
        "Async FastAPI Architecture: Asynchronous endpoint handling designed for batched rule payloads.",
        "Structured Prompt Engineering: Prompt pipelines utilizing few-shot prompting with structured output schemas for high interpretation precision.",
        "Dockerized Deployment: Fully containerized service packaged for seamless deployment in migration environments.",
        "Verification Metric Tracking: Automated comparison scoring between original rule triggers and decoded explanations."
      ],
      structuredStory: {
        problem: "Engineers auditing legacy CPQ migrations spent excessive hours decoding nested Boolean conditions and pricing dependency trees.",
        built: "A containerized FastAPI microservice utilizing Gemini LLM with structured prompt pipelines to automatically decode CPQ logic.",
        myContribution: "Engineered async FastAPI ingestion routes, formulated few-shot prompting with structured output schemas for nested rules, and containerized the service with Docker.",
        result: "Achieved ~40% improvement in rule interpretation accuracy over baseline templates and reduced manual verification effort by ~30%."
      },
      architectureOverview: "Enterprise CPQ Payload -> FastAPI Ingestion -> Rule Parser -> Gemini LLM Semantic Translation -> Structured Insight Delivery.",
      architectureNodes: [
        {
          id: "node-ingest",
          title: "Rule Ingestion Service",
          subtitle: "Data Inflow Layer",
          technology: "FastAPI Async",
          purpose: "Ingests raw CPQ configuration objects, pricing matrices, and dependency graphs.",
          details: "Validates incoming JSON payloads using strict Pydantic models."
        },
        {
          id: "node-llm",
          title: "Gemini AI Interpreter",
          subtitle: "Semantic Reasoning",
          technology: "Gemini LLM",
          purpose: "Deconstructs condition-action pairs into plain, unambiguous functional summaries.",
          details: "Trained on enterprise CPQ domain terminology to eliminate semantic ambiguity."
        },
        {
          id: "node-output",
          title: "Insight Delivery API",
          subtitle: "Migration Interface",
          technology: "REST Endpoints",
          purpose: "Streams structured explainability records back to migration engineers.",
          details: "Includes rule impact scores, dependency maps, and migration risk flags."
        }
      ],
      engineeringChallenges: [
        "Handling Nested Conditional Logic: Formulated recursive prompt templates with schema validation to prevent hallucination when encountering multi-tier Boolean logic.",
        "Batch Processing Latency: Implemented asynchronous worker pools to process batches of rules simultaneously without blocking."
      ],
      resultsAndMetrics: [
        "~40% improvement in rule interpretation accuracy measured on enterprise validation test set.",
        "~30% reduction in manual verification effort required by migration engineers.",
        "Containerized with Docker for clean, isolated deployment across environments."
      ],
      impactHighlights: [
        { label: "Rule Interpretation Accuracy", value: "~40% boost", explanation: "Measured against baseline prompt pipeline on internal validation set" },
        { label: "Verification Effort", value: "~30% reduction", explanation: "Observed across legacy CPQ migration audit workflows" },
        { label: "Service Layer", value: "Async FastAPI", explanation: "Non-blocking batch endpoints with Pydantic schemas" }
      ],
      projectType: "internship",
      companyName: "Forsys Software India Pvt. Ltd.",
      projectBadge: "Enterprise Project · Forsys Software",
      liveDemoUrl: "",
      isFeatured: true,
      colorAccent: "cyan"
    }
  ],

  certifications: [
    {
      id: "deloitte-analytics",
      title: "Data Analytics Job Simulation",
      organization: "Deloitte",
      year: "2026",
      skills: ["Data Analytics", "Business Intelligence", "Data Interpretation", "Problem Solving"],
      badgeLabel: "Deloitte Credential",
      description: "Completed practical job simulation focused on analyzing datasets, deriving actionable business insights, and communicating data-backed recommendations."
    },
    {
      id: "forsys-fullstack",
      title: "AI Full Stack Internship Certification",
      organization: "Forsys Software India Pvt. Ltd.",
      year: "2025",
      skills: ["FastAPI", "React.js", "AI Pipelines", "REST APIs", "Full Stack Development"],
      badgeLabel: "Corporate Internship",
      description: "Official internship completion credential certifying hands-on engineering contributions to AI-integrated microservices and full-stack web applications."
    },
    {
      id: "edubridge-ml",
      title: "Stock Market Prediction Using Machine Learning",
      organization: "EduBridge CSR Digital Academy",
      year: "2026",
      skills: ["Machine Learning", "Time Series Analysis", "Python", "Deep Learning", "Data Modeling"],
      badgeLabel: "Academy Credential",
      description: "Comprehensive program covering machine learning fundamentals, feature engineering, and time-series forecasting using Python and deep learning frameworks."
    },
    {
      id: "robot-house-web",
      title: "Web Development Certification",
      organization: "Robot House",
      year: "2025",
      skills: ["Frontend Development", "JavaScript", "HTML/CSS", "UI Engineering", "Web Architecture"],
      badgeLabel: "Technical Certificate",
      description: "Web engineering program covering modern frontend fundamentals, component architecture, state handling, and responsive user interfaces."
    }
  ],

  education: [
    {
      degree: "B.Tech in Computer Science and Engineering (AIML)",
      institution: "Swami Vivekananda Institute of Technology",
      period: "2022 – 2026",
      grade: "7.8/10",
      gradeLabel: "CGPA",
      location: "Secunderabad / Telangana",
      coursework: [
        "Data Structures & Algorithms",
        "Database Management Systems (DBMS)",
        "Artificial Intelligence & Machine Learning",
        "Computer Networks",
        "Operating Systems",
        "Software Engineering"
      ]
    },
    {
      degree: "Intermediate (MPC — Math, Physics, Chemistry)",
      institution: "Scholars Junior College",
      period: "2020 – 2022",
      grade: "91%",
      gradeLabel: "Percentage",
      location: "Telangana",
      coursework: ["Mathematics", "Physics", "Chemistry"]
    }
  ]
};
