"use client";

interface Agent {
  id: string;
  role: string;
  status: "active" | "standby";
  desc: string;
  metric: string;
}

export default function AgentCard({ agent }: { agent: Agent }) {
  const isActive = agent.status === "active";

  return (
    <div className="group relative bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-5 hover:border-[var(--accent-warm)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.06)]">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div
            className={`w-2 h-2 rounded-full ${
              isActive
                ? "bg-[var(--accent)] shadow-[0_0_6px_rgba(245,158,11,0.5)]"
                : "bg-[var(--text-dim)]"
            }`}
          />
          <span className="font-mono text-sm font-medium text-white">
            {agent.id}
          </span>
        </div>
        <span
          className={`text-[10px] tracking-wider uppercase font-mono ${
            isActive ? "text-[var(--accent)]" : "text-[var(--text-dim)]"
          }`}
        >
          {agent.status}
        </span>
      </div>

      <p className="text-xs text-[var(--accent-bright)] font-medium mb-2">
        {agent.role}
      </p>

      <p className="text-xs text-[var(--text-dim)] leading-relaxed mb-3">
        {agent.desc}
      </p>

      <div className="pt-3 border-t border-[var(--border)]">
        <span className="font-mono text-[10px] text-[var(--text-dim)]">
          {agent.metric}
        </span>
      </div>
    </div>
  );
}
