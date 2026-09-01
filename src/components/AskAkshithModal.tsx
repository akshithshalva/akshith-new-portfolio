import React, { useState, useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  BookOpen, 
  CheckCircle2, 
  ExternalLink, 
  Layers, 
  Database, 
  Server, 
  FileText,
  RotateCcw
} from 'lucide-react';

interface AskAkshithModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject?: (projectId: string) => void;
}

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  sources?: { title: string; link?: string }[];
  timestamp: string;
}

// Suggested Recruiter Queries
const SUGGESTED_QUERIES = [
  "What RAG experience does Akshith have?",
  "What did he build at RevRAMP?",
  "Does he know FastAPI?",
  "Show me his Graph RAG project",
  "How does he handle database concurrency & locking?",
  "Tell me about the Stock Market LSTM project"
];

// Grounded Knowledge Base Engine
function generateGroundedResponse(query: string): { text: string; sources: { title: string; link?: string }[] } {
  const q = query.toLowerCase().trim();

  // Graph RAG / Neo4j
  if (q.includes('graph rag') || q.includes('neo4j') || q.includes('cypher') || q.includes('knowledge graph')) {
    return {
      text: "Yes. Akshith built **Forsys GPT**, an enterprise Graph RAG assistant combining Neo4j graph databases with semantic vector search. He constructed automated entity-relationship extraction pipelines using Cypher, engineered hybrid graph-traversal with dense retrieval, and achieved ~30% higher answer relevance on complex multi-hop queries compared to standard vector-only search.",
      sources: [
        { title: "Forsys GPT — Enterprise Graph RAG Project", link: "#projects" },
        { title: "Neo4j & Cypher Core Skills", link: "#skills" },
        { title: "Forsys Applied AI Experience", link: "#experience" }
      ]
    };
  }

  // Internship & Company Projects
  if (q.includes('internship') || q.includes('forsys') || q.includes('cpq') || q.includes('explainability')) {
    return {
      text: "Akshith completed a 6-month **AI & Full-Stack Internship at Forsys Software India Pvt. Ltd.** (Jun 2025 – Nov 2025) where he engineered **3 key enterprise company projects**:\n\n1. **Forsys GPT (Enterprise Graph RAG Assistant)**: Multi-hop reasoning assistant combining Neo4j graph databases with semantic vector search, achieving ~30% higher answer relevance.\n2. **RAG Process Knowledge Chatbot**: Operational manual search engine with sliding-window chunking, FAISS dense indexing, and paragraph-level citations (~50% retrieval efficiency gain).\n3. **CPQ AI Explainability Microservice**: Async FastAPI microservice with Pydantic schemas and structured Gemini prompt pipelines, translating complex CPQ pricing rules into human-readable insights with ~40% accuracy improvement and Docker containerization.",
      sources: [
        { title: "Forsys Software Internship (6 Months)", link: "#experience" },
        { title: "Selected Company Projects", link: "#experience" },
        { title: "Featured Projects Section", link: "#projects" }
      ]
    };
  }

  // Backend / FastAPI / Django / REST
  if (q.includes('fastapi') || q.includes('django') || q.includes('backend') || q.includes('api') || q.includes('rest')) {
    return {
      text: "Akshith's primary backend framework is **FastAPI** (used across CPQ Microservice, Stock Prediction, and RAG Chatbot projects for async I/O, Pydantic validation, and OpenAPI documentation). He is also experienced with **Django & MySQL**, which he used to build the transactional **Airline Management System** with 3NF relational schemas, composite query indexing, and row-level locking (`select_for_update`) to prevent double-booking race conditions.",
      sources: [
        { title: "Backend & Distributed Systems Projects", link: "#projects" },
        { title: "FastAPI & Django Skills", link: "#skills" },
        { title: "Airline Management System", link: "#projects" }
      ]
    };
  }

  // Databases (MySQL, Neo4j, FAISS)
  if (q.includes('database') || q.includes('sql') || q.includes('mysql') || q.includes('vector') || q.includes('faiss')) {
    return {
      text: "Akshith has practical hands-on experience across three database paradigms:\n\n1. **Relational**: MySQL (schema normalization to 3NF, foreign keys, ACID transactions, composite indexing).\n2. **Graph**: Neo4j with Cypher query language (entity-relationship graphs, multi-hop traversals).\n3. **Vector Stores**: FAISS (dense vector indexing, cosine similarity, document chunk embeddings for RAG).",
      sources: [
        { title: "Database & Vector Store Skills", link: "#skills" },
        { title: "Airline Management (MySQL)", link: "#projects" },
        { title: "Forsys GPT (Neo4j)", link: "#projects" }
      ]
    };
  }

  // Stock Market / LSTM / Machine Learning
  if (q.includes('stock') || q.includes('lstm') || q.includes('machine learning') || q.includes('tensorflow') || q.includes('prediction')) {
    return {
      text: "Akshith developed an **AI-Powered Stock Market Prediction Platform** combining Long Short-Term Memory (LSTM) sequential neural networks in TensorFlow with an async FastAPI backend and interactive React/TradingView charts. The model is trained on multi-period OHLCV sequences with sliding-window pre-processing (MinMaxScaler) and outputs predictions alongside quantitative Mean Absolute Error (MAE) and Root Mean Squared Error (RMSE) error bounds.",
      sources: [
        { title: "Stock Market Prediction Platform (LSTM)", link: "#projects" },
        { title: "EduBridge Machine Learning Certification", link: "#certifications" },
        { title: "TensorFlow & Python Skills", link: "#skills" }
      ]
    };
  }

  // RAG / LangChain / Process Chatbot
  if (q.includes('rag') || q.includes('langchain') || q.includes('chatbot') || q.includes('retrieval') || q.includes('embeddings')) {
    return {
      text: "Akshith has built multiple RAG pipelines, including a **RAG-Based Process Knowledge Chatbot** and **Forsys GPT Graph RAG**. He implements sliding-window chunking (with 15% overlap), dense FAISS vector indexing, hybrid keyword/vector search, and structured prompt augmentation. All RAG outputs include paragraph-level source citations to ensure responses are fact-grounded.",
      sources: [
        { title: "RAG-Based Process Chatbot", link: "#projects" },
        { title: "RAG & Retrieval Core Skills", link: "#skills" },
        { title: "Forsys GPT Graph RAG", link: "#projects" }
      ]
    };
  }

  // Concurrency & Database Locking
  if (q.includes('collision') || q.includes('concurrency') || q.includes('lock') || q.includes('race condition')) {
    return {
      text: "In the **Airline Management System**, Akshith prevented seat collisions during simulated concurrent booking tests using **row-level database locking** (`SELECT ... FOR UPDATE` via Django ORM transactions). By acquiring explicit row locks on seat inventory records during the booking validation window, race conditions between simultaneous passenger checkout requests were eliminated under concurrent test simulations.",
      sources: [
        { title: "Airline Management System Architecture", link: "#projects" },
        { title: "MySQL Relational Schemas", link: "#skills" }
      ]
    };
  }

  // Personal vs Company Projects
  if (q.includes('personal') || q.includes('company') || q.includes('provenance') || q.includes('portfolio distinction')) {
    return {
      text: "Akshith distinguishes clearly between **Personal Projects** (open-source on GitHub, e.g., Stock Market Prediction & Airline Management System) and **Company / Internship Projects** (proprietary enterprise systems built at Forsys Software India Pvt. Ltd., including Forsys GPT Graph RAG, RAG Process Chatbot, and the CPQ AI Explainability Microservice). For company projects, detailed case studies, architectural pipeline diagrams, and live verification sandboxes are provided in lieu of private enterprise code repositories.",
      sources: [
        { title: "Featured Projects Section", link: "#projects" },
        { title: "GitHub Profiles & Repositories", link: "#code-activity" }
      ]
    };
  }

  // Certifications
  if (q.includes('certificate') || q.includes('certification') || q.includes('deloitte') || q.includes('forsys')) {
    return {
      text: "Akshith's verified credentials include:\n• **Deloitte Technology Job Simulation** (Software Engineering, Architecture & Data Analysis)\n• **Forsys Software Internship Credential** (AI / Graph RAG Engineering)\n• **EduBridge Machine Learning Certification** (Deep Learning & Predictive Modeling)\n• **HackerRank & Coursera Technical Certifications**.\n\nAll verified credentials and certificate documents are viewable directly in the Certifications section.",
      sources: [
        { title: "Verified Certifications & Credentials", link: "#certifications" },
        { title: "Certifications GitHub Repository", link: "https://github.com/akshithshalva/Certifications" }
      ]
    };
  }

  // Contact / Availability / Location
  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('hire') || q.includes('available') || q.includes('location')) {
    return {
      text: `Akshith is actively available for **AI/ML Engineer, Backend Developer, and Full-Stack roles**. He is based in Hyderabad, Telangana, India and open to relocation.\n\n• **Email**: ${portfolioData.personal.email}\n• **Phone**: ${portfolioData.personal.phone}\n• **GitHub**: github.com/akshithshalva\n• **LinkedIn**: linkedin.com/in/shalva-akshith-411b80364/`,
      sources: [
        { title: "Contact & Inquiries Section", link: "#contact" },
        { title: "Download Printable Resume / CV", link: "#resume" }
      ]
    };
  }

  // Default synthesis for other queries
  return {
    text: `Based on Akshith's verified engineering portfolio:\n\nAkshith is an **AI/ML Engineer & Backend Developer** with **1 Internship · 3 Company Projects** at Forsys Software and 2 major personal full-stack projects.\n\n**Company / Internship Projects:**\n• **Forsys GPT** (Enterprise Graph RAG + Neo4j + Cypher)\n• **RAG Process Knowledge Chatbot** (FAISS + LangChain + Citations)\n• **CPQ AI Explainability Microservice** (FastAPI + Gemini LLM + Docker)\n\n**Personal Projects:**\n• **Stock Market Prediction Platform** (LSTM + FastAPI + React)\n• **Airline Management & Reservation System** (Django + MySQL ACID)\n\nFeel free to ask about any specific project, architecture decision, or technology!`,
    sources: [
      { title: "Internship Experience", link: "#experience" },
      { title: "Featured Projects", link: "#projects" },
      { title: "Verified Skills Matrix", link: "#skills" }
    ]
  };
}

