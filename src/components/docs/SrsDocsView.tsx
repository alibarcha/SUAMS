import React, { useState, useEffect } from 'react';
import {
  FileText,
  Code,
  Layers,
  Database,
  CheckCircle2,
  Copy,
  Check,
  ShieldCheck,
  Cpu,
  Server,
  Smartphone,
  Palette,
} from 'lucide-react';
import { api } from '../../services/api';
import { DesignSystemShowcase } from './DesignSystemShowcase';

export const SrsDocsView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'srs' | 'design_system' | 'architecture' | 'database' | 'api_sandbox' | 'roadmap'>('srs');
  const [apiResult, setApiResult] = useState<any>(null);
  const [loadingApi, setLoadingApi] = useState(false);
  const [selectedEndpoint, setSelectedEndpoint] = useState('/api/sessions/active');
  const [srsData, setSrsData] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    api.getSrsDocs().then((data) => setSrsData(data));
  }, []);

  const runApiTest = async (endpoint: string) => {
    setLoadingApi(true);
    setSelectedEndpoint(endpoint);
    try {
      let res;
      if (endpoint === '/api/sessions/active') {
        res = await api.getActiveSession();
      } else if (endpoint === '/api/admin/overview') {
        res = await api.getAdminOverview();
      } else if (endpoint === '/api/docs/srs') {
        res = await api.getSrsDocs();
      } else if (endpoint === '/api/qr/generate') {
        res = await api.generateFreshQR();
      } else {
        res = await api.login('student@suams.edu.pk', '1234', 'student');
      }
      setApiResult(res);
    } catch (e: any) {
      setApiResult({ error: e.message });
    }
    setLoadingApi(false);
  };

  const copyResult = () => {
    if (apiResult) {
      navigator.clipboard.writeText(JSON.stringify(apiResult, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6 font-sans">
      {/* Header */}
      <div className="bg-slate-900 dark:bg-slate-950 text-white p-8 rounded-3xl space-y-4 shadow-xl border border-slate-800 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#3b82f6 1px, transparent 1px)`,
            backgroundSize: '20px 20px',
          }}
        />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-blue-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                FYP Specification & Documentation Hub
              </span>
              <span className="text-xs text-slate-400">v1.0 Production Spec</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight mt-2">
              Smart University Attendance Management System
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl">
              Complete Software Requirements Specification (SRS), Design System Showcase, Database Schema, Modular Express Backend API Explorer, and Architecture Overview.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 bg-slate-800 p-1.5 rounded-2xl border border-slate-700/80">
            <button
              onClick={() => setActiveTab('srs')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                activeTab === 'srs' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Requirements
            </button>
            <button
              onClick={() => setActiveTab('design_system')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1 cursor-pointer ${
                activeTab === 'design_system' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Palette className="w-3.5 h-3.5 text-blue-300" />
              <span>Design System</span>
            </button>
            <button
              onClick={() => setActiveTab('architecture')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                activeTab === 'architecture' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Architecture
            </button>
            <button
              onClick={() => setActiveTab('database')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                activeTab === 'database' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Database
            </button>
            <button
              onClick={() => {
                setActiveTab('api_sandbox');
                runApiTest('/api/sessions/active');
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                activeTab === 'api_sandbox' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              API Sandbox
            </button>
            <button
              onClick={() => setActiveTab('roadmap')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                activeTab === 'roadmap' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Roadmap
            </button>
          </div>
        </div>
      </div>

      {/* Tab: Design System */}
      {activeTab === 'design_system' && <DesignSystemShowcase />}

      {/* Tab 1: Functional & Non-Functional Requirements */}
      {activeTab === 'srs' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              Functional Requirements (FR)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {srsData?.functionalRequirements?.map((fr: any) => (
                <div key={fr.id} className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 rounded-2xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-xs bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-md">
                      {fr.id}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">{fr.role}</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">{fr.feature}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{fr.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                Non-Functional Requirements (NFR)
              </h3>
              <div className="space-y-3">
                {srsData?.nonFunctionalRequirements?.map((nfr: any) => (
                  <div key={nfr.id} className="p-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 rounded-xl space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-800 dark:text-slate-200">{nfr.name}</span>
                      <span className="font-mono text-[10px] text-slate-400">{nfr.id}</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{nfr.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                Enforced Business Rules (BR)
              </h3>
              <div className="space-y-3">
                {srsData?.businessRules?.map((br: any) => (
                  <div key={br.code} className="p-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 rounded-xl space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-800 dark:text-slate-200">{br.name}</span>
                      <span className="font-mono text-[10px] text-purple-700 dark:text-purple-300 font-bold bg-purple-50 dark:bg-purple-950 px-1.5 py-0.5 rounded">
                        {br.code}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{br.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: System Architecture Overview */}
      {activeTab === 'architecture' && (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-8 font-sans">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">SUAMS 3-Tier System Architecture</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              High-availability design integrating React 19 Progressive Web App, Express REST Backend, WebSocket Socket.io, and HMAC Dynamic Token Validation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {/* Tier 1: Presentation Tier */}
            <div className="bg-blue-50/50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 p-6 rounded-3xl space-y-4">
              <div className="p-3 bg-blue-600 text-white rounded-2xl w-12 h-12 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">Tier 1</span>
                <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100">Client Presentation Tier</h4>
              </div>
              <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" /> React 19 + Vite 6 + Tailwind CSS
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" /> Dynamic PWA QR Scanner Engine
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" /> Offline Queue (IndexedDB Storage)
                </li>
              </ul>
            </div>

            {/* Tier 2: Application Tier */}
            <div className="bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/50 p-6 rounded-3xl space-y-4">
              <div className="p-3 bg-indigo-600 text-white rounded-2xl w-12 h-12 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <Server className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">Tier 2</span>
                <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100">Express API Tier</h4>
              </div>
              <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> Express REST API Routes (/api/*)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> HMAC-SHA256 Token Signature
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> Real-time Socket.io Broadcast
                </li>
              </ul>
            </div>

            {/* Tier 3: Data Tier */}
            <div className="bg-purple-50/50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-900/50 p-6 rounded-3xl space-y-4">
              <div className="p-3 bg-purple-600 text-white rounded-2xl w-12 h-12 flex items-center justify-center shadow-lg shadow-purple-500/20">
                <Database className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">Tier 3</span>
                <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100">Data & Persistence Tier</h4>
              </div>
              <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 dark:text-purple-400" /> Relational / Document Persistence
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 dark:text-purple-400" /> Audit Logging & Immutable Records
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 dark:text-purple-400" /> Automated Export Service (CSV/PDF)
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Database Schemas */}
      {activeTab === 'database' && (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Database Schema Specifications</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Normalized entity relations for SUAMS attendance model.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 bg-slate-900 text-slate-200 rounded-3xl font-mono text-xs space-y-3">
              <div className="text-blue-400 font-bold border-b border-slate-800 pb-2">TABLE: users</div>
              <div className="space-y-1 text-slate-300">
                <div><span className="text-amber-400">id</span> VARCHAR(64) PRIMARY KEY</div>
                <div><span className="text-amber-400">email</span> VARCHAR(128) UNIQUE</div>
                <div><span className="text-amber-400">passwordHash</span> VARCHAR(256)</div>
                <div><span className="text-amber-400">role</span> ENUM('student','teacher','dept_admin','super_admin')</div>
                <div><span className="text-amber-400">rollNumber</span> VARCHAR(32) NULL</div>
                <div><span className="text-amber-400">departmentId</span> VARCHAR(64) REFERENCES departments(id)</div>
              </div>
            </div>

            <div className="p-5 bg-slate-900 text-slate-200 rounded-3xl font-mono text-xs space-y-3">
              <div className="text-emerald-400 font-bold border-b border-slate-800 pb-2">TABLE: attendance_records</div>
              <div className="space-y-1 text-slate-300">
                <div><span className="text-amber-400">id</span> VARCHAR(64) PRIMARY KEY</div>
                <div><span className="text-amber-400">sessionId</span> VARCHAR(64) REFERENCES sessions(id)</div>
                <div><span className="text-amber-400">studentId</span> VARCHAR(64) REFERENCES users(id)</div>
                <div><span className="text-amber-400">method</span> ENUM('qr_scan', 'manual_override', 'offline_sync')</div>
                <div><span className="text-amber-400">markedAt</span> TIMESTAMP DEFAULT CURRENT_TIMESTAMP</div>
                <div><span className="text-rose-400">CONSTRAINT</span> UNIQUE(sessionId, studentId)</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: API Sandbox & Playground */}
      {activeTab === 'api_sandbox' && (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Interactive API Endpoint Playground</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Test Express backend endpoints live with real HMAC generation and state mutation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Endpoints Sidebar */}
            <div className="lg:col-span-4 space-y-2">
              <button
                onClick={() => runApiTest('/api/sessions/active')}
                className={`w-full p-3 rounded-2xl text-left border text-xs font-semibold transition cursor-pointer ${
                  selectedEndpoint === '/api/sessions/active'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="px-1.5 py-0.5 bg-emerald-500 text-white rounded text-[10px] font-bold">GET</span>
                  <span>/api/sessions/active</span>
                </div>
              </button>

              <button
                onClick={() => runApiTest('/api/qr/generate')}
                className={`w-full p-3 rounded-2xl text-left border text-xs font-semibold transition cursor-pointer ${
                  selectedEndpoint === '/api/qr/generate'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="px-1.5 py-0.5 bg-blue-500 text-white rounded text-[10px] font-bold">POST</span>
                  <span>/api/qr/generate (HMAC)</span>
                </div>
              </button>

              <button
                onClick={() => runApiTest('/api/admin/overview')}
                className={`w-full p-3 rounded-2xl text-left border text-xs font-semibold transition cursor-pointer ${
                  selectedEndpoint === '/api/admin/overview'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="px-1.5 py-0.5 bg-emerald-500 text-white rounded text-[10px] font-bold">GET</span>
                  <span>/api/admin/overview</span>
                </div>
              </button>

              <button
                onClick={() => runApiTest('/api/docs/srs')}
                className={`w-full p-3 rounded-2xl text-left border text-xs font-semibold transition cursor-pointer ${
                  selectedEndpoint === '/api/docs/srs'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="px-1.5 py-0.5 bg-emerald-500 text-white rounded text-[10px] font-bold">GET</span>
                  <span>/api/docs/srs</span>
                </div>
              </button>
            </div>

            {/* Output Panel */}
            <div className="lg:col-span-8 bg-slate-950 text-slate-100 p-6 rounded-3xl font-mono text-xs space-y-3 border border-slate-800">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-slate-400">Response Data ({selectedEndpoint}):</span>
                <button
                  onClick={copyResult}
                  className="flex items-center gap-1 text-[11px] text-blue-400 hover:text-blue-300 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy JSON'}
                </button>
              </div>

              <pre className="overflow-x-auto max-h-96 text-[11px] text-emerald-400 leading-relaxed">
                {loadingApi ? 'Calling Express REST API...' : JSON.stringify(apiResult, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Development Roadmap */}
      {activeTab === 'roadmap' && (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">SUAMS Development Roadmap</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Phased execution plan for FYP milestone deliverables.</p>
          </div>

          <div className="space-y-4">
            <div className="p-5 bg-blue-50/60 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/50 rounded-3xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-blue-900 dark:text-blue-300">Phase 1: Core Dynamic QR PWA & Auth (Completed)</span>
                <span className="px-2.5 py-0.5 bg-emerald-500 text-white text-[10px] font-bold rounded-full">v1.0 Live</span>
              </div>
              <p className="text-xs text-blue-800 dark:text-blue-200">
                JWT Authentication, Role-based Access Control, 30s rotating HMAC QR code generation, offline scanning queue with auto-sync.
              </p>
            </div>

            <div className="p-5 bg-purple-50/60 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-900/50 rounded-3xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-purple-900 dark:text-purple-300">Phase 2: AI Predictive Attendance & Chatbot (v2.0)</span>
                <span className="px-2.5 py-0.5 bg-purple-600 text-white text-[10px] font-bold rounded-full">Upcoming</span>
              </div>
              <p className="text-xs text-purple-800 dark:text-purple-200">
                Gemini API integration for forecasting student drop-out risks based on attendance trends, automated parent SMS alerts, and AI voice query assistant.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
