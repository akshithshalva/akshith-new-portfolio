import React, { useState, useEffect } from 'react';
import { ProjectItem } from '../types';
import { 
  X, 
  Play, 
  ExternalLink, 
  Github, 
  Cpu, 
  Terminal, 
  Database, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle,
  RefreshCw,
  TrendingUp,
  Activity,
  Server,
  Layers,
  Plane,
  FileCode,
  ShieldCheck,
  Send
} from 'lucide-react';

interface ProjectLiveDemoModalProps {
  project: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectLiveDemoModal: React.FC<ProjectLiveDemoModalProps> = ({ 
  project, 
  isOpen, 
  onClose 
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <div 
      id="project-live-demo-modal"
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-5xl max-h-[94vh] overflow-y-auto rounded-2xl bg-[#090b12] border border-cyan-500/30 shadow-2xl shadow-cyan-950/40 p-5 sm:p-8 text-left my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Play className="w-5 h-5 fill-cyan-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-500/30">
                  INTERACTIVE DEMO SANDBOX
                </span>
                <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Live Simulator Ready
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-1">
                {project.title}
              </h2>
            </div>
          </div>

          <button
            id="btn-close-demo-modal"
            onClick={onClose}
            className="p-2 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-zinc-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close demo modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Interactive Sandbox Body based on Project ID */}
        <div className="mb-6">
          {project.id === 'stock-market-prediction' && <StockMarketLiveDemo />}
          {project.id === 'forsys-gpt-graph-rag' && <ForsysGptLiveDemo />}
          {project.id === 'rag-process-chatbot' && <RagProcessChatbotLiveDemo />}
          {project.id === 'airline-management-system' && <AirlineSystemLiveDemo />}
          {project.id === 'revramp-cpq-explainability' && <CpqExplainabilityLiveDemo />}
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
          <div className="text-zinc-400">
            <span>Tech Stack: </span>
            <span className="text-cyan-300">{project.technologies.slice(0, 5).join(', ')}</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <a
              href={project.githubUrl || 'https://github.com/akshithshalva'}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-zinc-200 hover:text-white border border-white/[0.08] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Inspect Source on GitHub</span>
            </a>

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-zinc-950 font-bold transition-colors cursor-pointer"
            >
              Done Testing
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

/* -------------------------------------------------------------
 * 1. Stock Market Prediction LSTM Live Demo
 * ------------------------------------------------------------- */
const StockMarketLiveDemo: React.FC = () => {
  const [selectedTicker, setSelectedTicker] = useState<'NVDA' | 'AAPL' | 'TSLA' | 'GOOGL'>('NVDA');
  const [timeframe, setTimeframe] = useState<'7D' | '30D' | '90D'>('30D');
  const [isInferring, setIsInferring] = useState(false);

  const tickerData = {
    NVDA: {
      name: 'NVIDIA Corporation',
      price: '$128.40',
      change: '+3.42%',
      predicted: '$134.20',
      signal: 'STRONG BUY',
      signalColor: 'text-emerald-400 border-emerald-500/30 bg-emerald-950/40',
      confidence: '91.8%',
      mae: '0.0142',
      rmse: '0.0189',
      latency: '38ms',
      points: [112, 114, 113, 116, 118, 120, 119, 122, 125, 128.4, 130.5, 132.8, 134.2]
    },
    AAPL: {
      name: 'Apple Inc.',
      price: '$224.50',
      change: '+1.15%',
      predicted: '$228.10',
      signal: 'BUY',
      signalColor: 'text-cyan-400 border-cyan-500/30 bg-cyan-950/40',
      confidence: '88.5%',
      mae: '0.0168',
      rmse: '0.0215',
      latency: '41ms',
      points: [215, 216, 218, 217, 219, 221, 222, 223, 224.5, 225.8, 227.0, 228.1]
    },
    TSLA: {
      name: 'Tesla, Inc.',
      price: '$242.10',
      change: '-0.85%',
      predicted: '$236.40',
      signal: 'NEUTRAL / HOLD',
      signalColor: 'text-amber-400 border-amber-500/30 bg-amber-950/40',
      confidence: '84.2%',
      mae: '0.0245',
      rmse: '0.0312',
      latency: '46ms',
      points: [255, 252, 248, 250, 246, 244, 245, 242.1, 240.5, 238.2, 236.4]
    },
    GOOGL: {
      name: 'Alphabet Inc.',
      price: '$165.80',
      change: '+2.10%',
      predicted: '$171.30',
      signal: 'STRONG BUY',
      signalColor: 'text-emerald-400 border-emerald-500/30 bg-emerald-950/40',
      confidence: '89.7%',
      mae: '0.0155',
      rmse: '0.0198',
      latency: '36ms',
      points: [156, 158, 160, 159, 161, 163, 164, 165.8, 167.5, 169.4, 171.3]
    }
  };

  const current = tickerData[selectedTicker];

  const handleRunInference = () => {
    setIsInferring(true);
    setTimeout(() => setIsInferring(false), 600);
  };

  return (
    <div className="space-y-5">
      {/* Control Bar: Ticker Selection & Timeframe */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-black/40 border border-white/[0.08]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-zinc-400">Select Ticker:</span>
          {(['NVDA', 'AAPL', 'TSLA', 'GOOGL'] as const).map((ticker) => (
            <button
              key={ticker}
              onClick={() => {
                setSelectedTicker(ticker);
                handleRunInference();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                selectedTicker === ticker
                  ? 'bg-cyan-500 text-zinc-950 shadow-sm shadow-cyan-500/30'
                  : 'bg-white/[0.04] text-zinc-300 hover:bg-white/[0.08] border border-white/[0.06]'
              }`}
            >
              {ticker}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-zinc-400">Lookback:</span>
          {(['7D', '30D', '90D'] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-2.5 py-1 rounded-md text-xs font-mono transition-all ${
                timeframe === tf
                  ? 'bg-white/[0.12] text-white font-semibold'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {tf}
            </button>
          ))}
          <button
            onClick={handleRunInference}
            disabled={isInferring}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-950 border border-cyan-500/30 text-cyan-300 text-xs font-mono hover:bg-cyan-900 transition-colors ml-2 cursor-pointer"
          >
            <RefreshCw className={`w-3 h-3 ${isInferring ? 'animate-spin' : ''}`} />
            <span>Re-Infer</span>
          </button>
        </div>
      </div>

      {/* Main Chart & Forecast Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left: Interactive Simulated Trend Chart */}
        <div className="lg:col-span-8 p-5 rounded-2xl bg-[#0c0f18] border border-white/[0.08] flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-white">{current.name}</span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/[0.05] text-cyan-300">
                  {selectedTicker}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-2xl font-bold font-mono text-white">{current.price}</span>
                <span className="text-xs font-mono text-emerald-400 font-semibold">{current.change}</span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[11px] font-mono text-zinc-400 block">LSTM 5-Day Forecast</span>
              <span className="text-xl font-bold font-mono text-cyan-400">{current.predicted}</span>
            </div>
          </div>

          {/* SVG Visual Candlestick / Curve Chart */}
          <div className="relative h-48 sm:h-56 w-full bg-black/50 rounded-xl p-3 border border-white/[0.05] overflow-hidden flex items-end">
            {/* Grid Lines */}
            <div className="absolute inset-0 grid grid-rows-4 grid-cols-6 pointer-events-none opacity-20">
              {Array.from({ length: 24 }).map((_, i) => (
                <div key={i} className="border-b border-r border-white/20"></div>
              ))}
            </div>

            {/* Price Trend Curve */}
            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 400 160">
              <defs>
                <linearGradient id="gradCyan" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* Historical Path */}
              <path
                d="M 10 120 Q 50 110, 100 115 T 200 80 T 290 60"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="3"
              />
              {/* Area fill */}
              <path
                d="M 10 120 Q 50 110, 100 115 T 200 80 T 290 60 L 290 160 L 10 160 Z"
                fill="url(#gradCyan)"
              />
              {/* LSTM Predicted Path (Dotted) */}
              <path
                d="M 290 60 Q 340 45, 390 30"
                fill="none"
                stroke="#34d399"
                strokeWidth="3"
                strokeDasharray="5,5"
              />
              {/* Markers */}
              <circle cx="290" cy="60" r="5" fill="#38bdf8" className="animate-pulse" />
              <circle cx="390" cy="30" r="6" fill="#34d399" />
            </svg>

            {/* Overlay Labels */}
            <div className="absolute top-3 left-4 text-[10px] font-mono text-zinc-400 bg-black/60 px-2 py-0.5 rounded border border-white/[0.08]">
              — Historical (Normalized OHLCV)
            </div>
            <div className="absolute top-3 right-4 text-[10px] font-mono text-emerald-400 bg-black/60 px-2 py-0.5 rounded border border-emerald-500/25">
              - - LSTM Predicted Trajectory
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mt-3 pt-2 border-t border-white/[0.04]">
            <span>Model: Multi-Layer LSTM + Dropout (0.2)</span>
            <span className="text-cyan-400">FastAPI Async Inference: {current.latency}</span>
          </div>
        </div>

        {/* Right: Real-time Quantitative Error & Metric Gauges */}
        <div className="lg:col-span-4 space-y-3">
          
          <div className="p-4 rounded-xl bg-black/40 border border-white/[0.08]">
            <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-1">
              Algorithmic Recommendation
            </span>
            <div className={`text-center py-2.5 rounded-lg border font-mono font-bold text-sm ${current.signalColor}`}>
              {current.signal}
            </div>
            <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mt-2">
              <span>Model Confidence:</span>
              <span className="text-white font-bold">{current.confidence}</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-white/[0.08] space-y-2.5">
            <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">
              Validation Accuracy Metrics
            </span>
            
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-zinc-400">MAE (Mean Absolute Error):</span>
              <span className="text-cyan-300 font-bold">{current.mae}</span>
            </div>
            <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-cyan-400 h-full" style={{ width: '92%' }}></div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono pt-1">
              <span className="text-zinc-400">RMSE (Root Mean Square):</span>
              <span className="text-emerald-300 font-bold">{current.rmse}</span>
            </div>
            <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-400 h-full" style={{ width: '89%' }}></div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-[11px] text-zinc-300 leading-relaxed font-mono">
            <span className="text-cyan-300 font-bold block mb-1">Architecture Pipeline:</span>
            Pydantic payload → MinMaxScaler lookback (60 steps) → TensorFlow LSTM tensor → FastAPI JSON response.
          </div>

        </div>

      </div>
    </div>
  );
};

/* -------------------------------------------------------------
 * 2. Forsys GPT Graph RAG & Neo4j Live Demo
 * ------------------------------------------------------------- */
const ForsysGptLiveDemo: React.FC = () => {
  const sampleQueries = [
    {
      q: "Which microservices connect to MySQL 8.0 and who maintains their deployment pipeline?",
      cypher: "MATCH (s:Microservice)-[:CONNECTS_TO]->(d:Database {type: 'MySQL 8.0'}), (s)<-[:MAINTAINS]-(t:Team) RETURN s.name, d.type, t.lead",
      multiHop: "User Query -> Entity: MySQL 8.0 -> Hop 1: [Microservices: Airline Core, Auth Gateway] -> Hop 2: [Team: Platform Engineering (Lead: Akshith)]",
      nodes: ["Database: MySQL 8.0", "Service: Airline-API", "Service: Auth-Gateway", "Team: Platform Eng"],
      answer: "Two microservices connect directly to MySQL 8.0: the Airline Core API and Auth Gateway. Both are maintained by the Platform Engineering team under lead engineer Akshith, utilizing isolated Docker container pipelines."
    },
    {
      q: "Find the multi-hop dependency path between CPQ Rule #402 and the Billing Microservice.",
      cypher: "MATCH p = shortestPath((r:CPQRule {id: '402'})-[:TRIGGERS|ROUTES_TO*]-(b:Service {name: 'Billing'})) RETURN p",
      multiHop: "Rule #402 -> [TRIGGERS] -> Pricing Calc Engine -> [CALLS_ASYNC] -> Billing Microservice",
      nodes: ["Rule: CPQ-402", "Service: Pricing-Engine", "Service: Billing-API", "Policy: Discount-20"],
      answer: "Rule #402 triggers the Pricing Calculation Engine upon contract finalization, which asynchronously dispatches an authorized discount payload to the Billing Microservice via REST event hooks."
    }
  ];

  const [activeQueryIndex, setActiveQueryIndex] = useState(0);
  const current = sampleQueries[activeQueryIndex];

  return (
    <div className="space-y-4">
      {/* Sample Query Picker */}
      <div className="p-4 rounded-xl bg-black/40 border border-white/[0.08]">
        <span className="text-xs font-mono text-zinc-400 block mb-2">Select Multi-Hop Enterprise Query:</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {sampleQueries.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setActiveQueryIndex(idx)}
              className={`p-3 rounded-lg text-left text-xs transition-all cursor-pointer ${
                activeQueryIndex === idx
                  ? 'bg-cyan-500/15 border border-cyan-500/40 text-white'
                  : 'bg-white/[0.02] border border-white/[0.06] text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <div className="font-mono text-[10px] text-cyan-400 mb-1">Sample Query {idx + 1}</div>
              <p className="line-clamp-2 leading-relaxed">{item.q}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Cypher Query Generation & Graph Nodes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* Cypher Generator & Path */}
        <div className="lg:col-span-6 p-4 rounded-xl bg-black/50 border border-white/[0.08] font-mono text-xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
            <span className="text-cyan-400 font-bold">Neo4j Cypher Traversal</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30">
              Graph Query Generated
            </span>
          </div>

          <div className="p-2.5 rounded bg-zinc-950 border border-cyan-500/20 text-cyan-200 text-[11px] overflow-x-auto">
            <code>{current.cypher}</code>
          </div>

          <div>
            <span className="text-[10px] text-zinc-400 uppercase tracking-wider block mb-1">
              Multi-Hop Topological Path:
            </span>
            <div className="p-2 rounded bg-white/[0.02] border border-white/[0.05] text-[11px] text-zinc-300">
              {current.multiHop}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {current.nodes.map((node, i) => (
              <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-500/30">
                {node}
              </span>
            ))}
          </div>
        </div>

        {/* Grounded LLM Response with Node Citations */}
        <div className="lg:col-span-6 p-4 rounded-xl bg-[#0e1320] border border-cyan-500/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-white/[0.08]">
              <span className="text-xs font-mono font-bold text-cyan-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Forsys GPT Synthesized Answer</span>
              </span>
              <span className="text-[10px] font-mono text-emerald-400">100% Graph-Grounded</span>
            </div>

            <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed font-sans mb-4">
              "{current.answer}"
            </p>
          </div>

          <div className="p-2.5 rounded-lg bg-black/40 border border-white/[0.06] text-[11px] font-mono text-zinc-400">
            <span className="text-cyan-400 block mb-0.5">Verification Metric:</span>
            ~30% higher answer relevance over vector-only search on interconnected entity lookups.
          </div>
        </div>

      </div>
    </div>
  );
};

/* -------------------------------------------------------------
 * 3. RAG-Based Process Knowledge Chatbot Live Demo
 * ------------------------------------------------------------- */
const RagProcessChatbotLiveDemo: React.FC = () => {
  const [query, setQuery] = useState("What is the rollback procedure if an API deployment fails verification?");
  const [isSearching, setIsSearching] = useState(false);

  const handleQuery = () => {
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 500);
  };

  return (
    <div className="space-y-4">
      {/* Search Input Bar */}
      <div className="p-4 rounded-xl bg-black/40 border border-white/[0.08]">
        <span className="text-xs font-mono text-zinc-400 block mb-1.5">
          Query Process SOPs &amp; Operational Manuals:
        </span>
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg bg-zinc-950 border border-white/[0.1] text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
            placeholder="Type standard operating procedure question..."
          />
          <button
            onClick={handleQuery}
            className="px-4 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-zinc-950 font-bold text-xs font-mono transition-colors cursor-pointer"
          >
            {isSearching ? 'Retrieving...' : 'Search'}
          </button>
        </div>
      </div>

      {/* Retrieval Pipeline Visualizer: Chunk -> Similarity -> Output */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* FAISS Vector Index Result */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-black/50 border border-white/[0.08] font-mono text-xs space-y-2.5">
          <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
            <span className="text-cyan-400 font-bold">FAISS Vector Retrieval</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30">
              Cosine Sim: 0.942
            </span>
          </div>

          <div className="text-[11px] text-zinc-400">
            <span className="text-white block font-semibold mb-1">Retrieved Chunk #14:</span>
            <div className="p-2 rounded bg-zinc-900 border border-white/[0.06] text-zinc-300 text-[10px] leading-relaxed">
              "...Section 4.3 Deployment Rollback: In case of healthcheck failure (&gt;2% 5xx responses), execute immediate container rollback: `docker compose -f docker-compose.prod.yml rollback --tag=stable-previous` within 120 seconds..."
            </div>
          </div>

          <div className="text-[10px] text-zinc-400 space-y-1 pt-1 border-t border-white/[0.04]">
            <div>Source: <span className="text-cyan-300">SOP_DevOps_Runbook_v2.pdf (Pg. 42)</span></div>
            <div>Chunk Strategy: <span className="text-zinc-300">Sliding Window (512 tokens / 15% overlap)</span></div>
          </div>
        </div>

        {/* Synthesized Response with Citations */}
        <div className="lg:col-span-7 p-4 rounded-xl bg-[#0c101c] border border-cyan-500/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-white/[0.08]">
              <span className="text-xs font-mono font-bold text-cyan-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Citation-Grounded Assistant Response</span>
              </span>
              <span className="text-[10px] font-mono text-emerald-400">~50% Higher Context Precision</span>
            </div>

            <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed font-sans mb-3">
              If an API deployment fails verification due to healthcheck errors exceeding 2% 5xx responses, engineers must initiate an immediate rollback to the previous stable container tag using:
            </p>

            <pre className="p-2 rounded bg-black/60 border border-cyan-500/30 text-cyan-300 font-mono text-xs overflow-x-auto mb-3">
              docker compose -f docker-compose.prod.yml rollback --tag=stable-previous
            </pre>

            <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400">
              <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                Citation: Section 4.3, SOP_DevOps_Runbook_v2.pdf
              </span>
            </div>
          </div>

          <div className="mt-3 pt-2 border-t border-white/[0.06] text-[10px] font-mono text-zinc-400 flex items-center justify-between">
            <span>FastAPI Retrieval Handler</span>
            <span className="text-emerald-400">Zero Hallucination Guardrails</span>
          </div>
        </div>

      </div>
    </div>
  );
};

/* -------------------------------------------------------------
 * 4. Airline Management System Concurrency & Seat Booking Live Demo
 * ------------------------------------------------------------- */
const AirlineSystemLiveDemo: React.FC = () => {
  const [selectedSeat, setSelectedSeat] = useState<string>('3A');
  const [isBooking, setIsBooking] = useState(false);
  const [isBooked, setIsBooked] = useState(false);

  const seats = [
    { id: '1A', class: 'Business', status: 'taken' },
    { id: '1B', class: 'Business', status: 'taken' },
    { id: '2A', class: 'Business', status: 'available' },
    { id: '2B', class: 'Business', status: 'taken' },
    { id: '3A', class: 'Economy', status: 'available' },
    { id: '3B', class: 'Economy', status: 'available' },
    { id: '3C', class: 'Economy', status: 'taken' },
    { id: '4A', class: 'Economy', status: 'available' },
    { id: '4B', class: 'Economy', status: 'taken' },
    { id: '4C', class: 'Economy', status: 'available' },
  ];

  const handleBook = () => {
    setIsBooking(true);
    setTimeout(() => {
      setIsBooking(false);
      setIsBooked(true);
    }, 600);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left: Seat Selector & Flight Details */}
        <div className="lg:col-span-7 p-4 rounded-xl bg-black/40 border border-white/[0.08] space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
            <div>
              <span className="text-xs font-mono text-cyan-400 font-bold block">FLIGHT AI-408</span>
              <span className="text-sm font-bold text-white">HYD (Hyderabad) → BLR (Bengaluru)</span>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono text-emerald-400 font-semibold block">Django MVC + MySQL 8.0</span>
              <span className="text-[10px] font-mono text-zinc-400">Departure: 08:30 AM</span>
            </div>
          </div>

          <div>
            <span className="text-xs font-mono text-zinc-400 block mb-2">
              Select Available Seat (Interactive Seat Matrix):
            </span>
            <div className="grid grid-cols-5 gap-2">
              {seats.map((seat) => {
                const isSelected = selectedSeat === seat.id;
                const isTaken = seat.status === 'taken';

                return (
                  <button
                    key={seat.id}
                    disabled={isTaken}
                    onClick={() => {
                      setSelectedSeat(seat.id);
                      setIsBooked(false);
                    }}
                    className={`p-2.5 rounded-lg text-xs font-mono font-bold transition-all text-center ${
                      isTaken
                        ? 'bg-zinc-900/60 text-zinc-600 border border-zinc-800 cursor-not-allowed'
                        : isSelected
                        ? 'bg-cyan-400 text-zinc-950 border border-cyan-400 shadow-md shadow-cyan-500/30'
                        : 'bg-white/[0.04] text-zinc-300 hover:bg-white/[0.08] border border-white/[0.08] cursor-pointer'
                    }`}
                  >
                    <div>{seat.id}</div>
                    <div className="text-[9px] font-normal opacity-80">{seat.class[0]}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* MySQL Concurrency Row Lock Simulation */}
          <div className="p-3 rounded-lg bg-zinc-950 border border-cyan-500/20 text-[11px] font-mono text-zinc-400">
            <span className="text-cyan-300 font-bold block mb-1">ACID Transaction Locking (`select_for_update`):</span>
            Ensures zero double-booking race conditions during high-volume simultaneous ticket checkouts.
          </div>
        </div>

        {/* Right: Boarding Pass & Confirmation Card */}
        <div className="lg:col-span-5 p-5 rounded-2xl bg-[#0d121c] border border-cyan-500/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-white/[0.08]">
              <span className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
                <Plane className="w-4 h-4 text-cyan-400" />
                <span>Instant E-Ticket Generator</span>
              </span>
              <span className="text-[10px] font-mono text-cyan-400">PNR: #SK9821</span>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-zinc-400">Passenger:</span>
                <span className="text-white font-bold">Akshith Shalva</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Selected Seat:</span>
                <span className="text-cyan-300 font-bold">{selectedSeat}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Gate / Terminal:</span>
                <span className="text-white">Gate 4B (T2)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Status:</span>
                <span className={isBooked ? 'text-emerald-400 font-bold' : 'text-amber-400'}>
                  {isBooked ? 'CONFIRMED / PAID' : 'PENDING CHECKOUT'}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/[0.08]">
            <button
              onClick={handleBook}
              disabled={isBooking || isBooked}
              className={`w-full py-2.5 rounded-xl font-bold text-xs font-mono transition-all flex items-center justify-center gap-2 cursor-pointer ${
                isBooked
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                  : 'bg-cyan-400 hover:bg-cyan-300 text-zinc-950'
              }`}
            >
              {isBooking ? (
                <span>Locking Seat Transaction...</span>
              ) : isBooked ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Ticket Issued (No Race Conditions)</span>
                </>
              ) : (
                <span>Execute Booking (Atomic Transaction)</span>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

/* -------------------------------------------------------------
 * 5. CPQ AI Explainability Microservice Live Demo
 * ------------------------------------------------------------- */
const CpqExplainabilityLiveDemo: React.FC = () => {
  const [selectedRule, setSelectedRule] = useState<string>(
    "RULE_CPQ_842: IF CustomerTier == 'Enterprise' AND TotalSeats > 250 AND AddOn IN ['SAML_SSO', 'ComplianceAudit'] THEN BasePrice * 0.82 AND LockContractTerm(24_MONTHS)"
  );

  return (
    <div className="space-y-4 font-mono text-xs">
      <div className="p-4 rounded-xl bg-black/40 border border-white/[0.08] space-y-2">
        <span className="text-zinc-400 uppercase tracking-wider block text-[11px]">
          Enterprise CPQ Legacy Pricing Rule Expression (FastAPI Payload):
        </span>
        <div className="p-2.5 rounded bg-zinc-950 border border-white/[0.08] text-amber-300 overflow-x-auto text-[11px]">
          <code>{selectedRule}</code>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Decoded Natural Language Output */}
        <div className="lg:col-span-8 p-4 rounded-xl bg-[#0d121c] border border-cyan-500/30 font-sans space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
            <span className="text-xs font-mono font-bold text-cyan-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Gemini AI Structured Translation</span>
            </span>
            <span className="text-[10px] font-mono text-emerald-400">~40% Accuracy Gain</span>
          </div>

          <p className="text-xs text-zinc-200 leading-relaxed">
            <strong>Condition:</strong> For enterprise tier accounts purchasing more than 250 user seats with SAML SSO or Compliance Audit add-ons.
          </p>
          <p className="text-xs text-zinc-200 leading-relaxed">
            <strong>Pricing Action:</strong> Automatically applies an 18% volume discount to base pricing and enforces a mandatory 24-month lock-in contract term.
          </p>
          <p className="text-xs text-zinc-200 leading-relaxed">
            <strong>Migration Risk:</strong> <span className="text-emerald-400 font-semibold font-mono">Low Risk (Standard Billing Rule)</span>. Fully compatible with target cloud schema.
          </p>
        </div>

        {/* Impact Validation */}
        <div className="lg:col-span-4 p-4 rounded-xl bg-black/50 border border-white/[0.08] flex flex-col justify-between font-mono">
          <div>
            <span className="text-zinc-400 text-[11px] uppercase tracking-wider block mb-2">
              Auditing Metrics
            </span>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-zinc-400">Manual Audit Time:</span>
                <span className="text-emerald-400 font-bold">-30% Effort</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Interpretation Acc:</span>
                <span className="text-cyan-300 font-bold">+40% vs Baseline</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Container Packaging:</span>
                <span className="text-white">Dockerized</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-white/[0.06] text-[10px] text-zinc-400">
            Validated across RevRAMP migration workflows.
          </div>
        </div>
      </div>
    </div>
  );
};