export const AskAkshithModal: React.FC<AskAkshithModalProps> = ({
  isOpen,
  onClose,
  onSelectProject
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'assistant',
      text: "Hello! I am **Ask Akshith**, a grounded AI assistant built directly on Akshith's portfolio, codebase specs, and experience data.\n\nAsk me anything about his technical stack, RAG architectures, FastAPI microservices, or specific project outcomes.",
      sources: [
        { title: "Shalva Akshith Engineering Profile", link: "#about" }
      ],
      timestamp: 'Just now'
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isOpen) return null;

  const handleSend = (textToSend?: string) => {
    const query = (textToSend || inputQuery).trim();
    if (!query) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: 'Just now'
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputQuery('');
    setIsTyping(true);

    // Simulate realistic inference and retrieval
    setTimeout(() => {
      const { text, sources } = generateGroundedResponse(query);
      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text,
        sources,
        timestamp: 'Just now'
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 450);
  };

  const handleReset = () => {
    setMessages([
      {
        id: 'welcome-1',
        sender: 'assistant',
        text: "Hello! I am **Ask Akshith**, a grounded AI assistant built directly on Akshith's portfolio, codebase specs, and experience data.\n\nAsk me anything about his technical stack, RAG architectures, FastAPI microservices, or specific project outcomes.",
        sources: [
          { title: "Shalva Akshith Engineering Profile", link: "#about" }
        ],
        timestamp: 'Just now'
      }
    ]);
  };

  return (
    <div
      id="ask-akshith-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ask-akshith-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#0c0e15] border border-white/[0.12] rounded-2xl shadow-2xl shadow-black/90 flex flex-col h-[85vh] max-h-[720px] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08] bg-[#0f121b]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="ask-akshith-title" className="text-sm sm:text-base font-bold text-white tracking-tight">
                  Ask Akshith AI
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/25 text-emerald-400 text-[10px] font-mono">
                  Grounded RAG
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 font-mono">
                Fact-grounded on Akshith's verified engineering portfolio &amp; codebases
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleReset}
              title="Reset conversation"
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.05] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              id="btn-close-ask-akshith"
              onClick={onClose}
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.05] transition-colors cursor-pointer"
              aria-label="Close Assistant"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Message Log */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 font-sans text-sm">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[90%] sm:max-w-[82%] rounded-2xl p-4 ${
                  msg.sender === 'user'
                    ? 'bg-cyan-600 text-white rounded-br-xs shadow-md'
                    : 'bg-[#141824] border border-white/[0.08] text-zinc-200 rounded-bl-xs'
                }`}
              >
                {/* Header label for message */}
                <div className="flex items-center gap-2 mb-1.5 text-[10px] font-mono opacity-75">
                  {msg.sender === 'assistant' ? (
                    <span className="flex items-center gap-1 text-cyan-400 font-semibold">
                      <Sparkles className="w-3 h-3" />
                      Grounded Response
                    </span>
                  ) : (
                    <span>Recruiter / Inquirer</span>
                  )}
                </div>

                {/* Body Content */}
                <div className="whitespace-pre-line text-xs sm:text-sm leading-relaxed">
                  {msg.text.split('\n').map((line, i) => {
                    if (line.startsWith('• ') || line.startsWith('1. ') || line.startsWith('2. ') || line.startsWith('3. ')) {
                      return <div key={i} className="pl-2 my-0.5">{line}</div>;
                    }
                    return <p key={i} className={line === '' ? 'h-2' : 'my-1'}>{line}</p>;
                  })}
                </div>

                {/* Sources & Citations if available */}
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-white/[0.08] text-[11px] font-mono">
                    <span className="text-zinc-400 block mb-1.5 flex items-center gap-1">
                      <BookOpen className="w-3 h-3 text-cyan-400" />
                      Citations &amp; Grounded Sources:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.sources.map((src, sIdx) => (
                        <a
                          key={sIdx}
                          href={src.link || '#'}
                          onClick={() => {
                            if (src.link?.startsWith('#')) {
                              onClose();
                            }
                          }}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/40 border border-white/[0.1] text-cyan-300 hover:border-cyan-500/40 hover:text-white transition-colors"
                        >
                          <span>{src.title}</span>
                          <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-start">
              <div className="bg-[#141824] border border-white/[0.08] rounded-2xl rounded-bl-xs p-3.5 flex items-center gap-2 text-xs font-mono text-cyan-400">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                <span>Retrieving context &amp; synthesizing answer...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Queries Chips */}
        <div className="px-4 py-2 bg-[#090b10] border-t border-white/[0.06] overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 text-xs whitespace-nowrap">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider shrink-0">
              Quick Inquiries:
            </span>
            {SUGGESTED_QUERIES.map((q, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(q)}
                className="px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-cyan-500/30 text-zinc-300 hover:text-cyan-300 text-[11px] font-sans transition-colors cursor-pointer shrink-0"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-[#0c0e15] border-t border-white/[0.08]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Ask about Akshith's Graph RAG, FastAPI, MySQL, or projects..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-black/60 border border-white/[0.12] text-white text-xs sm:text-sm placeholder-zinc-500 focus:outline-none focus:border-cyan-500/60 transition-colors"
            />
            <button
              type="submit"
              disabled={!inputQuery.trim() || isTyping}
              className="px-4 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 disabled:opacity-40 disabled:cursor-not-allowed text-zinc-950 font-bold text-xs sm:text-sm transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <span>Send</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
