"use client";

import { useState, useEffect, useRef } from "react";

const MIGRATIONS = [
  { source: "Express / JS", target: "FastAPI / Python", icon: "🐍" },
  { source: "React 16", target: "React 19 + TypeScript", icon: "⚛️" },
  { source: "Spring Boot", target: "Micronaut", icon: "☕" },
  { source: "Webpack", target: "Vite", icon: "⚡" },
];

const AGENT_STEPS = [
  { agent: "Analyzer", msg: "Cloned repo. Found 12,450 nodes, 34,200 edges in dependency graph.", color: "#3b82f6" },
  { agent: "Planner", msg: "Generated migration DAG. 42 bounded contexts extracted. Estimated blast radius: LOW.", color: "#8b5cf6" },
  { agent: "AST_Engine", msg: "Rewriting 1,402 files. LibCST + Tree-sitter active. Semantic parity: 99.8%.", color: "#a78bfa" },
  { agent: "AST_Engine", msg: "Transformed controllers/ → routers/. Import maps remapped. Comments preserved.", color: "#a78bfa" },
  { agent: "Dependency", msg: "Upgraded 34 packages. 7 CVEs patched. Breaking changes codemoded.", color: "#06b6d4" },
  { agent: "QA_Agent", msg: "Generated 428 Playwright tests. Running semantic regression suite...", color: "#10b981" },
  { agent: "QA_Agent", msg: "✅ 428/428 tests passed. Runtime behavior verified via eBPF snapshots.", color: "#10b981" },
  { agent: "Rollback", msg: "Rollback manifest generated. Git stash + reverse-codemod pipeline ready.", color: "#f59e0b" },
  { agent: "System", msg: "🚀 Migration complete. PR #4821 opened. Canary deploy queued.", color: "#f0fdf4" },
];

const STATS = [
  { label: "Semantic Equivalence", value: "99.8%", color: "#10b981" },
  { label: "AST Coverage", value: "100%", color: "#3b82f6" },
  { label: "Tests Generated", value: "428", color: "#8b5cf6" },
  { label: "Blast Radius", value: "LOW", color: "#06b6d4" },
  { label: "Files Transformed", value: "1,402", color: "#f59e0b" },
  { label: "CVEs Patched", value: "7", color: "#f43f5e" },
];

