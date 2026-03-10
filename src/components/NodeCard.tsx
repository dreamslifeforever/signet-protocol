"use client";

interface Node {
  id: string;
  role: string;
  status: "active" | "standby";
  desc: string;
  metric: string;
}

export default function NodeCard({ node }: { node: Node }) {
  const isActive = node.status === "active";

  return (
    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-5 hover:border-[var(--accent-warm)] transition-all duration-200 hover:bg-[var(--surface-2)]">
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-sm font-semibold text-white tracking-wide">
          {node.id}
        </span>
        <div className="flex items-center gap-1.5">
          <div
            className={`w-1.5 h-1.5 rounded-full ${
              isActive
                ? "bg-[var(--accent)] shadow-[0_0_6px_rgba(6,182,212,0.6)]"
                : "bg-[var(--text-dim)]"
            }`}
          />
          <span
            className={`text-[10px] tracking-wider uppercase font-mono ${
              isActive ? "text-[var(--accent)]" : "text-[var(--text-dim)]"
            }`}
          >
            {node.status}
          </span>
        </div>
      </div>

      <p className="text-xs text-[var(--accent-bright)] font-medium mb-3 tracking-wide uppercase">
        {node.role}
      </p>

      <p className="text-xs text-[var(--text-dim)] leading-relaxed mb-4">
        {node.desc}
      </p>

      <div className="flex items-center gap-2 pt-3 border-t border-[var(--border)]">
        <div className="w-1 h-1 rounded-full bg-[var(--text-dim)]" />
        <span className="font-mono text-[10px] text-[var(--text-dim)]">
          {node.metric}
        </span>
      </div>
    </div>
  );
}
