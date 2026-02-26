export const PROJECT = {
  name: "COLONYS-0.1",
  tagline: "Autonomous agent swarm on Solana",
  twitter: "https://x.com/colonysagent",
};

export const ADDRESSES = {
  wallet: "5iMz9fzACax1qiM7iiCGbKyqbee4xhjzhgC2c8iDijU6",
  walletShort: "5iMz…ijU6",
  treasury: "FzCckiwqDzo2viF8A7w4cck31PUbZ7LmTA8DdM2GZr3V",
  treasuryShort: "FzCc…Zr3V",
  multisig: "9EkNGVvJd9WLYQVrrdGMs41hFRgwG1qPs6MFbCJWjC2w",
  multisigShort: "9EkN…jC2w",
  token: "pending",
  sns: "colonys.sol",
  uid: "x0ce2e14b94a61ed4",
};

export const AGENTS = [
  {
    id: "SCOUT",
    role: "Data Ingestion",
    status: "active" as const,
    desc: "Continuously scans Solana for new transactions, token launches, liquidity events, and wallet activity. Raw data in, structured events out.",
    metric: "~500K tx/sec ingested",
  },
  {
    id: "CORTEX",
    role: "Pattern Analysis",
    status: "active" as const,
    desc: "Processes events from SCOUT. Clusters wallet behavior, detects anomalies, maps smart money flows, and builds a real-time model of market state.",
    metric: "Graph analysis engine",
  },
  {
    id: "SENTINEL",
    role: "Risk & Security",
    status: "active" as const,
    desc: "Monitors the colony's treasury and positions. Flags rug patterns, honeypots, and contract vulnerabilities before capital is deployed.",
    metric: "24/7 threat scanning",
  },
  {
    id: "EXECUTOR",
    role: "Treasury Ops",
    status: "standby" as const,
    desc: "Manages the colony's capital allocation. Executes transactions approved by the swarm consensus — fee claims, reinvestments, agent compute costs.",
    metric: "Multisig-gated",
  },
  {
    id: "HERALD",
    role: "Signal Output",
    status: "standby" as const,
    desc: "Publishes the colony's intelligence — decoded patterns, risk alerts, market state — as verifiable on-chain attestations and public feeds.",
    metric: "On-chain publishing",
  },
];
