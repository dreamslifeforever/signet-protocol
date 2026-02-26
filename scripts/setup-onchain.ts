import {
  Connection,
  Keypair,
  LAMPORTS_PER_SOL,
  PublicKey,
} from "@solana/web3.js";
import * as multisig from "@sqds/multisig";
import * as fs from "fs";
import * as path from "path";

const RPC_URL =
  "https://mainnet.helius-rpc.com/?api-key=9306ed50-1245-4222-bf3f-ca9825aacb81";

const WALLET_PATH = path.join(__dirname, "..", "keys", "colony-wallet.json");

async function main() {
  console.log("\n  ╔══════════════════════════════════════════════════╗");
  console.log("  ║   COLONYS-0.1 — On-Chain Infrastructure Setup      ║");
  console.log("  ╚══════════════════════════════════════════════════╝\n");

  const connection = new Connection(RPC_URL, "confirmed");

  if (!fs.existsSync(WALLET_PATH)) {
    console.error("  ERROR: Wallet not found at", WALLET_PATH);
    console.error("  Run: solana-keygen new --outfile keys/colony-wallet.json\n");
    process.exit(1);
  }

  const secretKey = JSON.parse(fs.readFileSync(WALLET_PATH, "utf-8"));
  const wallet = Keypair.fromSecretKey(new Uint8Array(secretKey));
  console.log("  Wallet:  ", wallet.publicKey.toBase58());

  const balance = await connection.getBalance(wallet.publicKey);
  console.log("  Balance: ", balance / LAMPORTS_PER_SOL, "SOL\n");

  if (balance < 0.05 * LAMPORTS_PER_SOL) {
    console.error("  ERROR: Insufficient balance. Need at least 0.05 SOL.");
    console.error(`  Send SOL to: ${wallet.publicKey.toBase58()}\n`);
    process.exit(1);
  }

  // --- Step 1: Create Squads Multisig ---
  console.log("  [1/2] Creating Squads v4 Multisig...");

  const createKey = Keypair.generate();
  const createKeyPath = path.join(
    __dirname,
    "..",
    "keys",
    "squads-createkey.json"
  );
  fs.writeFileSync(createKeyPath, JSON.stringify(Array.from(createKey.secretKey)));

  const [multisigPda] = multisig.getMultisigPda({
    createKey: createKey.publicKey,
  });

  console.log("  Multisig PDA:", multisigPda.toBase58());

  try {
    const programConfigPda = multisig.getProgramConfigPda({})[0];
    const programConfig =
      await multisig.accounts.ProgramConfig.fromAccountAddress(
        connection,
        programConfigPda
      );

    const sig = await multisig.rpc.multisigCreateV2({
      connection,
      createKey,
      creator: wallet,
      multisigPda,
      configAuthority: null,
      timeLock: 0,
      members: [
        {
          key: wallet.publicKey,
          permissions: multisig.types.Permissions.all(),
        },
      ],
      threshold: 1,
      rentCollector: wallet.publicKey,
      treasury: programConfig.treasury,
      sendOptions: { skipPreflight: true },
    });

    await connection.confirmTransaction(sig, "confirmed");
    console.log("  TX:", sig);
    console.log("  Multisig created successfully!\n");
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("  ERROR creating multisig:", msg);
    console.error(
      "  You may need to create it via https://app.squads.so instead.\n"
    );
  }

  // --- Step 2: Derive Vault (Treasury PDA) ---
  console.log("  [2/2] Deriving Vault (Treasury PDA)...");

  try {
    const [vaultPda] = multisig.getVaultPda({
      multisigPda,
      index: 0,
    });
    console.log("  Treasury PDA (Vault 0):", vaultPda.toBase58());
    console.log();

    // Output summary
    console.log("  ════════════════════════════════════════════════");
    console.log("  SUMMARY — Update src/lib/constants.ts with:");
    console.log("  ════════════════════════════════════════════════");
    console.log(`  companyWallet:      ${wallet.publicKey.toBase58()}`);
    console.log(`  treasuryPDA:        ${vaultPda.toBase58()}`);
    console.log(`  multisigPDA:        ${multisigPda.toBase58()}`);
    console.log(
      `  squadsMultisig URL: https://app.squads.so/squads/${multisigPda.toBase58()}/treasury/${vaultPda.toBase58()}`
    );
    console.log();

    const outputPath = path.join(__dirname, "..", "keys", "addresses.json");
    fs.writeFileSync(
      outputPath,
      JSON.stringify(
        {
          companyWallet: wallet.publicKey.toBase58(),
          treasuryPDA: vaultPda.toBase58(),
          multisigPDA: multisigPda.toBase58(),
          squadsUrl: `https://app.squads.so/squads/${multisigPda.toBase58()}/treasury/${vaultPda.toBase58()}`,
        },
        null,
        2
      )
    );
    console.log(`  Addresses saved to: ${outputPath}\n`);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("  ERROR deriving vault:", msg, "\n");
  }
}

main().catch(console.error);
