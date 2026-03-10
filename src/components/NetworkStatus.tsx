"use client";

import { NODES } from "@/lib/constants";

export default function NetworkStatus() {
  const active = NODES.filter((n) => n.status === "active").length;
  const total = NODES.length;

  return (
    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-5">
      <h3 className="text-[10px] uppercase tracking-[0.2em] text-[var(--text-dim)] font-mono mb-4">
        Network Status
      </h3>

      <div className="flex gap-6 mb-5">
        <Metric label="Nodes" value={String(total)} />
        <Metric label="Online" value={String(active)} highlight />
        <Metric label="Idle" value={String(total - active)} />
      </div>

      <div className="pt-4 border-t border-[var(--border)] space-y-2">
        {NODES.map((node) => (
          <div key={node.id} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className={`w-1.5 h-1.5 rounded-full ${
                  node.status === "active"
                    ? "bg-[var(--accent)] shadow-[0_0_4px_rgba(6,182,212,0.5)]"
                    : "bg-[var(--text-dim)]"
                }`}
              />
              <span className="font-mono text-[11px] text-[var(--text)]">
                {node.id}
              </span>
            </div>
            <span className="font-mono text-[10px] text-[var(--text-dim)]">
              {node.role}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div>
      <div
        className={`text-xl font-semibold ${
          highlight ? "text-[var(--accent-bright)]" : "text-white"
        }`}
      >
        {value}
      </div>
      <div className="text-[10px] uppercase tracking-wider text-[var(--text-dim)] mt-0.5 font-mono">
        {label}
      </div>
    </div>
  );
}
