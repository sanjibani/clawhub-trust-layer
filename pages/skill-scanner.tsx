import { useState } from "react";

interface Finding {
  severity: string;
  category: string;
  title: string;
  description: string;
  location?: string;
  recommendation: string;
}

interface Report {
  overallScore: number;
  grade: string;
  findingCount: { critical: number; high: number; medium: number; low: number; info: number };
  findings: Finding[];
  summary: string;
  scanTimestamp: string;
}

export default function SkillScanner() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState("");

  const scanSkill = async () => {
    if (!code.trim()) return;
    setLoading(true);
    setError("");
    setReport(null);
    
    try {
      const res = await fetch("/api/scan-skill", {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: code
      });
      const data = await res.json();
      if (data.error) setError(data.error);
      else setReport(data);
    } catch (e) {
      setError("Scan failed. Please try again.");
    }
    setLoading(false);
  };

  const gradeColor = (g: string) => {
    if (g === "A") return "text-green-400";
    if (g === "B") return "text-lime-400";
    if (g === "C") return "text-yellow-400";
    if (g === "D") return "text-orange-400";
    return "text-red-400";
  };

  const severityBadge = (s: string) => {
    const colors: Record<string, string> = {
      critical: "bg-red-600 text-white",
      high: "bg-orange-500 text-white",
      medium: "bg-yellow-500 text-black",
      low: "bg-blue-500 text-white",
      info: "bg-gray-500 text-white"
    };
    return colors[s] || "bg-gray-500";
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">🛡️ Skill Security Scanner</h1>
          <p className="text-zinc-400">Paste any ClawHub skill code below to scan for security issues before installing.</p>
        </div>

        <div className="bg-zinc-900 rounded-xl p-4 mb-6">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Paste skill code here (SKILL.md, main.ts, Python code, etc.)..."
            className="w-full h-64 bg-zinc-800 border border-zinc-700 rounded-lg p-4 text-sm font-mono text-zinc-200 placeholder-zinc-500 focus:border-blue-500 focus:outline-none resize-none"
          />
          <div className="flex justify-between items-center mt-4">
            <span className="text-zinc-500 text-sm">{code.length} characters</span>
            <button
              onClick={scanSkill}
              disabled={loading || !code.trim()}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-700 disabled:text-zinc-500 rounded-lg font-medium transition-colors"
            >
              {loading ? "Scanning..." : "Scan Skill"}
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-900/30 border border-red-700 text-red-300 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {report && (
          <div className="space-y-6">
            <div className="bg-zinc-900 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold">Security Score</h2>
                  <p className="text-zinc-400 mt-1">{report.summary}</p>
                </div>
                <div className={`text-6xl font-bold ${gradeColor(report.grade)}`}>
                  {report.grade}
                </div>
              </div>
              
              <div className="grid grid-cols-5 gap-4 mt-6">
                {[
                  { label: "Critical", count: report.findingCount.critical, color: "bg-red-600" },
                  { label: "High", count: report.findingCount.high, color: "bg-orange-500" },
                  { label: "Medium", count: report.findingCount.medium, color: "bg-yellow-500" },
                  { label: "Low", count: report.findingCount.low, color: "bg-blue-500" },
                  { label: "Info", count: report.findingCount.info, color: "bg-gray-500" }
                ].map((item) => (
                  <div key={item.label} className="text-center">
                    <div className={`${item.color} text-white font-bold py-2 rounded-lg mb-1`}>
                      {item.count}
                    </div>
                    <div className="text-xs text-zinc-500">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {report.findings.length > 0 && (
              <div className="bg-zinc-900 rounded-xl p-6">
                <h3 className="text-lg font-bold mb-4">Detailed Findings</h3>
                <div className="space-y-3">
                  {report.findings.map((f, i) => (
                    <div key={i} className="border border-zinc-700 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${severityBadge(f.severity)}`}>
                            {f.severity.toUpperCase()}
                          </span>
                          <span className="font-medium">{f.title}</span>
                        </div>
                        {f.location && <span className="text-zinc-500 text-sm">{f.location}</span>}
                      </div>
                      <p className="text-zinc-400 text-sm mb-2">{f.description}</p>
                      <div className="text-blue-400 text-sm">💡 {f.recommendation}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {report.findings.length === 0 && (
              <div className="bg-green-900/30 border border-green-700 text-green-300 p-6 rounded-xl text-center">
                <div className="text-4xl mb-2">✅</div>
                <h3 className="text-xl font-bold">No Issues Found</h3>
                <p className="mt-2">This skill passed the security scan. However, always exercise caution with third-party code.</p>
              </div>
            )}
          </div>
        )}

        {!report && !loading && (
          <div className="mt-8 p-4 bg-zinc-900/50 rounded-lg border border-zinc-800">
            <h3 className="font-medium text-zinc-400 mb-2">💡 Tip</h3>
            <p className="text-zinc-500 text-sm">
              Paste the contents of a skill's <code className="bg-zinc-800 px-1 rounded">SKILL.md</code>,{' '}
              <code className="bg-zinc-800 px-1 rounded">main.ts</code>, or any script file to scan it.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
