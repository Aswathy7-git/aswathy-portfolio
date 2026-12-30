/**
 * Small "terminal" card for the hero. It illustrates the agent pipeline from
 * the Offline AI Code Debugger project, using only facts from the résumé.
 */
const agents = ["Analyzer", "Explainer", "Fixer", "Critic"];
const capabilities = [
  "detect",
  "explain",
  "auto-patch",
  "security analysis",
  "complexity grading",
];

export default function AgentPipeline() {
  return (
    <div className="rounded-xl border border-line bg-card shadow-sm">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="ml-2 font-mono text-xs text-muted">
          offline-code-debugger
        </span>
      </div>

      <div className="space-y-5 p-5 font-mono text-sm">
        <div>
          <p className="text-muted">$ pipeline</p>
          <ol className="mt-3 space-y-2">
            {agents.map((a, i) => (
              <li key={a} className="flex items-center gap-3">
                <span className="w-5 text-xs text-muted">0{i + 1}</span>
                <span className="rounded border border-accent/40 bg-accent/10 px-2.5 py-1 text-accent">
                  {a}
                </span>
                {i < agents.length - 1 && (
                  <span className="text-muted" aria-hidden>
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-wrap gap-2">
          {capabilities.map((c) => (
            <span
              key={c}
              className="rounded-full border border-line px-2.5 py-1 text-xs text-muted"
            >
              {c}
            </span>
          ))}
        </div>

        <p className="text-xs text-muted">
          local Qwen2.5-Coder + RAG · runs fully offline
          <span className="cursor ml-1 text-accent">▍</span>
        </p>
      </div>
    </div>
  );
}
