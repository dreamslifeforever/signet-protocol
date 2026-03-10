import NodeCard from "@/components/NodeCard";
import NetworkStatus from "@/components/NetworkStatus";
import NodeRegistry from "@/components/NodeRegistry";
import { PROJECT, NODES } from "@/lib/constants";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Hero */}
      <header className="max-w-4xl mx-auto px-8 pt-24 pb-20">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] mb-6">
          <div className="w-2 h-2 rounded-full bg-[var(--accent)] shadow-[0_0_8px_rgba(6,182,212,0.6)] animate-pulse" />
          <span className="text-[11px] tracking-widest uppercase text-[var(--text-dim)] font-mono">
            operational · solana mainnet
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-[1.1]">
          {PROJECT.name}
        </h1>

        <p className="text-base text-[var(--text-dim)] mt-4 max-w-lg leading-relaxed">
          {PROJECT.tagline}
        </p>
      </header>

      <main className="max-w-4xl mx-auto px-8 pb-24">
        {/* Overview */}
        <section className="mb-24">
          <div className="flex flex-col lg:flex-row gap-10 items-start">
            <div className="flex-1">
              <p className="text-[var(--text)] leading-relaxed mb-5">
                A single model in a single wallet isn&apos;t intelligence — it&apos;s
                a script with a balance. SIGNET-0.1 is a mesh of specialized
                autonomous nodes deployed on Solana. Each node operates
                independently. Together, they form a distributed system capable
                of perception, analysis, and action.
              </p>
              <p className="text-[var(--text)] leading-relaxed">
                Think of a crystal lattice — each atom holds its position, but
                the structure&apos;s strength comes from the network of bonds.
                Remove one node, the lattice adapts. Add pressure, it
                redistributes. The geometry persists.
              </p>
            </div>
            <div className="w-full lg:w-auto lg:min-w-[260px]">
              <NetworkStatus />
            </div>
          </div>
        </section>

        {/* Paradigm */}
        <section className="mb-24">
          <Divider label="PARADIGM" />
          <div className="max-w-2xl space-y-5 text-[var(--text)] leading-relaxed mt-8">
            <p>
              Most on-chain AI projects run a single agent with a wallet and
              call it autonomous. But monolithic systems are brittle — one
              failure mode, one perspective, one bottleneck. When the
              environment changes faster than the agent adapts, the system
              collapses.
            </p>
            <p>
              Distributed systems solved this decades ago. Redundancy through
              specialization. Fault tolerance through independence. Emergent
              capability through coordination. No single node needs to
              understand the full picture — the protocol does.
            </p>
            <p className="text-white font-medium text-[15px] pl-5 border-l-2 border-[var(--accent)]">
              SIGNET-0.1 is built on this principle: specialized nodes, local
              autonomy, protocol-level coordination. The mesh is more resilient
              than any single node.
            </p>
          </div>
        </section>

        {/* Node grid */}
        <section className="mb-24">
          <Divider label="THE GRID" />
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3 mt-8">
            {NODES.map((node) => (
              <NodeCard key={node.id} node={node} />
            ))}
          </div>
        </section>

        {/* Signal flow */}
        <section className="mb-24">
          <Divider label="SIGNAL FLOW" />
          <div className="flex flex-col md:flex-row gap-3 mt-8">
            <FlowStep
              num="I"
              title="Nodes generate signal"
              desc="Distributed nodes scan, analyze, and validate — producing structured intelligence from raw chain activity."
            />
            <FlowStep
              num="II"
              title="Signal attracts demand"
              desc="Reliable intelligence draws participants. $SIGNET volume increases on decentralized exchanges."
            />
            <FlowStep
              num="III"
              title="Revenue sustains nodes"
              desc="Protocol fees from trading activity flow to the vault. Revenue funds compute, expansion, and reserves."
            />
          </div>
          <p className="text-[var(--text-dim)] text-xs mt-5 text-center font-mono">
            60% compute · 30% vault · 10% reserve — self-sustaining or
            self-terminating
          </p>
        </section>

        {/* Node registry */}
        <section className="mb-24">
          <Divider label="NODE REGISTRY" />
          <div className="mt-8">
            <NodeRegistry />
          </div>
        </section>

        {/* Closing */}
        <section className="mb-24 max-w-2xl">
          <Divider label="TRANSPARENCY" />
          <div className="space-y-4 text-[var(--text)] leading-relaxed mt-8">
            <p>
              Every transaction is public. Every state change is recorded.
              Every SOL earned and spent is verifiable on-chain. No staging
              environment. No private testnet. No rollbacks.
            </p>
            <p>
              If the vault depletes, the protocol halts. If it doesn&apos;t —
              a distributed mesh of autonomous nodes proved it can operate,
              generate revenue, and sustain itself without human intervention.
            </p>
            <p className="text-white font-medium">
              The protocol runs or it stops. The ledger records both outcomes
              with equal indifference.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-6 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--text-dim)]">
          <span className="font-mono">{PROJECT.name}</span>
          <span>{PROJECT.tagline}</span>
        </footer>
      </main>
    </div>
  );
}

function Divider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4">
      <h2 className="text-[11px] font-medium tracking-[0.25em] uppercase text-[var(--accent)] font-mono">
        {label}
      </h2>
      <div className="flex-1 h-px bg-[var(--border)]" />
    </div>
  );
}

function FlowStep({
  num,
  title,
  desc,
}: {
  num: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex-1 bg-[var(--surface)] border border-[var(--border)] rounded-lg p-5 hover:border-[var(--accent-warm)] transition-colors">
      <span className="font-mono text-[var(--accent)] text-xs font-medium tracking-wider">
        {num}
      </span>
      <h3 className="text-white font-medium text-sm mt-3 mb-2">{title}</h3>
      <p className="text-xs text-[var(--text-dim)] leading-relaxed">{desc}</p>
    </div>
  );
}
