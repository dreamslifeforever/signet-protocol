"use client";

import { ADDRESSES } from "@/lib/constants";

interface Cell {
  label: string;
  value: string;
  href?: string;
  active: boolean;
}

const cells: Cell[] = [
  {
    label: "Hive Wallet",
    value: ADDRESSES.walletShort,
    href: ADDRESSES.wallet ? `https://solscan.io/account/${ADDRESSES.wallet}` : undefined,
    active: !!ADDRESSES.wallet,
  },
  {
    label: "Treasury",
    value: ADDRESSES.treasuryShort,
    href: ADDRESSES.treasury ? `https://solscan.io/account/${ADDRESSES.treasury}` : undefined,
    active: !!ADDRESSES.treasury,
  },
  {
    label: "Multisig",
    value: ADDRESSES.multisigShort,
    active: !!ADDRESSES.multisig,
  },
  {
    label: "Token",
    value: ADDRESSES.token,
    active: ADDRESSES.token !== "pending",
  },
  {
    label: "SNS",
    value: ADDRESSES.sns || "pending",
    href: ADDRESSES.sns ? `https://sns.id/domain/colonys` : undefined,
    active: !!ADDRESSES.sns,
  },
  {
    label: "Hive ID",
    value: ADDRESSES.uid || "pending",
    active: !!ADDRESSES.uid,
  },
];

export default function Honeycomb() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {cells.map((cell) => (
        <div
          key={cell.label}
          className={`relative p-4 rounded-2xl border transition-all duration-300 ${
            cell.active
              ? "bg-[var(--accent-glow)] border-[var(--accent-warm)] hover:shadow-[0_0_20px_rgba(245,158,11,0.15)]"
              : "bg-[var(--surface)] border-[var(--border)]"
          }`}
        >
          <div className="flex items-center gap-1.5 mb-2">
            <div
              className={`w-1.5 h-1.5 rounded-full ${
                cell.active ? "bg-[var(--accent)]" : "bg-[var(--text-dim)]"
              }`}
            />
            <span className="text-[10px] uppercase tracking-wider text-[var(--text-dim)] font-medium">
              {cell.label}
            </span>
          </div>
          {cell.href ? (
            <a
              href={cell.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-[var(--accent-bright)] truncate block"
            >
              {cell.value}
            </a>
          ) : (
            <span
              className={`font-mono text-xs truncate block ${
                cell.active ? "text-[var(--text)]" : "text-[var(--text-dim)] italic"
              }`}
            >
              {cell.value}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
