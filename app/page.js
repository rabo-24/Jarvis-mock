'use client';
import React, { useState } from 'react';
import { ChevronRight, ChevronDown, AlertCircle, CheckCircle2, Clock, DollarSign, Activity, TrendingUp, Layers, Users, Briefcase, FileText, Search, Bell, Settings, Plus, ArrowUpRight, Shield, GitBranch, AlertTriangle, Zap, Database, Globe, Eye, Image, Brain, X, ArrowLeft, Check, Lock, UserPlus, Key, Trash2, MoreVertical, Filter, Download, Sparkles, Sun, Moon } from 'lucide-react';

export default function Page() {
  const [activeNav, setActiveNav] = useState('org');
  const [expandedClusters, setExpandedClusters] = useState({ 'pe-dd': true, 'ticket-ops': false });
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [showCreateAgent, setShowCreateAgent] = useState(false);
  const [adminTab, setAdminTab] = useState('finops');
  const [theme, setTheme] = useState('dark');

  const isDark = theme === 'dark';

  const toggleCluster = (id) => {
    setExpandedClusters(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const clusters = [
    {
      id: 'pe-dd',
      name: 'PE Due Diligence',
      l3Agent: { name: 'Investment Memo Synthesizer', status: 'healthy', runs: 142, successRate: 98.2, cost: 8420, drift: 0.3 },
      l2Agents: [
        { name: 'Financial Health Synthesis', status: 'healthy', runs: 142, successRate: 99.1, cost: 1840, drift: 0.1 },
        { name: 'Market Position Synthesis', status: 'healthy', runs: 142, successRate: 97.4, cost: 1920, drift: 0.5 },
        { name: 'Management Quality Synthesis', status: 'warning', runs: 138, successRate: 94.2, cost: 1680, drift: 2.1 },
        { name: 'Risk Factor Synthesis', status: 'healthy', runs: 142, successRate: 98.5, cost: 1450, drift: 0.4 },
      ],
      l1Agents: [
        { name: 'Document Ingestion', runs: 4280 },
        { name: 'Financial Extraction', runs: 3940 },
        { name: 'Market Data Retrieval', runs: 2120 },
        { name: 'Comp Set Analysis', runs: 1860 },
      ],
      owner: 'Apollo Global',
      env: 'production',
    },
    {
      id: 'ticket-ops',
      name: 'Customer Ticket Operations',
      l3Agent: { name: 'Ticket Resolution Coordinator', status: 'healthy', runs: 54, successRate: 96.3, cost: 320, drift: 0.8 },
      l2Agents: [
        { name: 'Ticket Classifier', status: 'healthy', runs: 54, successRate: 96.3, cost: 84, drift: 0.6 },
        { name: 'Vector Context Retrieval', status: 'healthy', runs: 54, successRate: 100, cost: 62, drift: 0.0 },
        { name: 'Graph Context Retrieval', status: 'healthy', runs: 54, successRate: 98.1, cost: 71, drift: 0.2 },
      ],
      l1Agents: [
        { name: 'Ticket Retriever', runs: 54 },
      ],
      owner: 'Internal',
      env: 'production',
    },
  ];

  const totalRuns = clusters.reduce((sum, c) => sum + c.l3Agent.runs, 0);
  const totalCost = clusters.reduce((sum, c) => sum + c.l3Agent.cost, 0);
  const avgSuccess = clusters.reduce((sum, c) => sum + c.l3Agent.successRate, 0) / clusters.length;

  // Theme tokens
  const t = {
    bg: isDark ? 'bg-slate-950' : 'bg-stone-50',
    text: isDark ? 'text-slate-100' : 'text-stone-900',
    textMuted: isDark ? 'text-slate-400' : 'text-stone-500',
    textDim: isDark ? 'text-slate-500' : 'text-stone-400',
    textFaint: isDark ? 'text-slate-600' : 'text-stone-300',
    border: isDark ? 'border-slate-800' : 'border-stone-200',
    borderSoft: isDark ? 'border-slate-800/50' : 'border-stone-200/70',
    card: isDark ? 'bg-slate-900' : 'bg-white',
    cardSubtle: isDark ? 'bg-slate-900/50' : 'bg-white/80',
    cardInner: isDark ? 'bg-slate-950/40' : 'bg-stone-50/60',
    hover: isDark ? 'hover:bg-slate-800/50' : 'hover:bg-stone-100',
    hoverStrong: isDark ? 'hover:bg-slate-800' : 'hover:bg-stone-100',
    input: isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-stone-300',
    chip: isDark ? 'bg-slate-800/50 border-slate-700/50' : 'bg-stone-100 border-stone-200',
    chipText: isDark ? 'text-slate-300' : 'text-stone-700',
    activeNav: isDark ? 'bg-slate-800 text-white' : 'bg-stone-900 text-white',
    inactiveNav: isDark ? 'text-slate-400 hover:text-slate-200' : 'text-stone-500 hover:text-stone-900',
    avatar: isDark ? 'from-amber-400 to-rose-500' : 'from-amber-500 to-rose-600',
  };

  const StatusDot = ({ status }) => {
    const colors = {
      healthy: 'bg-emerald-500',
      warning: 'bg-amber-500',
      error: 'bg-rose-500',
    };
    return <div className={`w-2 h-2 rounded-full ${colors[status]} ${status === 'warning' ? 'animate-pulse' : ''}`} />;
  };

  return (
    <div className={`min-h-screen ${t.bg} ${t.text} font-sans transition-colors`}>
      {/* Top nav */}
      <div className={`border-b ${t.border} ${t.cardSubtle} backdrop-blur sticky top-0 z-10`}>
        <div className="px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-md bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-semibold text-sm text-white">J</div>
              <span className="font-semibold text-[15px] tracking-tight">Jarvis</span>
              <span className={`text-xs px-2 py-0.5 rounded ${isDark ? 'bg-slate-800 text-slate-400' : 'bg-stone-100 text-stone-500'}`}>Turing Intelligence</span>
            </div>
            <nav className="flex items-center gap-1 text-sm">
              {[
                { id: 'org', label: 'Organization', icon: Layers },
                { id: 'library', label: 'Prompt Library', icon: FileText },
                { id: 'admin', label: 'Admin', icon: Shield },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveNav(item.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md transition ${activeNav === item.id ? t.activeNav : t.inactiveNav}`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setTheme(isDark ? 'light' : 'dark')} className={`p-2 rounded-md ${t.inactiveNav} ${t.hover} transition`} title="Toggle theme">
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button className={`p-2 rounded-md ${t.inactiveNav} ${t.hover} transition`}><Bell className="w-4 h-4" /></button>
            <button className={`p-2 rounded-md ${t.inactiveNav} ${t.hover} transition`}><Settings className="w-4 h-4" /></button>
            <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${t.avatar} flex items-center justify-center text-xs font-semibold text-white ml-1`}>RR</div>
          </div>
        </div>
      </div>

      {activeNav === 'org' && (
        <OrganizationView 
          t={t}
          isDark={isDark}
          clusters={clusters}
          totalRuns={totalRuns}
          totalCost={totalCost}
          avgSuccess={avgSuccess}
          expandedClusters={expandedClusters}
          toggleCluster={toggleCluster}
          selectedAgent={selectedAgent}
          setSelectedAgent={setSelectedAgent}
          StatusDot={StatusDot}
          onCreateAgent={() => setShowCreateAgent(true)}
        />
      )}

      {activeNav === 'library' && <PromptLibraryView t={t} isDark={isDark} />}
      {activeNav === 'admin' && <AdminConsoleView t={t} isDark={isDark} adminTab={adminTab} setAdminTab={setAdminTab} />}

      {showCreateAgent && <CreateAgentModal t={t} isDark={isDark} onClose={() => setShowCreateAgent(false)} />}
    </div>
  );
}

// ====== ORGANIZATION VIEW ======
function OrganizationView({ t, isDark, clusters, totalRuns, totalCost, avgSuccess, expandedClusters, toggleCluster, selectedAgent, setSelectedAgent, StatusDot, onCreateAgent }) {
  return (
    <div className="px-6 py-8 max-w-[1600px] mx-auto">
      <div className="flex items-end justify-between mb-8">
        <div>
          <div className={`text-xs ${t.textDim} uppercase tracking-wider mb-1.5`}>Organization Dashboard</div>
          <h1 className="text-2xl font-semibold tracking-tight">Your agent organization</h1>
          <div className={`text-sm ${t.textMuted} mt-1.5`}>2 production clusters · 5 executive agents · 18 management agents · 47 IC agents</div>
        </div>
        <div className="flex items-center gap-2">
          <button className={`flex items-center gap-2 px-3 py-2 ${isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white border border-stone-300 hover:bg-stone-50'} rounded-md text-sm transition`}>
            <Plus className="w-4 h-4" /> New cluster
          </button>
          <button onClick={onCreateAgent} className="flex items-center gap-2 px-3 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-md text-sm font-medium transition text-white">
            <Plus className="w-4 h-4" /> New agent
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 mb-6">
        <KpiCard t={t} label="Runs (7d)" value={totalRuns.toLocaleString()} delta="+18% vs prior week" Icon={Activity} positive />
        <KpiCard t={t} label="Success rate" value={`${avgSuccess.toFixed(1)}%`} delta="+0.4 pts" Icon={CheckCircle2} positive />
        <KpiCard t={t} label="Spend (MTD)" value={`$${totalCost.toLocaleString()}`} delta={`of $14,000 budget · 62% used`} Icon={DollarSign} />
        <KpiCard t={t} label="Drift score" value="0.6" delta="vs golden set · last run 4h ago" Icon={AlertCircle} suffix="stable" />
      </div>

      <div className={`${isDark ? 'bg-amber-950/30 border-amber-900/50' : 'bg-amber-50 border-amber-200'} border rounded-lg p-4 mb-6 flex items-center justify-between`}>
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-full ${isDark ? 'bg-amber-500/20' : 'bg-amber-100'} flex items-center justify-center`}>
            <AlertTriangle className={`w-4 h-4 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
          </div>
          <div>
            <div className="text-sm font-medium">3 items need your attention</div>
            <div className={`text-xs ${t.textMuted} mt-0.5`}>1 promotion approval · 1 budget extension request · 1 drift alert on Management Quality Synthesis</div>
          </div>
        </div>
        <button className={`text-sm ${isDark ? 'text-amber-400 hover:text-amber-300' : 'text-amber-700 hover:text-amber-800'} font-medium flex items-center gap-1`}>
          Review <ArrowUpRight className="w-3 h-3" />
        </button>
      </div>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-stone-700'}`}>Agent organization</h2>
            <div className="flex items-center gap-3 text-xs">
              <Legend t={t} color="bg-emerald-500" label="L3 Executive" />
              <Legend t={t} color="bg-indigo-500" label="L2 Management" />
              <Legend t={t} color={isDark ? 'bg-slate-500' : 'bg-stone-400'} label="L1 IC" />
            </div>
          </div>

          <div className="space-y-3">
            {clusters.map(cluster => (
              <ClusterCard key={cluster.id} t={t} isDark={isDark} cluster={cluster} expanded={expandedClusters[cluster.id]} toggle={() => toggleCluster(cluster.id)} setSelectedAgent={setSelectedAgent} StatusDot={StatusDot} />
            ))}
          </div>

          <div className="mt-6">
            <h2 className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-stone-700'} mb-3 flex items-center gap-2`}>
              <GitBranch className="w-4 h-4" /> Promotion pipeline
            </h2>
            <div className={`${t.card} border ${t.border} rounded-lg p-4`}>
              <div className="flex items-center gap-2">
                {['Dev', 'Staging', 'Production'].map((env, i) => (
                  <React.Fragment key={env}>
                    <div className={`flex-1 px-3 py-2.5 ${t.chip} border rounded-md`}>
                      <div className={`text-[10px] uppercase tracking-wider ${t.textDim}`}>{env}</div>
                      <div className="text-sm font-medium mt-0.5">{i === 0 ? '4 agents' : i === 1 ? '2 agents' : '23 agents'}</div>
                    </div>
                    {i < 2 && (
                      <div className="flex flex-col items-center px-1">
                        <div className={`text-[10px] ${t.textDim} mb-0.5`}>{i === 0 ? 'auto' : 'approval'}</div>
                        <ChevronRight className={`w-4 h-4 ${t.textFaint}`} />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
              <div className={`mt-3 pt-3 border-t ${t.border} flex items-center justify-between text-xs`}>
                <div className={`${t.textMuted} flex items-center gap-2`}>
                  <Clock className="w-3 h-3" />
                  Pending: <span className={isDark ? 'text-amber-400' : 'text-amber-600'}>Risk Factor Synthesis v2.4</span> awaiting approval (Staging → Prod)
                </div>
                <button className={`${isDark ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-700'} font-medium`}>Review eval report →</button>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-4 space-y-4">
          {selectedAgent ? (
            <AgentDetailPanel t={t} isDark={isDark} agent={selectedAgent} onClose={() => setSelectedAgent(null)} />
          ) : (
            <ActivityPanel t={t} isDark={isDark} />
          )}
          <CostBreakdownPanel t={t} isDark={isDark} />
          <QuickActions t={t} isDark={isDark} onCreateAgent={onCreateAgent} />
        </div>
      </div>
    </div>
  );
}

function KpiCard({ t, label, value, delta, Icon, positive, suffix }) {
  return (
    <div className={`${t.card} border ${t.border} rounded-lg p-4`}>
      <div className="flex items-center justify-between mb-2">
        <span className={`text-xs ${t.textDim} uppercase tracking-wider`}>{label}</span>
        <Icon className={`w-4 h-4 ${t.textFaint}`} />
      </div>
      <div className="text-2xl font-semibold tracking-tight flex items-center gap-2">
        {value} {suffix && <span className="text-xs font-normal text-emerald-500">{suffix}</span>}
      </div>
      <div className={`flex items-center gap-1 text-xs mt-1.5 ${positive ? 'text-emerald-500' : t.textMuted}`}>
        {positive && <TrendingUp className="w-3 h-3" />} {delta}
      </div>
    </div>
  );
}

function Legend({ t, color, label }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className={`w-2 h-2 rounded-full ${color}`} />
      <span className={t.textMuted}>{label}</span>
    </div>
  );
}

function ClusterCard({ t, isDark, cluster, expanded, toggle, setSelectedAgent, StatusDot }) {
  return (
    <div className={`${t.card} border ${t.border} rounded-lg overflow-hidden`}>
      <button onClick={toggle} className={`w-full px-4 py-3.5 flex items-center justify-between ${t.hover} transition`}>
        <div className="flex items-center gap-3">
          {expanded ? <ChevronDown className={`w-4 h-4 ${t.textDim}`} /> : <ChevronRight className={`w-4 h-4 ${t.textDim}`} />}
          <div className="text-left">
            <div className="font-medium text-sm flex items-center gap-2">
              {cluster.name}
              <span className={`text-[10px] px-1.5 py-0.5 rounded ${isDark ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-emerald-50 text-emerald-700 border-emerald-200'} border uppercase tracking-wider`}>Prod</span>
            </div>
            <div className={`text-xs ${t.textDim} mt-0.5`}>{cluster.owner} · {cluster.l1Agents.length} IC + {cluster.l2Agents.length} mgmt + 1 exec</div>
          </div>
        </div>
        <div className="flex items-center gap-6 text-xs">
          <div className="text-right"><div className={t.textMuted}>{cluster.l3Agent.runs} runs</div><div className={t.textFaint}>7d</div></div>
          <div className="text-right"><div className="text-emerald-500 font-medium">{cluster.l3Agent.successRate}%</div><div className={t.textFaint}>success</div></div>
          <div className="text-right"><div className={t.textMuted}>${cluster.l3Agent.cost.toLocaleString()}</div><div className={t.textFaint}>MTD</div></div>
        </div>
      </button>

      {expanded && (
        <div className={`border-t ${t.border} ${t.cardInner}`}>
          <div className={`px-4 py-3 border-b ${t.borderSoft}`}>
            <div className={`text-[10px] uppercase tracking-wider ${t.textDim} mb-2`}>Executive · L3</div>
            <button onClick={() => setSelectedAgent(cluster.l3Agent)} className={`w-full flex items-center justify-between p-3 rounded-md ${isDark ? 'bg-emerald-500/5 border-emerald-500/20 hover:bg-emerald-500/10' : 'bg-emerald-50/50 border-emerald-200 hover:bg-emerald-50'} border transition`}>
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-md ${isDark ? 'bg-emerald-500/20' : 'bg-emerald-100'} flex items-center justify-center`}>
                  <Briefcase className={`w-4 h-4 ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`} />
                </div>
                <div className="text-left">
                  <div className="text-sm font-medium">{cluster.l3Agent.name}</div>
                  <div className={`text-xs ${t.textDim}`}>Synthesizes {cluster.l2Agents.length} management outputs into final memo</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <StatusDot status={cluster.l3Agent.status} />
                <span className={`text-xs ${t.textMuted}`}>drift {cluster.l3Agent.drift}</span>
              </div>
            </button>
          </div>

          <div className={`px-4 py-3 border-b ${t.borderSoft}`}>
            <div className={`text-[10px] uppercase tracking-wider ${t.textDim} mb-2`}>Management · L2 · {cluster.l2Agents.length} agents</div>
            <div className="grid grid-cols-2 gap-2">
              {cluster.l2Agents.map((agent, i) => {
                const isWarning = agent.status === 'warning';
                return (
                  <button key={i} onClick={() => setSelectedAgent(agent)} className={`flex items-center justify-between p-2.5 rounded-md border transition text-left ${
                    isWarning 
                      ? (isDark ? 'bg-amber-500/5 border-amber-500/30 hover:bg-amber-500/10' : 'bg-amber-50/50 border-amber-200 hover:bg-amber-50')
                      : (isDark ? 'bg-indigo-500/5 border-indigo-500/20 hover:bg-indigo-500/10' : 'bg-indigo-50/50 border-indigo-200 hover:bg-indigo-50')
                  }`}>
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className={`w-7 h-7 rounded flex items-center justify-center flex-shrink-0 ${
                        isWarning 
                          ? (isDark ? 'bg-amber-500/20' : 'bg-amber-100')
                          : (isDark ? 'bg-indigo-500/20' : 'bg-indigo-100')
                      }`}>
                        <Users className={`w-3.5 h-3.5 ${
                          isWarning 
                            ? (isDark ? 'text-amber-400' : 'text-amber-700')
                            : (isDark ? 'text-indigo-400' : 'text-indigo-700')
                        }`} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-medium truncate">{agent.name}</div>
                        <div className={`text-[10px] ${t.textDim}`}>{agent.successRate}% · ${agent.cost}</div>
                      </div>
                    </div>
                    <StatusDot status={agent.status} />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="px-4 py-3">
            <div className={`text-[10px] uppercase tracking-wider ${t.textDim} mb-2`}>Individual contributors · L1 · {cluster.l1Agents.length} agents · {cluster.l1Agents.reduce((s,a)=>s+a.runs,0).toLocaleString()} aggregated runs</div>
            <div className="flex flex-wrap gap-1.5">
              {cluster.l1Agents.map((agent, i) => (
                <div key={i} className={`flex items-center gap-2 px-2.5 py-1.5 ${t.chip} border rounded text-xs ${t.hoverStrong} transition cursor-pointer`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${isDark ? 'bg-slate-500' : 'bg-stone-400'}`} />
                  <span className={t.chipText}>{agent.name}</span>
                  <span className={t.textDim}>{agent.runs.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AgentDetailPanel({ t, isDark, agent, onClose }) {
  return (
    <div className={`${t.card} border ${t.border} rounded-lg p-4`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className={`text-[10px] uppercase tracking-wider ${t.textDim}`}>Agent detail</div>
          <div className="font-medium mt-1">{agent.name}</div>
        </div>
        <button onClick={onClose} className={`${t.textDim} hover:${t.text} text-xs`}>Close</button>
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <Stat t={t} isDark={isDark} label="Runs (7d)" value={agent.runs} />
        <Stat t={t} isDark={isDark} label="Success" value={`${agent.successRate}%`} positive />
        <Stat t={t} isDark={isDark} label="Cost MTD" value={`$${agent.cost?.toLocaleString()}`} />
        <Stat t={t} isDark={isDark} label="Drift score" value={agent.drift} warning={agent.drift > 1} />
      </div>
      {agent.status === 'warning' && (
        <div className={`mt-3 p-3 ${isDark ? 'bg-amber-500/10 border-amber-500/30' : 'bg-amber-50 border-amber-200'} border rounded-md text-xs`}>
          <div className="flex items-start gap-2">
            <AlertTriangle className={`w-3.5 h-3.5 ${isDark ? 'text-amber-400' : 'text-amber-600'} flex-shrink-0 mt-0.5`} />
            <div>
              <div className={`font-medium ${isDark ? 'text-amber-300' : 'text-amber-800'}`}>Quality drift detected</div>
              <div className={`${t.textMuted} mt-1`}>Pass rate on golden set down 2.1 pts over last 72h. Consider retraining or routing to fallback model.</div>
            </div>
          </div>
        </div>
      )}
      <button className={`w-full mt-3 py-2 ${isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-stone-100 hover:bg-stone-200'} rounded-md text-xs font-medium transition`}>View runs & traces</button>
    </div>
  );
}

function Stat({ t, isDark, label, value, positive, warning }) {
  return (
    <div className={`${isDark ? 'bg-slate-800/50' : 'bg-stone-50'} rounded p-2.5`}>
      <div className={t.textDim}>{label}</div>
      <div className={`text-sm font-medium mt-0.5 ${positive ? 'text-emerald-500' : warning ? 'text-amber-500' : ''}`}>{value}</div>
    </div>
  );
}

function ActivityPanel({ t, isDark }) {
  const items = [
    { time: '12m ago', text: 'PE Due Diligence completed run for Project Atlas', tone: 'success' },
    { time: '1h ago', text: 'Drift alert on Management Quality Synthesis', tone: 'warning' },
    { time: '3h ago', text: 'Risk Factor Synthesis v2.4 promoted to Staging', tone: 'info' },
    { time: '5h ago', text: 'Budget extension approved for Ticket Operations', tone: 'info' },
    { time: '8h ago', text: 'New cluster "Onboarding Acceleration" created', tone: 'info' },
  ];
  return (
    <div className={`${t.card} border ${t.border} rounded-lg p-4`}>
      <div className={`text-[10px] uppercase tracking-wider ${t.textDim} mb-3`}>Recent activity</div>
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="flex gap-3 text-xs">
            <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${item.tone === 'success' ? 'bg-emerald-500' : item.tone === 'warning' ? 'bg-amber-500' : isDark ? 'bg-slate-500' : 'bg-stone-400'}`} />
            <div className="flex-1">
              <div className={isDark ? 'text-slate-300' : 'text-stone-700'}>{item.text}</div>
              <div className={`${t.textFaint} mt-0.5`}>{item.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CostBreakdownPanel({ t, isDark }) {
  const providers = [
    { name: 'Anthropic Claude', amount: 5240, pct: 60, color: 'bg-orange-500' },
    { name: 'OpenAI GPT', amount: 2180, pct: 25, color: 'bg-emerald-500' },
    { name: 'Internal models', amount: 1300, pct: 15, color: 'bg-indigo-500' },
  ];
  return (
    <div className={`${t.card} border ${t.border} rounded-lg p-4`}>
      <div className="flex items-center justify-between mb-3">
        <div className={`text-[10px] uppercase tracking-wider ${t.textDim}`}>Spend by provider · MTD</div>
        <button className={`text-[10px] ${isDark ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-700'}`}>Optimize →</button>
      </div>
      <div className="space-y-2.5">
        {providers.map((p, i) => (
          <div key={i}>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className={isDark ? 'text-slate-300' : 'text-stone-700'}>{p.name}</span>
              <span className={t.textDim}>${p.amount.toLocaleString()}</span>
            </div>
            <div className={`h-1.5 ${isDark ? 'bg-slate-800' : 'bg-stone-200'} rounded-full overflow-hidden`}>
              <div className={`h-full ${p.color}`} style={{ width: `${p.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className={`mt-3 pt-3 border-t ${t.border} flex items-start gap-2 text-xs`}>
        <Zap className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
        <div className={t.textMuted}>
          <span className={`${isDark ? 'text-amber-300' : 'text-amber-700'} font-medium`}>Optimization available:</span> Switching Ticket Classifier from Opus to Sonnet would save ~$320/mo at equivalent quality.
        </div>
      </div>
    </div>
  );
}

function QuickActions({ t, isDark, onCreateAgent }) {
  const actions = [
    { icon: Plus, label: 'Create new agent', onClick: onCreateAgent },
    { icon: FileText, label: 'Browse prompt library (47)' },
    { icon: Search, label: 'Run ad-hoc agent task' },
    { icon: Shield, label: 'Review approval queue (3)' },
  ];
  return (
    <div className={`${t.card} border ${t.border} rounded-lg p-4`}>
      <div className={`text-[10px] uppercase tracking-wider ${t.textDim} mb-3`}>Quick actions</div>
      <div className="space-y-1">
        {actions.map((a, i) => (
          <button key={i} onClick={a.onClick} className={`w-full flex items-center gap-2.5 px-2.5 py-2 ${t.hover} rounded text-xs ${isDark ? 'text-slate-300' : 'text-stone-700'} transition`}>
            <a.icon className={`w-3.5 h-3.5 ${t.textDim}`} />
            {a.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ====== CREATE AGENT MODAL ======
function CreateAgentModal({ t, isDark, onClose }) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [level, setLevel] = useState('L1');
  const [parentCluster, setParentCluster] = useState('');
  const [dataSources, setDataSources] = useState([]);
  const [budget, setBudget] = useState(500);

  const detectedCapabilities = description.toLowerCase().includes('document') || description.toLowerCase().includes('pdf')
    ? ['ocr', 'planning']
    : description.toLowerCase().includes('research') || description.toLowerCase().includes('market')
    ? ['web_search', 'planning']
    : description.toLowerCase().includes('image') || description.toLowerCase().includes('chart')
    ? ['multimodal', 'ocr']
    : ['planning'];

  const stepValid = step === 1 ? name && description : step === 2 ? dataSources.length > 0 : true;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className={`${t.card} border ${t.border} rounded-xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl`}>
        <div className={`px-6 py-4 border-b ${t.border} flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-md ${isDark ? 'bg-indigo-500/20' : 'bg-indigo-100'} flex items-center justify-center`}>
              <Sparkles className={`w-4 h-4 ${isDark ? 'text-indigo-400' : 'text-indigo-700'}`} />
            </div>
            <div>
              <div className="font-medium">Create new agent</div>
              <div className={`text-xs ${t.textDim}`}>Step {step} of 3</div>
            </div>
          </div>
          <button onClick={onClose} className={`${t.textDim} hover:${t.text}`}><X className="w-5 h-5" /></button>
        </div>

        <div className={`px-6 py-3 border-b ${t.border} flex items-center gap-2`}>
          {[
            { n: 1, label: 'Basics' },
            { n: 2, label: 'Data sources' },
            { n: 3, label: 'Review' },
          ].map((s, i) => (
            <React.Fragment key={s.n}>
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs ${
                step === s.n 
                  ? (isDark ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-indigo-50 text-indigo-700 border border-indigo-200')
                  : step > s.n 
                    ? 'text-emerald-500'
                    : t.textDim
              }`}>
                {step > s.n ? <Check className="w-3 h-3" /> : <span className="w-4 h-4 rounded-full border border-current text-[10px] flex items-center justify-center">{s.n}</span>}
                {s.label}
              </div>
              {i < 2 && <div className={`flex-1 h-px ${isDark ? 'bg-slate-800' : 'bg-stone-200'}`} />}
            </React.Fragment>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <label className={`text-xs ${t.textMuted} uppercase tracking-wider block mb-2`}>Agent name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Earnings Call Analyzer" className={`w-full ${t.input} border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 ${t.text}`} />
              </div>

              <div>
                <label className={`text-xs ${t.textMuted} uppercase tracking-wider block mb-2`}>What should this agent do?</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="e.g. Extract key metrics, sentiment, and forward guidance from quarterly earnings call transcripts" rows={3} className={`w-full ${t.input} border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 resize-none ${t.text}`} />
                <div className={`text-[11px] ${t.textDim} mt-1.5`}>Describe the task in plain language. Jarvis will infer the right capabilities.</div>
              </div>

              <div>
                <label className={`text-xs ${t.textMuted} uppercase tracking-wider block mb-2`}>Organizational level</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'L1', label: 'L1 — IC', desc: 'Single task, narrow scope' },
                    { id: 'L2', label: 'L2 — Management', desc: 'Synthesizes IC outputs' },
                    { id: 'L3', label: 'L3 — Executive', desc: 'Cross-cluster decisions' },
                  ].map(l => (
                    <button key={l.id} onClick={() => setLevel(l.id)} className={`p-3 rounded-md border text-left transition ${
                      level === l.id 
                        ? (isDark ? 'bg-indigo-500/10 border-indigo-500/40' : 'bg-indigo-50 border-indigo-300')
                        : (isDark ? 'bg-slate-800/50 border-slate-700 hover:border-slate-600' : 'bg-stone-50 border-stone-200 hover:border-stone-300')
                    }`}>
                      <div className="text-sm font-medium">{l.label}</div>
                      <div className={`text-[11px] ${t.textDim} mt-0.5`}>{l.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className={`text-xs ${t.textMuted} uppercase tracking-wider block mb-2`}>Parent cluster</label>
                <select value={parentCluster} onChange={(e) => setParentCluster(e.target.value)} className={`w-full ${t.input} border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 ${t.text}`}>
                  <option value="">Select a cluster…</option>
                  <option value="pe-dd">PE Due Diligence (Apollo Global)</option>
                  <option value="ticket-ops">Customer Ticket Operations (Internal)</option>
                  <option value="new">+ Create new cluster</option>
                </select>
              </div>

              {description && (
                <div className={`p-4 ${isDark ? 'bg-indigo-500/5 border-indigo-500/20' : 'bg-indigo-50/50 border-indigo-200'} border rounded-lg`}>
                  <div className={`flex items-center gap-2 text-xs ${isDark ? 'text-indigo-300' : 'text-indigo-700'} font-medium mb-2`}>
                    <Sparkles className="w-3.5 h-3.5" /> Auto-detected capabilities
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {detectedCapabilities.includes('planning') && <Capability isDark={isDark} icon={Brain} label="Planning" />}
                    {detectedCapabilities.includes('web_search') && <Capability isDark={isDark} icon={Globe} label="Web Search" />}
                    {detectedCapabilities.includes('ocr') && <Capability isDark={isDark} icon={Eye} label="OCR" />}
                    {detectedCapabilities.includes('multimodal') && <Capability isDark={isDark} icon={Image} label="Multimodal" />}
                  </div>
                  <div className={`text-[11px] ${t.textDim} mt-2`}>You can override these in advanced settings.</div>
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <div className={`text-xs ${t.textMuted} uppercase tracking-wider mb-2`}>Connect data sources</div>
                <div className={`text-sm ${t.textDim} mb-4`}>Select what this agent should have access to. Sources can be swapped between Dev/Staging/Prod environments.</div>
              </div>

              <div className="space-y-2">
                {[
                  { id: 'gdrive', name: 'Google Drive — Apollo Deal Folder', type: 'Document store', icon: FileText },
                  { id: 'snowflake', name: 'Snowflake — Financials Warehouse', type: 'Database', icon: Database },
                  { id: 'web', name: 'Web Search', type: 'External API', icon: Globe },
                  { id: 'pinecone', name: 'Pinecone — Industry Knowledge Base', type: 'Vector store', icon: Layers },
                  { id: 'graph', name: 'Neo4j — Company Relationships', type: 'Graph database', icon: GitBranch },
                ].map(src => {
                  const checked = dataSources.includes(src.id);
                  return (
                    <label key={src.id} className={`flex items-center gap-3 p-3 rounded-md border cursor-pointer transition ${
                      checked 
                        ? (isDark ? 'bg-indigo-500/10 border-indigo-500/40' : 'bg-indigo-50 border-indigo-300')
                        : (isDark ? 'bg-slate-800/50 border-slate-700 hover:border-slate-600' : 'bg-stone-50 border-stone-200 hover:border-stone-300')
                    }`}>
                      <input type="checkbox" checked={checked} onChange={() => setDataSources(prev => prev.includes(src.id) ? prev.filter(x => x !== src.id) : [...prev, src.id])} className="hidden" />
                      <div className={`w-5 h-5 rounded border flex items-center justify-center ${checked ? 'bg-indigo-500 border-indigo-500' : (isDark ? 'border-slate-600' : 'border-stone-300')}`}>
                        {checked && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <div className={`w-8 h-8 rounded ${isDark ? 'bg-slate-700/50' : 'bg-stone-100'} flex items-center justify-center`}>
                        <src.icon className={`w-4 h-4 ${t.textMuted}`} />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium">{src.name}</div>
                        <div className={`text-[11px] ${t.textDim}`}>{src.type}</div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div>
                <div className={`text-xs ${t.textMuted} uppercase tracking-wider mb-3`}>Review configuration</div>
                <div className={`${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-stone-50 border-stone-200'} border rounded-lg p-4 space-y-3 text-sm`}>
                  <div className="flex justify-between"><span className={t.textDim}>Name</span><span>{name || '—'}</span></div>
                  <div className="flex justify-between"><span className={t.textDim}>Level</span><span>{level}</span></div>
                  <div className="flex justify-between"><span className={t.textDim}>Parent cluster</span><span>{parentCluster || '—'}</span></div>
                  <div className="flex justify-between"><span className={t.textDim}>Capabilities</span><span>{detectedCapabilities.join(', ')}</span></div>
                  <div className="flex justify-between"><span className={t.textDim}>Data sources</span><span>{dataSources.length} connected</span></div>
                  <div className="flex justify-between"><span className={t.textDim}>Initial environment</span><span className="text-emerald-500">Dev</span></div>
                </div>
              </div>

              <div>
                <label className={`text-xs ${t.textMuted} uppercase tracking-wider block mb-2`}>Budget cap (per month)</label>
                <div className="flex items-center gap-3">
                  <input type="range" min="100" max="5000" step="100" value={budget} onChange={(e) => setBudget(Number(e.target.value))} className="flex-1 accent-indigo-500" />
                  <div className="text-sm font-medium w-20 text-right">${budget}</div>
                </div>
                <div className={`text-[11px] ${t.textDim} mt-2 flex items-start gap-1.5`}>
                  <Lock className="w-3 h-3 mt-0.5 flex-shrink-0" />
                  Hard cap. Agent execution halts at 100% and requires explicit approval to extend. Alert at 70%.
                </div>
              </div>

              <div className={`p-3 ${isDark ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-emerald-50 border-emerald-200'} border rounded-lg flex items-start gap-2 text-xs`}>
                <Shield className={`w-4 h-4 ${isDark ? 'text-emerald-400' : 'text-emerald-700'} flex-shrink-0 mt-0.5`} />
                <div>
                  <div className={`font-medium ${isDark ? 'text-emerald-300' : 'text-emerald-800'}`}>Will be created in Dev environment</div>
                  <div className={`${t.textMuted} mt-1`}>Promotion to Staging and Production requires evaluation report and approval from your project's designated approver.</div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className={`px-6 py-4 border-t ${t.border} flex items-center justify-between`}>
          <button onClick={() => step > 1 ? setStep(step - 1) : onClose()} className={`text-sm ${t.textMuted} hover:${t.text} flex items-center gap-1`}>
            <ArrowLeft className="w-3.5 h-3.5" /> {step > 1 ? 'Back' : 'Cancel'}
          </button>
          <button onClick={() => step < 3 ? setStep(step + 1) : onClose()} disabled={!stepValid} className={`px-4 py-2 rounded-md text-sm font-medium transition ${stepValid ? 'bg-indigo-600 hover:bg-indigo-500 text-white' : (isDark ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-stone-200 text-stone-400 cursor-not-allowed')}`}>
            {step < 3 ? 'Continue' : 'Create agent'}
          </button>
        </div>
      </div>
    </div>
  );
}

function Capability({ isDark, icon: Icon, label }) {
  return (
    <div className={`flex items-center gap-1.5 px-2 py-1 ${isDark ? 'bg-indigo-500/20 border-indigo-500/30 text-indigo-200' : 'bg-indigo-100 border-indigo-200 text-indigo-800'} border rounded text-xs`}>
      <Icon className="w-3 h-3" /> {label}
    </div>
  );
}

// ====== PROMPT LIBRARY ======
function PromptLibraryView({ t, isDark }) {
  const categories = ['All', 'Due Diligence', 'Customer Support', 'Finance', 'Operations', 'Personal'];
  const [selectedCat, setSelectedCat] = useState('All');

  const prompts = [
    { name: 'Investment Memo Template', cat: 'Due Diligence', scope: 'Org', uses: 142, owner: 'Apollo Global' },
    { name: 'Comp Set Builder', cat: 'Due Diligence', scope: 'Org', uses: 89, owner: 'Apollo Global' },
    { name: 'Management Quality Scorecard', cat: 'Due Diligence', scope: 'Project', uses: 56, owner: 'Apollo Global' },
    { name: 'Earnings Call Summarizer', cat: 'Finance', scope: 'Org', uses: 220, owner: 'Internal' },
    { name: 'Customer Sentiment Analyzer', cat: 'Customer Support', scope: 'Org', uses: 1840, owner: 'Internal' },
    { name: 'SLA Breach Triage', cat: 'Customer Support', scope: 'Project', uses: 340, owner: 'Internal' },
  ];

  const filtered = selectedCat === 'All' ? prompts : prompts.filter(p => p.cat === selectedCat);

  return (
    <div className="px-6 py-8 max-w-[1600px] mx-auto">
      <div className="flex items-end justify-between mb-8">
        <div>
          <div className={`text-xs ${t.textDim} uppercase tracking-wider mb-1.5`}>Prompt Library</div>
          <h1 className="text-2xl font-semibold tracking-tight">Reusable prompts across your organization</h1>
          <div className={`text-sm ${t.textMuted} mt-1.5`}>47 prompts · 6 categories · Org-wide and project-scoped</div>
        </div>
        <button className="flex items-center gap-2 px-3 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-md text-sm font-medium transition text-white">
          <Plus className="w-4 h-4" /> New prompt
        </button>
      </div>

      <div className="flex items-center gap-2 mb-4 flex-wrap">
        {categories.map(c => (
          <button key={c} onClick={() => setSelectedCat(c)} className={`px-3 py-1.5 rounded-md text-sm transition ${
            selectedCat === c 
              ? (isDark ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-indigo-50 text-indigo-700 border border-indigo-200')
              : `${t.textMuted} ${t.hover}`
          }`}>
            {c}
          </button>
        ))}
      </div>

      <div className={`${t.card} border ${t.border} rounded-lg overflow-hidden`}>
        <table className="w-full text-sm">
          <thead>
            <tr className={`border-b ${t.border} text-xs ${t.textDim} uppercase tracking-wider`}>
              <th className="text-left px-5 py-3 font-medium">Name</th>
              <th className="text-left px-5 py-3 font-medium">Category</th>
              <th className="text-left px-5 py-3 font-medium">Scope</th>
              <th className="text-left px-5 py-3 font-medium">Owner</th>
              <th className="text-right px-5 py-3 font-medium">Uses</th>
              <th className="w-10"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={i} className={`border-b ${t.borderSoft} ${t.hover}`}>
                <td className="px-5 py-3 font-medium">{p.name}</td>
                <td className={`px-5 py-3 ${t.textMuted}`}>{p.cat}</td>
                <td className="px-5 py-3"><span className={`text-xs px-2 py-0.5 rounded ${p.scope === 'Org' ? (isDark ? 'bg-indigo-500/10 text-indigo-300' : 'bg-indigo-50 text-indigo-700') : (isDark ? 'bg-slate-700/50 text-slate-400' : 'bg-stone-100 text-stone-600')}`}>{p.scope}</span></td>
                <td className={`px-5 py-3 ${t.textMuted}`}>{p.owner}</td>
                <td className={`px-5 py-3 text-right ${t.textMuted}`}>{p.uses.toLocaleString()}</td>
                <td className="px-5 py-3"><button className={`${t.textDim} hover:${t.text}`}><MoreVertical className="w-4 h-4" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ====== ADMIN CONSOLE ======
function AdminConsoleView({ t, isDark, adminTab, setAdminTab }) {
  return (
    <div className="px-6 py-8 max-w-[1600px] mx-auto">
      <div className="mb-8">
        <div className={`text-xs ${t.textDim} uppercase tracking-wider mb-1.5`}>Admin Console</div>
        <h1 className="text-2xl font-semibold tracking-tight">Org-wide governance</h1>
        <div className={`text-sm ${t.textMuted} mt-1.5`}>Cost, identity, access, and security across your Jarvis deployment</div>
      </div>

      <div className={`border-b ${t.border} mb-6`}>
        <div className="flex items-center gap-1">
          {[
            { id: 'finops', label: 'FinOps', icon: DollarSign },
            { id: 'iam', label: 'IAM & Users', icon: Users },
            { id: 'access', label: 'Access Control', icon: Lock },
            { id: 'audit', label: 'Audit Log', icon: FileText },
            { id: 'security', label: 'Security', icon: Shield },
          ].map(tab => (
            <button key={tab.id} onClick={() => setAdminTab(tab.id)} className={`flex items-center gap-2 px-4 py-2.5 text-sm border-b-2 transition ${adminTab === tab.id ? `border-indigo-500 ${t.text}` : `border-transparent ${t.inactiveNav}`}`}>
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {adminTab === 'finops' && <FinOpsTab t={t} isDark={isDark} />}
      {adminTab === 'iam' && <IamTab t={t} isDark={isDark} />}
      {adminTab === 'access' && <AccessTab t={t} isDark={isDark} />}
      {adminTab === 'audit' && <AuditTab t={t} isDark={isDark} />}
      {adminTab === 'security' && <SecurityTab t={t} isDark={isDark} />}
    </div>
  );
}

function FinOpsTab({ t, isDark }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-3">
        <KpiCard t={t} label="Total spend MTD" value="$8,740" delta="of $14,000 budget" Icon={DollarSign} />
        <KpiCard t={t} label="Forecast EOM" value="$12,920" delta="92% of budget" Icon={TrendingUp} />
        <KpiCard t={t} label="Cost per run" value="$0.045" delta="-12% vs prior month" Icon={Activity} positive />
        <KpiCard t={t} label="Optimization saved" value="$1,840" delta="YTD via routing" Icon={Zap} positive />
      </div>

      <div className="grid grid-cols-12 gap-4">
        <div className={`col-span-8 ${t.card} border ${t.border} rounded-lg p-5`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-medium">Spend by cluster · MTD</div>
              <div className={`text-xs ${t.textDim} mt-0.5`}>Drill into any cluster to see per-agent breakdown</div>
            </div>
            <button className={`text-xs ${isDark ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-700'} flex items-center gap-1`}>
              <Download className="w-3 h-3" /> Export
            </button>
          </div>
          <div className="space-y-3">
            {[
              { name: 'PE Due Diligence', spend: 8420, budget: 10000, color: 'bg-emerald-500' },
              { name: 'Customer Ticket Operations', spend: 320, budget: 1000, color: 'bg-indigo-500' },
              { name: 'Onboarding Acceleration (Dev)', spend: 0, budget: 3000, color: isDark ? 'bg-slate-500' : 'bg-stone-400' },
            ].map((c, i) => (
              <div key={i}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="font-medium">{c.name}</span>
                  <span className={t.textMuted}>${c.spend.toLocaleString()} <span className={t.textFaint}>/ ${c.budget.toLocaleString()}</span></span>
                </div>
                <div className={`h-2 ${isDark ? 'bg-slate-800' : 'bg-stone-100'} rounded-full overflow-hidden`}>
                  <div className={`h-full ${c.color}`} style={{ width: `${(c.spend / c.budget) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className={`mt-6 pt-5 border-t ${t.border}`}>
            <div className="font-medium mb-3">Spend by provider</div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { name: 'Anthropic', amount: 5240, pct: 60 },
                { name: 'OpenAI', amount: 2180, pct: 25 },
                { name: 'Internal', amount: 1320, pct: 15 },
              ].map((p, i) => (
                <div key={i} className={`${isDark ? 'bg-slate-800/50' : 'bg-stone-50'} rounded-lg p-3`}>
                  <div className={`text-xs ${t.textDim}`}>{p.name}</div>
                  <div className="text-lg font-semibold mt-1">${p.amount.toLocaleString()}</div>
                  <div className={`text-xs ${t.textMuted} mt-0.5`}>{p.pct}% of spend</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-4 space-y-4">
          <div className={`${t.card} border ${t.border} rounded-lg p-5`}>
            <div className="font-medium mb-3 flex items-center gap-2"><Zap className="w-4 h-4 text-amber-500" /> Optimizations</div>
            <div className="space-y-3">
              {[
                { text: 'Route Ticket Classifier from Opus → Sonnet', save: '$320/mo', confidence: 'High' },
                { text: 'Consolidate 3 redundant L1 agents in PE DD', save: '$180/mo', confidence: 'Medium' },
                { text: 'Cache repeated market data queries', save: '$95/mo', confidence: 'High' },
              ].map((o, i) => (
                <div key={i} className={`${isDark ? 'bg-slate-800/50' : 'bg-stone-50'} rounded p-3`}>
                  <div className="text-sm">{o.text}</div>
                  <div className="flex items-center justify-between mt-2 text-xs">
                    <span className="text-emerald-500 font-medium">{o.save}</span>
                    <span className={t.textDim}>{o.confidence} confidence</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`${t.card} border ${t.border} rounded-lg p-5`}>
            <div className="font-medium mb-3">Budget alerts</div>
            <div className="space-y-2 text-sm">
              <div className={`flex items-center justify-between p-2.5 ${isDark ? 'bg-amber-500/5 border-amber-500/20' : 'bg-amber-50 border-amber-200'} border rounded`}>
                <span>Onboarding Acceleration</span>
                <span className={`${isDark ? 'text-amber-400' : 'text-amber-600'} text-xs`}>at 71%</span>
              </div>
              <div className={`flex items-center justify-between p-2.5 ${isDark ? 'bg-slate-800/50' : 'bg-stone-50'} rounded`}>
                <span>PE Due Diligence</span>
                <span className={`${t.textMuted} text-xs`}>at 84%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IamTab({ t, isDark }) {
  const users = [
    { name: 'Rahul Ranjan', email: 'rahul@turing.com', role: 'Org Admin', status: 'active', lastActive: '2m ago' },
    { name: 'Sarah Chen', email: 'sarah.chen@apollo.com', role: 'Project Admin', status: 'active', lastActive: '1h ago' },
    { name: 'Mike Patel', email: 'mike.p@turing.com', role: 'Editor', status: 'active', lastActive: '3h ago' },
    { name: 'Lisa Wong', email: 'lisa@apollo.com', role: 'Approver', status: 'active', lastActive: '4h ago' },
    { name: 'David Kim', email: 'david.kim@turing.com', role: 'Runner', status: 'pending', lastActive: '—' },
    { name: 'Anna Schmidt', email: 'anna@blackrock.com', role: 'Viewer', status: 'active', lastActive: '2d ago' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-3">
        <KpiCard t={t} label="Total users" value="47" delta="+3 this month" Icon={Users} />
        <KpiCard t={t} label="Active sessions" value="12" delta="across 4 projects" Icon={Activity} />
        <KpiCard t={t} label="Pending invites" value="2" delta="awaiting acceptance" Icon={Clock} />
        <KpiCard t={t} label="SSO enrolled" value="100%" delta="all users via Okta" Icon={Shield} positive />
      </div>

      <div className={`${t.card} border ${t.border} rounded-lg overflow-hidden`}>
        <div className={`px-5 py-4 border-b ${t.border} flex items-center justify-between`}>
          <div>
            <div className="font-medium">Users & roles</div>
            <div className={`text-xs ${t.textDim} mt-0.5`}>SSO via Okta · MFA enforced for all roles</div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className={`w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 ${t.textDim}`} />
              <input placeholder="Search users…" className={`${t.input} border rounded pl-8 pr-3 py-1.5 text-sm focus:outline-none focus:border-indigo-500 ${t.text}`} />
            </div>
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 rounded text-sm font-medium transition text-white">
              <UserPlus className="w-3.5 h-3.5" /> Invite user
            </button>
          </div>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className={`border-b ${t.border} text-xs ${t.textDim} uppercase tracking-wider`}>
              <th className="text-left px-5 py-3 font-medium">User</th>
              <th className="text-left px-5 py-3 font-medium">Role</th>
              <th className="text-left px-5 py-3 font-medium">Status</th>
              <th className="text-left px-5 py-3 font-medium">Last active</th>
              <th className="w-10"></th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={i} className={`border-b ${t.borderSoft} ${t.hover}`}>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-xs font-semibold text-white">{u.name.split(' ').map(n => n[0]).join('')}</div>
                    <div>
                      <div className="font-medium">{u.name}</div>
                      <div className={`text-xs ${t.textDim}`}>{u.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3">
                  <span className={`text-xs px-2 py-1 rounded ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-stone-100 text-stone-700'}`}>{u.role}</span>
                </td>
                <td className="px-5 py-3">
                  <span className={`text-xs flex items-center gap-1.5 ${u.status === 'active' ? 'text-emerald-500' : 'text-amber-500'}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${u.status === 'active' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                    {u.status}
                  </span>
                </td>
                <td className={`px-5 py-3 ${t.textMuted} text-xs`}>{u.lastActive}</td>
                <td className="px-5 py-3"><button className={`${t.textDim} hover:${t.text}`}><MoreVertical className="w-4 h-4" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={`${t.card} border ${t.border} rounded-lg p-5`}>
        <div className="font-medium mb-1">Role definitions</div>
        <div className={`text-xs ${t.textDim} mb-4`}>Permissions are hierarchical. Each role inherits the permissions of the role below it.</div>
        <div className="grid grid-cols-5 gap-3">
          {[
            { role: 'Org Admin', desc: 'Full access · billing · all projects', perms: 'All' },
            { role: 'Project Admin', desc: 'Manage members, settings, agents', perms: 'Project-scoped' },
            { role: 'Approver', desc: 'Approve promotions and budget extensions', perms: 'Read + approve' },
            { role: 'Editor', desc: 'Create and edit agents in dev/staging', perms: 'Read + write' },
            { role: 'Viewer', desc: 'Read-only access to outputs', perms: 'Read only' },
          ].map((r, i) => (
            <div key={i} className={`${isDark ? 'bg-slate-800/50' : 'bg-stone-50'} rounded-lg p-3`}>
              <div className="text-sm font-medium">{r.role}</div>
              <div className={`text-xs ${t.textDim} mt-1`}>{r.desc}</div>
              <div className={`text-[10px] uppercase tracking-wider ${isDark ? 'text-indigo-400' : 'text-indigo-600'} mt-2`}>{r.perms}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AccessTab({ t, isDark }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-12 gap-4">
        <div className={`col-span-8 ${t.card} border ${t.border} rounded-lg overflow-hidden`}>
          <div className={`px-5 py-4 border-b ${t.border} flex items-center justify-between`}>
            <div>
              <div className="font-medium">Project access</div>
              <div className={`text-xs ${t.textDim} mt-0.5`}>Resource-level permissions · context isolation enforced</div>
            </div>
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 rounded text-sm font-medium transition text-white">
              <Plus className="w-3.5 h-3.5" /> Add policy
            </button>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className={`border-b ${t.border} text-xs ${t.textDim} uppercase tracking-wider`}>
                <th className="text-left px-5 py-3 font-medium">Project</th>
                <th className="text-left px-5 py-3 font-medium">Members</th>
                <th className="text-left px-5 py-3 font-medium">Sharing</th>
                <th className="text-left px-5 py-3 font-medium">Data isolation</th>
                <th className="w-10"></th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'PE Due Diligence', members: 8, sharing: 'Capability-only', isolation: 'Strict', client: 'Apollo Global' },
                { name: 'Customer Ticket Ops', members: 12, sharing: 'Full team', isolation: 'Standard', client: 'Internal' },
                { name: 'Onboarding Acceleration', members: 5, sharing: 'Capability-only', isolation: 'Strict', client: 'BlackRock' },
                { name: 'Earnings Analysis', members: 4, sharing: 'Project members', isolation: 'Standard', client: 'Internal' },
              ].map((p, i) => (
                <tr key={i} className={`border-b ${t.borderSoft} ${t.hover}`}>
                  <td className="px-5 py-3">
                    <div className="font-medium">{p.name}</div>
                    <div className={`text-xs ${t.textDim} mt-0.5`}>{p.client}</div>
                  </td>
                  <td className={`px-5 py-3 ${t.textMuted}`}>{p.members} users</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded ${p.sharing === 'Capability-only' ? (isDark ? 'bg-emerald-500/10 text-emerald-300' : 'bg-emerald-50 text-emerald-700') : (isDark ? 'bg-slate-700/50 text-slate-300' : 'bg-stone-100 text-stone-700')}`}>{p.sharing}</span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded ${p.isolation === 'Strict' ? (isDark ? 'bg-indigo-500/10 text-indigo-300' : 'bg-indigo-50 text-indigo-700') : (isDark ? 'bg-slate-700/50 text-slate-400' : 'bg-stone-100 text-stone-600')}`}>{p.isolation}</span>
                  </td>
                  <td className="px-5 py-3"><button className={`${t.textDim} hover:${t.text}`}><MoreVertical className="w-4 h-4" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="col-span-4 space-y-4">
          <div className={`${t.card} border ${t.border} rounded-lg p-5`}>
            <div className="font-medium mb-3">Compliance-safe sharing</div>
            <div className={`text-xs ${t.textMuted} mb-3`}>Share an agent's <span className={isDark ? 'text-emerald-300' : 'text-emerald-700'}>capabilities</span> without sharing prompts, data, or threads.</div>
            <div className="space-y-2">
              {[
                'Run-rights only',
                'No prompt visibility',
                'No thread/data access',
                'Audit trail of every invocation',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-xs">
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className={isDark ? 'text-slate-300' : 'text-stone-700'}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={`${t.card} border ${t.border} rounded-lg p-5`}>
            <div className="font-medium mb-3">Active groups</div>
            <div className="space-y-1 text-sm">
              {[
                { name: 'Apollo Deal Team', users: 8 },
                { name: 'Turing Engineering', users: 14 },
                { name: 'BlackRock BPR', users: 5 },
                { name: 'Approval Reviewers', users: 4 },
              ].map((g, i) => (
                <div key={i} className={`flex items-center justify-between py-1.5 px-2 ${t.hover} rounded`}>
                  <div className="flex items-center gap-2">
                    <Users className={`w-3.5 h-3.5 ${t.textDim}`} />
                    <span>{g.name}</span>
                  </div>
                  <span className={`text-xs ${t.textDim}`}>{g.users}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AuditTab({ t, isDark }) {
  const events = [
    { time: '12m ago', user: 'Rahul Ranjan', action: 'Promoted', target: 'Risk Factor Synthesis v2.4 → Production', tone: 'info' },
    { time: '1h ago', user: 'Sarah Chen', action: 'Approved', target: 'Budget extension for Onboarding Acceleration', tone: 'success' },
    { time: '3h ago', user: 'Mike Patel', action: 'Created', target: 'Agent: Earnings Call Analyzer (Dev)', tone: 'info' },
    { time: '5h ago', user: 'Lisa Wong', action: 'Modified', target: 'Permissions on PE Due Diligence project', tone: 'warning' },
    { time: '8h ago', user: 'System', action: 'Halted', target: 'Onboarding Acceleration (budget cap reached)', tone: 'warning' },
    { time: '1d ago', user: 'Rahul Ranjan', action: 'Invited', target: 'anna@blackrock.com as Viewer', tone: 'info' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <button className={`flex items-center gap-1.5 px-3 py-1.5 ${isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white border border-stone-300 hover:bg-stone-50'} rounded text-sm transition`}>
          <Filter className="w-3.5 h-3.5" /> Filter
        </button>
        <button className={`flex items-center gap-1.5 px-3 py-1.5 ${isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white border border-stone-300 hover:bg-stone-50'} rounded text-sm transition`}>
          <Download className="w-3.5 h-3.5" /> Export to SIEM
        </button>
        <div className={`text-xs ${t.textDim} ml-auto`}>All events retained for 7 years · SOC 2 Type II ready</div>
      </div>

      <div className={`${t.card} border ${t.border} rounded-lg overflow-hidden`}>
        <table className="w-full text-sm">
          <thead>
            <tr className={`border-b ${t.border} text-xs ${t.textDim} uppercase tracking-wider`}>
              <th className="text-left px-5 py-3 font-medium">Time</th>
              <th className="text-left px-5 py-3 font-medium">Actor</th>
              <th className="text-left px-5 py-3 font-medium">Action</th>
              <th className="text-left px-5 py-3 font-medium">Target</th>
            </tr>
          </thead>
          <tbody>
            {events.map((e, i) => (
              <tr key={i} className={`border-b ${t.borderSoft} ${t.hover}`}>
                <td className={`px-5 py-3 ${t.textMuted} text-xs whitespace-nowrap`}>{e.time}</td>
                <td className="px-5 py-3">{e.user}</td>
                <td className="px-5 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded ${e.tone === 'success' ? (isDark ? 'bg-emerald-500/10 text-emerald-300' : 'bg-emerald-50 text-emerald-700') : e.tone === 'warning' ? (isDark ? 'bg-amber-500/10 text-amber-300' : 'bg-amber-50 text-amber-700') : (isDark ? 'bg-slate-700/50 text-slate-300' : 'bg-stone-100 text-stone-700')}`}>{e.action}</span>
                </td>
                <td className={`px-5 py-3 ${isDark ? 'text-slate-300' : 'text-stone-700'}`}>{e.target}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SecurityTab({ t, isDark }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'SOC 2 Type II', status: 'In review', icon: Shield, color: 'amber' },
          { label: 'SSO + MFA', status: 'Enforced', icon: Lock, color: 'emerald' },
          { label: 'Data residency', status: 'US-East · EU-West', icon: Database, color: 'emerald' },
        ].map((item, i) => (
          <div key={i} className={`${t.card} border ${t.border} rounded-lg p-5`}>
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.color === 'emerald' ? (isDark ? 'bg-emerald-500/10' : 'bg-emerald-50') : (isDark ? 'bg-amber-500/10' : 'bg-amber-50')}`}>
                <item.icon className={`w-5 h-5 ${item.color === 'emerald' ? (isDark ? 'text-emerald-400' : 'text-emerald-700') : (isDark ? 'text-amber-400' : 'text-amber-700')}`} />
              </div>
              <span className={`text-xs px-2 py-0.5 rounded ${item.color === 'emerald' ? (isDark ? 'bg-emerald-500/10 text-emerald-300' : 'bg-emerald-50 text-emerald-700') : (isDark ? 'bg-amber-500/10 text-amber-300' : 'bg-amber-50 text-amber-700')}`}>{item.status}</span>
            </div>
            <div className="font-medium">{item.label}</div>
          </div>
        ))}
      </div>

      <div className={`${t.card} border ${t.border} rounded-lg p-5`}>
        <div className="font-medium mb-1">Security configuration</div>
        <div className={`text-xs ${t.textDim} mb-4`}>Org-wide policies enforced across all projects</div>
        <div className="space-y-1">
          {[
            { label: 'Multi-factor authentication', desc: 'Required for all users via Okta', enabled: true },
            { label: 'IP allowlist', desc: 'Restrict access to corporate networks', enabled: true },
            { label: 'Session timeout', desc: 'Auto-logout after 30 minutes of inactivity', enabled: true },
            { label: 'Data encryption at rest', desc: 'AES-256 for all stored data', enabled: true },
            { label: 'PII redaction', desc: 'Automatic redaction in logs and traces', enabled: true },
            { label: 'Customer-managed keys', desc: 'BYOK via AWS KMS', enabled: false },
          ].map((s, i) => (
            <div key={i} className={`flex items-center justify-between py-3 border-b ${t.borderSoft} last:border-0`}>
              <div>
                <div className="text-sm font-medium">{s.label}</div>
                <div className={`text-xs ${t.textDim} mt-0.5`}>{s.desc}</div>
              </div>
              <div className={`w-10 h-5 rounded-full p-0.5 transition ${s.enabled ? 'bg-emerald-500' : (isDark ? 'bg-slate-700' : 'bg-stone-300')}`}>
                <div className={`w-4 h-4 rounded-full bg-white transition shadow-sm ${s.enabled ? 'translate-x-5' : ''}`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`${t.card} border ${t.border} rounded-lg p-5`}>
        <div className="font-medium mb-1 flex items-center gap-2">
          <Key className="w-4 h-4" /> API keys & service accounts
        </div>
        <div className={`text-xs ${t.textDim} mb-4`}>Programmatic access for CI/CD and integrations</div>
        <div className="space-y-2">
          {[
            { name: 'jenkins-prod-promotion', scope: 'Promote agents to Production', lastUsed: '2h ago' },
            { name: 'github-actions-eval', scope: 'Run evaluations in CI', lastUsed: '12h ago' },
            { name: 'datadog-metrics-export', scope: 'Read metrics + cost data', lastUsed: '5m ago' },
          ].map((k, i) => (
            <div key={i} className={`flex items-center justify-between p-3 ${isDark ? 'bg-slate-800/50' : 'bg-stone-50'} rounded`}>
              <div className="flex items-center gap-3">
                <Key className={`w-4 h-4 ${t.textDim}`} />
                <div>
                  <div className="text-sm font-mono">{k.name}</div>
                  <div className={`text-xs ${t.textDim} mt-0.5`}>{k.scope}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs ${t.textDim}`}>Last used {k.lastUsed}</span>
                <button className={`${t.textDim} hover:text-rose-500`}><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}