export default function Home() {
  const [logs, setLogs] = useState<{ agent: string; msg: string; color: string; ts: string }[]>([]);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [selectedMigration, setSelectedMigration] = useState(0);
  const [repoUrl, setRepoUrl] = useState("github.com/enterprise/legacy-payment-service");
  const [progress, setProgress] = useState(0);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [logs]);

  const startMigration = async () => {
    setRunning(true);
    setDone(false);
    setLogs([]);
    setProgress(0);

    for (let i = 0; i < AGENT_STEPS.length; i++) {
      await new Promise((r) => setTimeout(r, 900));
      const now = new Date().toISOString().split("T")[1].slice(0, 8);
      setLogs((prev) => [...prev, { ...AGENT_STEPS[i], ts: now }]);
      setProgress(Math.round(((i + 1) / AGENT_STEPS.length) * 100));
    }

    setRunning(false);
    setDone(true);
  };

  const reset = () => {
    setLogs([]);
    setDone(false);
    setProgress(0);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#000", color: "#fff", fontFamily: "'Inter', sans-serif", padding: "0" }}>
      {/* Background glows */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: "10%", left: "20%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: "10%", right: "10%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)" }} />
      </div>

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>
        {/* Header */}
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 48 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg, #8b5cf6, #3b82f6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>⚡</div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em" }}>Axiom Evolve <span style={{ color: "#555" }}>OS</span></div>
              <div style={{ fontSize: 11, color: "#666", letterSpacing: "0.1em", textTransform: "uppercase" }}>Autonomous Modernization Engine</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <span style={{ fontSize: 12, color: "#10b981", background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)", padding: "4px 12px", borderRadius: 20 }}>● Cluster Online</span>
            <span style={{ fontSize: 12, color: "#8b5cf6", background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)", padding: "4px 12px", borderRadius: 20 }}>LangGraph Active</span>
          </div>
        </header>

        {/* Stats Bar */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12, marginBottom: 32 }}>
          {STATS.map((s) => (
            <div key={s.label} style={{ background: "#111", border: "1px solid #1f1f1f", borderRadius: 12, padding: "14px 16px", textAlign: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: s.color, marginBottom: 4 }}>{s.value}</div>
              <div style={{ fontSize: 10, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Main Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 20 }}>
          {/* Left Panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Repo Input */}
            <div style={{ background: "#0d0d0d", border: "1px solid #1f1f1f", borderRadius: 16, padding: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: "#888", marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
                <span>🔗</span> Target Repository
              </div>
              <input
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                style={{ width: "100%", background: "#0a0a0a", border: "1px solid #222", borderRadius: 8, padding: "10px 12px", fontSize: 12, color: "#ccc", outline: "none", fontFamily: "'JetBrains Mono', monospace", boxSizing: "border-box" }}
              />
            </div>

            {/* Migration Type Selector */}
            <div style={{ background: "#0d0d0d", border: "1px solid #1f1f1f", borderRadius: 16, padding: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: "#888", marginBottom: 12 }}>🔄 Migration Template</div>
              {MIGRATIONS.map((m, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedMigration(i)}
                  style={{
                    display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, marginBottom: 6, cursor: "pointer",
                    background: selectedMigration === i ? "rgba(139,92,246,0.1)" : "transparent",
                    border: `1px solid ${selectedMigration === i ? "rgba(139,92,246,0.3)" : "transparent"}`,
                    transition: "all 0.2s",
                  }}
                >
                  <span style={{ fontSize: 16 }}>{m.icon}</span>
                  <div>
                    <div style={{ fontSize: 11, color: "#666" }}>{m.source}</div>
                    <div style={{ fontSize: 12, color: selectedMigration === i ? "#a78bfa" : "#aaa", fontWeight: 500 }}>→ {m.target}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Progress */}
            {(running || done) && (
              <div style={{ background: "#0d0d0d", border: "1px solid #1f1f1f", borderRadius: 16, padding: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: 12, color: "#888" }}>Migration Progress</span>
                  <span style={{ fontSize: 12, color: done ? "#10b981" : "#8b5cf6", fontWeight: 600 }}>{progress}%</span>
                </div>
                <div style={{ height: 6, background: "#1a1a1a", borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${progress}%`, background: done ? "linear-gradient(90deg, #10b981, #06b6d4)" : "linear-gradient(90deg, #8b5cf6, #3b82f6)", borderRadius: 3, transition: "width 0.5s ease" }} />
                </div>
                {done && <div style={{ marginTop: 10, fontSize: 12, color: "#10b981", textAlign: "center" }}>✅ Migration Complete</div>}
              </div>
            )}

            {/* CTA Button */}
            <button
              onClick={done ? reset : startMigration}
              disabled={running}
              style={{
                width: "100%", padding: "14px", borderRadius: 10, border: "none", cursor: running ? "not-allowed" : "pointer",
                background: running ? "#1a1a1a" : done ? "linear-gradient(135deg, #10b981, #06b6d4)" : "linear-gradient(135deg, #8b5cf6, #3b82f6)",
                color: "#fff", fontWeight: 600, fontSize: 14, letterSpacing: "-0.01em", transition: "all 0.2s",
                opacity: running ? 0.7 : 1,
              }}
            >
              {running ? "⏳ Agents Running..." : done ? "🔄 Reset & Run Again" : "⚡ Initialize Autonomous Migration"}
            </button>
          </div>

          {/* Terminal Panel */}
          <div style={{ background: "#080808", border: "1px solid #1a1a1a", borderRadius: 16, overflow: "hidden", display: "flex", flexDirection: "column" }}>
            {/* Terminal Header */}
            <div style={{ background: "#0f0f0f", borderBottom: "1px solid #1a1a1a", padding: "12px 16px", display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ display: "flex", gap: 6 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#f43f5e" }} />
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#f59e0b" }} />
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#10b981" }} />
              </div>
              <span style={{ fontSize: 11, color: "#555", fontFamily: "'JetBrains Mono', monospace", marginLeft: 8 }}>langgraph_agent_stream.log</span>
            </div>

            {/* Log Area */}
            <div ref={logRef} style={{ flex: 1, padding: "20px", overflowY: "auto", minHeight: 480, fontFamily: "'JetBrains Mono', monospace", fontSize: 12, lineHeight: 1.8 }}>
              {logs.length === 0 && !running && (
                <div style={{ color: "#333", textAlign: "center", marginTop: 80 }}>
                  <div style={{ fontSize: 40, marginBottom: 16 }}>🤖</div>
                  <div>Select a migration template and click Initialize to begin.</div>
                  <div style={{ marginTop: 8, fontSize: 11, color: "#2a2a2a" }}>LangGraph multi-agent pipeline ready.</div>
                </div>
              )}
              {logs.map((log, i) => (
                <div key={i} style={{ display: "flex", gap: 12, marginBottom: 8, animation: "fadeIn 0.3s ease" }}>
                  <span style={{ color: "#333", minWidth: 70 }}>{log.ts}</span>
                  <span style={{ color: log.color, minWidth: 90, fontWeight: 500 }}>[{log.agent}]</span>
                  <span style={{ color: "#c0c0c0" }}>{log.msg}</span>
                </div>
              ))}
              {running && (
                <div style={{ color: "#333", display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                  <span style={{ animation: "pulse 1.5s infinite" }}>▊</span>
                  <span>Awaiting next agent state...</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Architecture Cards */}
        <div style={{ marginTop: 32, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {[
            { icon: "🧠", title: "Semantic Understanding", desc: "GraphCodeBERT embeddings + Neo4j knowledge graph for architectural reasoning." },
            { icon: "🔧", title: "AST Transformation", desc: "LibCST, Tree-sitter & TS Compiler API for lossless, formatting-preserving rewrites." },
            { icon: "🤖", title: "Multi-Agent Pipeline", desc: "LangGraph orchestrates Analyzer → Planner → AST Coder → QA → Rollback agents." },
            { icon: "🛡️", title: "Validation & Safety", desc: "eBPF runtime snapshots + auto-generated Playwright test suites ensure parity." },
          ].map((card) => (
            <div key={card.title} style={{ background: "#0d0d0d", border: "1px solid #1f1f1f", borderRadius: 14, padding: 20, transition: "border-color 0.2s" }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{card.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>{card.title}</div>
              <div style={{ fontSize: 11, color: "#555", lineHeight: 1.6 }}>{card.desc}</div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <footer style={{ marginTop: 48, textAlign: "center", color: "#2a2a2a", fontSize: 11, paddingBottom: 24 }}>
          Axiom Evolve OS v1.0 — Autonomous Software Modernization Platform · Built with LangGraph + FastAPI + Next.js
        </footer>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateX(-8px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
      `}</style>
    </div>
  );
}
