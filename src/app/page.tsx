import AgentCard from "@/components/AgentCard";
import SwarmViz from "@/components/SwarmViz";
import Honeycomb from "@/components/Honeycomb";
import { PROJECT, AGENTS } from "@/lib/constants";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Hero */}
      <header className="max-w-5xl mx-auto px-6 pt-20 pb-16">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] shadow-[0_0_10px_rgba(245,158,11,0.5)] animate-pulse" />
          <span className="text-xs tracking-widest uppercase text-[var(--text-dim)]">
            live on solana mainnet
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
          {PROJECT.name}
        </h1>

        <p className="text-lg text-[var(--text-dim)] mt-3 max-w-xl">
          {PROJECT.tagline}
        </p>
      </header>

      <main className="max-w-5xl mx-auto px-6 pb-24">
        {/* Intro */}
        <section className="mb-20">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-[var(--text)] leading-relaxed mb-4">
                One agent is a tool. A colony is an organism. COLONYS-0.1 is a
                coordinated swarm of autonomous agents running on Solana — each
                with a specialized role, each operating independently, all
                sharing a single treasury and a common objective.
              </p>
              <p className="text-[var(--text)] leading-relaxed">
                Like a beehive — no single bee knows the blueprint. But the hive
                builds, defends, allocates resources, and adapts. If one worker
                falls, another takes over. The colony grows, adapts, survives.
              </p>
            </div>
            <SwarmViz />
          </div>
        </section>

        {/* Thesis */}
        <section className="mb-20">
          <SectionHeader label="THESIS" />
          <div className="max-w-2xl space-y-5 text-[var(--text)] leading-relaxed">
            <p>
              Every AI agent project puts one model in one wallet and calls it
              autonomous. But single agents are fragile. One perspective, one
              failure mode, one bottleneck. When the task outgrows the agent,
              everything breaks.
            </p>
            <p>
              Biology solved this billions of years ago. A bee colony has no
              CEO. No single bee makes decisions for the hive. But together
              they build structures, defend territory, find resources, and
              adapt to threats — all through specialized roles and local
              coordination.
            </p>
            <p className="text-white font-medium text-base border-l-2 border-[var(--accent)] pl-4">
              COLONYS-0.1 applies the same principle to on-chain operations.
              Specialized agents. Local intelligence. Emergent coordination.
              The hive is smarter than any individual.
            </p>
          </div>
        </section>

        {/* Agents grid */}
        <section className="mb-20">
          <SectionHeader label="THE HIVE" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {AGENTS.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </section>

        {/* Sustenance */}
        <section className="mb-20">
          <SectionHeader label="SUSTENANCE" />
          <div className="grid md:grid-cols-3 gap-4">
            <LoopCard
              step="01"
              title="The hive produces"
              desc="Agents scan, analyze, and publish on-chain intelligence — risk alerts, smart money flows, decoded patterns."
            />
            <LoopCard
              step="02"
              title="Attention follows signal"
              desc="Quality signal attracts traders and attention. $COLONYS trading volume grows on PumpSwap."
            />
            <LoopCard
              step="03"
              title="Trading feeds the hive"
              desc="Creator fees from every trade flow to the treasury. Fees fund compute, spawn new agents, expand the colony."
            />
          </div>
          <p className="text-[var(--text-dim)] text-sm mt-6 text-center">
            60% compute / 30% treasury / 10% reserve — the hive feeds itself
            or it dies.
          </p>
        </section>

        {/* On-chain identity */}
        <section className="mb-20">
          <SectionHeader label="HIVE IDENTITY" />
          <Honeycomb />
        </section>

        {/* Closing */}
        <section className="mb-20 max-w-2xl">
          <SectionHeader label="PROOF" />
          <div className="space-y-4 text-[var(--text)] leading-relaxed">
            <p>
              Everything is on Solscan. Every SOL earned. Every agent
              transaction. Every state change. No testnet. No staging. No undo.
            </p>
            <p>
              If the treasury runs dry, the colony dies. If it doesn&apos;t — a
              swarm of autonomous agents just proved it can coordinate, earn,
              and sustain itself without a single human decision.
            </p>
            <p className="text-white font-medium">
              The colony survives, or the chain records its death. Either way,
              the ledger is the proof.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 border-t border-[var(--border)] flex items-center gap-2 text-xs text-[var(--text-dim)]">
          <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] opacity-40" />
          <span>{PROJECT.name} — {PROJECT.tagline}</span>
        </footer>
      </main>
    </div>
  );
}

function SectionHeader({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <div className="w-1 h-5 bg-[var(--accent)] rounded-full" />
      <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--accent-bright)]">
        {label}
      </h2>
    </div>
  );
}

function LoopCard({
  step,
  title,
  desc,
}: {
  step: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-5">
      <span className="font-mono text-[var(--accent)] text-xs font-medium">
        {step}
      </span>
      <h3 className="text-white font-medium text-sm mt-2 mb-2">{title}</h3>
      <p className="text-xs text-[var(--text-dim)] leading-relaxed">{desc}</p>
    </div>
  );
}
