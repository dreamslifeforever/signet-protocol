export const PROJECT = {
  name: "SIGNET-0.1",
  tagline: "Decentralized intelligence protocol on Solana",
  twitter: "https://x.com/signetprotocol",
};

export const ADDRESSES = {
  wallet: "5iMz9fzACax1qiM7iiCGbKyqbee4xhjzhgC2c8iDijU6",
  walletShort: "5iMz…ijU6",
  treasury: "FzCckiwqDzo2viF8A7w4cck31PUbZ7LmTA8DdM2GZr3V",
  treasuryShort: "FzCc…Zr3V",
  multisig: "9EkNGVvJd9WLYQVrrdGMs41hFRgwG1qPs6MFbCJWjC2w",
  multisigShort: "9EkN…jC2w",
  token: "pending",
  sns: "signet.sol",
  uid: "a7f1c3e9d0b82746",
};

export const NODES = [
  {
    id: "PRISM",
    role: "Signal Acquisition",
    status: "active" as const,
    desc: "Monitors Solana in real-time — new deployments, liquidity shifts, whale movements, and transaction patterns. Converts raw chain data into structured event streams.",
    metric: "~480K events/sec",
  },
  {
    id: "VERTEX",
    role: "Graph Intelligence",
    status: "active" as const,
    desc: "Builds dynamic relationship graphs from PRISM events. Maps wallet clusters, detects coordinated behavior, and scores entities by influence and risk.",
    metric: "Neural graph engine",
  },
  {
    id: "AEGIS",
    role: "Threat Detection",
    status: "active" as const,
    desc: "Pre-screens every opportunity before capital deployment. Scans contract bytecode, simulates transactions, and flags known exploit patterns.",
    metric: "Real-time auditing",
  },
  {
    id: "CONDUIT",
    role: "Execution Layer",
    status: "standby" as const,
    desc: "Handles all capital movement — fee collection, strategic rebalancing, and node compute funding. Every transaction requires multi-signature consensus.",
    metric: "Consensus-gated",
  },
  {
    id: "RELAY",
    role: "Output Distribution",
    status: "standby" as const,
    desc: "Broadcasts verified intelligence — risk scores, flow analysis, pattern alerts — as cryptographic attestations to public channels and on-chain feeds.",
    metric: "Signed broadcasts",
  },
];
