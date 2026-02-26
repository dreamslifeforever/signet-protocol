"use client";

import { AGENTS } from "@/lib/constants";

export default function SwarmViz() {
  const active = AGENTS.filter((a) => a.status === "active").length;
  const total = AGENTS.length;

  return (
    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6">
      <div className="grid grid-cols-3 gap-6">
        <Stat label="Agents" value={String(total)} />
        <Stat label="Active" value={String(active)} accent />
        <Stat label="Standby" value={String(total - active)} />
      </div>

      <div className="mt-6 pt-5 border-t border-[var(--border)]">
        <div className="flex items-center justify-center gap-3 flex-wrap">
          {AGENTS.map((agent) => (
            <div key={agent.id} className="flex items-center gap-1.5">
              <div
                className={`w-1.5 h-1.5 rounded-full ${
                  agent.status === "active"
                    ? "bg-[var(--accent)] shadow-[0_0_4px_rgba(245,158,11,0.5)]"
                    : "bg-[var(--text-dim)]"
                }`}
              />
              <span className="font-mono text-[10px] text-[var(--text-dim)]">
                {agent.id}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="text-center">
      <div
        className={`text-2xl font-semibold ${
          accent ? "text-[var(--accent-bright)]" : "text-white"
        }`}
      >
        {value}
      </div>
      <div className="text-[10px] uppercase tracking-wider text-[var(--text-dim)] mt-1">
        {label}
      </div>
    </div>
  );
}
