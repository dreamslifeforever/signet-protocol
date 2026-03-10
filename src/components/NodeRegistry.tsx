"use client";

import { ADDRESSES } from "@/lib/constants";

interface Entry {
  label: string;
  value: string;
  href?: string;
  live: boolean;
}

const entries: Entry[] = [
  {
    label: "Primary Wallet",
    value: ADDRESSES.walletShort,
    href: ADDRESSES.wallet
      ? `https://solscan.io/account/${ADDRESSES.wallet}`
      : undefined,
    live: !!ADDRESSES.wallet,
  },
  {
    label: "Vault",
    value: ADDRESSES.treasuryShort,
    href: ADDRESSES.treasury
      ? `https://solscan.io/account/${ADDRESSES.treasury}`
      : undefined,
    live: !!ADDRESSES.treasury,
  },
  {
    label: "Multisig",
    value: ADDRESSES.multisigShort,
    live: !!ADDRESSES.multisig,
  },
  {
    label: "Token",
    value: ADDRESSES.token,
    live: ADDRESSES.token !== "pending",
  },
  {
    label: "Domain",
    value: ADDRESSES.sns || "pending",
    href: ADDRESSES.sns ? `https://sns.id/domain/signet` : undefined,
    live: !!ADDRESSES.sns,
  },
  {
    label: "Protocol ID",
    value: ADDRESSES.uid || "pending",
    live: !!ADDRESSES.uid,
  },
];

export default function NodeRegistry() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
      {entries.map((entry) => (
        <div
          key={entry.label}
          className={`p-4 rounded-lg border transition-all duration-200 ${
            entry.live
              ? "bg-[var(--accent-glow)] border-[var(--accent-warm)] hover:bg-[var(--surface-2)]"
              : "bg-[var(--surface)] border-[var(--border)]"
          }`}
        >
          <span className="text-[10px] uppercase tracking-[0.15em] text-[var(--text-dim)] font-mono block mb-1.5">
            {entry.label}
          </span>
          {entry.href ? (
            <a
              href={entry.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-[var(--accent-bright)] truncate block"
            >
              {entry.value}
            </a>
          ) : (
            <span
              className={`font-mono text-xs truncate block ${
                entry.live
                  ? "text-[var(--text)]"
                  : "text-[var(--text-dim)] italic"
              }`}
            >
              {entry.value}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
