import {
  Connection,
  Keypair,
  LAMPORTS_PER_SOL,
  Transaction,
  SystemProgram,
  PublicKey,
  sendAndConfirmTransaction,
} from "@solana/web3.js";
import {
  registerDomainNameV2,
} from "@bonfida/spl-name-service";
import {
  NATIVE_MINT,
  getAssociatedTokenAddressSync,
  createSyncNativeInstruction,
  createAssociatedTokenAccountInstruction,
  getAccount,
  createCloseAccountInstruction,
} from "@solana/spl-token";
import * as fs from "fs";
import * as path from "path";

const RPC_URL =
  "https://mainnet.helius-rpc.com/?api-key=9306ed50-1245-4222-bf3f-ca9825aacb81";
const DOMAIN_NAME = "colonys";
const SPACE = 1_000; // 1kb storage

async function main() {
  console.log("\n  ╔══════════════════════════════════════════════════╗");
  console.log("  ║   COLONYS-0.1 — SNS Domain Registration            ║");
  console.log("  ╚══════════════════════════════════════════════════╝\n");

  const connection = new Connection(RPC_URL, "confirmed");

  const walletPath = path.join(__dirname, "..", "keys", "colony-wallet.json");
  const secretKey = JSON.parse(fs.readFileSync(walletPath, "utf-8"));
  const wallet = Keypair.fromSecretKey(new Uint8Array(secretKey));

  console.log(`  Wallet:  ${wallet.publicKey.toBase58()}`);

  const balance = await connection.getBalance(wallet.publicKey);
  console.log(`  Balance: ${balance / LAMPORTS_PER_SOL} SOL`);
  console.log(`  Domain:  ${DOMAIN_NAME}.sol\n`);

  // wSOL token account for payment
  const wsolAta = getAssociatedTokenAddressSync(
    NATIVE_MINT,
    wallet.publicKey,
    true
  );

  // Amount for domain registration (~$20 for 5+ chars)
  // Wrapping ~0.15 SOL to pay for domain
  const wrapAmount = 0.25 * LAMPORTS_PER_SOL;

  console.log("  [1/3] Creating wrapped SOL account...");

  const tx1 = new Transaction();

  // Check if wSOL ATA exists
  let ataExists = false;
  try {
    await getAccount(connection, wsolAta);
    ataExists = true;
  } catch {
    // ATA doesn't exist
  }

  if (!ataExists) {
    tx1.add(
      createAssociatedTokenAccountInstruction(
        wallet.publicKey,
        wsolAta,
        wallet.publicKey,
        NATIVE_MINT
      )
    );
  }

  tx1.add(
    SystemProgram.transfer({
      fromPubkey: wallet.publicKey,
      toPubkey: wsolAta,
      lamports: wrapAmount,
    }),
    createSyncNativeInstruction(wsolAta)
  );

  const sig1 = await sendAndConfirmTransaction(connection, tx1, [wallet]);
  console.log(`  TX: ${sig1}\n`);

  console.log("  [2/3] Registering domain...");

  try {
    const registerIx = await registerDomainNameV2(
      connection,
      DOMAIN_NAME,
      SPACE,
      wallet.publicKey,
      wsolAta,
      NATIVE_MINT
    );

    const tx2 = new Transaction().add(...registerIx);
    const sig2 = await sendAndConfirmTransaction(connection, tx2, [wallet]);
    console.log(`  TX: ${sig2}`);
    console.log(`  Domain ${DOMAIN_NAME}.sol registered!\n`);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error(`  ERROR registering domain: ${msg}`);
    console.error("  The domain may already be taken or there was a network error.");
    console.error("  Try registering at https://sns.id instead.\n");
  }

  // Clean up wSOL account
  console.log("  [3/3] Closing wSOL account (reclaiming SOL)...");
  try {
    const tx3 = new Transaction().add(
      createCloseAccountInstruction(
        wsolAta,
        wallet.publicKey,
        wallet.publicKey
      )
    );
    const sig3 = await sendAndConfirmTransaction(connection, tx3, [wallet]);
    console.log(`  TX: ${sig3}\n`);
  } catch {
    console.log("  (skipped — no wSOL balance to reclaim)\n");
  }

  const finalBalance = await connection.getBalance(wallet.publicKey);
  console.log(`  Final balance: ${finalBalance / LAMPORTS_PER_SOL} SOL\n`);
}

main().catch(console.error);
