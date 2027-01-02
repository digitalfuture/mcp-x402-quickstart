// Zero-dependency Node 20+ SignalFeed Copy-Rebalancer & Local Offline Ed25519 Verifier.
// Non-custodial dry-run ONLY — never executes live exchange orders.
//
// Free run (fetches JWKS + track record, verifies latest live_committed trade locally):
//   node examples/signalfeed_copy_agent.mjs
//
// Optional paid paper-rebalance dry-run ($0.05 via shared Polar.sh DF_LIVE_ or sig_live_ key):
//   DIGITALFUTURE_API_KEY="DF_LIVE_-..." node examples/signalfeed_copy_agent.mjs --equity 10000

const BASE_URL = (process.env.SIGNALFEED_URL || "https://signals.digitalfuture.app").replace(/\/+$/, "");
const API_KEY = (process.env.DIGITALFUTURE_API_KEY || "").trim();

function parseEquityArg() {
  const idx = process.argv.indexOf("--equity");
  if (idx !== -1 && process.argv[idx + 1]) {
    const val = Number(process.argv[idx + 1]);
    if (Number.isFinite(val) && val > 0) return val;
  }
  return 10000;
}

function sortDeep(value) {
  if (Array.isArray(value)) return value.map(sortDeep);
  if (value && typeof value === "object") {
    const sorted = {};
    for (const k of Object.keys(value).sort()) {
      const v = value[k];
      if (v !== undefined) sorted[k] = sortDeep(v);
    }
    return sorted;
  }
  return value;
}

function canonicalJson(obj) {
  return JSON.stringify(sortDeep(obj));
}

async function sha256Hex(bytes) {
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function base64UrlToBytes(b64url) {
  const padded = b64url.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((b64url.length + 3) % 4);
  const binary = atob(padded);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) out[i] = binary.charCodeAt(i);
  return out;
}

function buildOpenCanonicalPayload(sig) {
  const payload = {
    type: "signalfeed.open.v1",
    signalId: sig.signalId,
    strategyId: sig.strategyId,
    symbol: sig.symbol,
    timeframe: sig.timeframe,
    side: sig.side,
    entryPrice: sig.entryPrice,
    stopLoss: sig.stopLoss ?? null,
    takeProfit: sig.takeProfit ?? null,
    confidence: sig.confidence ?? null,
    weightPct: sig.weightPct ?? 100,
    leverage: sig.leverage ?? 1,
    riskPct: sig.riskPct ?? null,
    horizon: sig.horizon ?? null,
    feeBps: sig.feeBps,
    openedAt: sig.openedAt,
    verifiedMode: sig.verifiedMode,
  };
  if (sig.sleeve !== undefined) payload.sleeve = sig.sleeve;
  return payload;
}

function buildCloseCanonicalPayload(sig) {
  const payload = {
    type: "signalfeed.close.v1",
    signalId: sig.signalId,
    openCommitHash: sig.openCommitHash,
    exitPrice: sig.exitPrice ?? null,
    outcomeReason: sig.outcomeReason ?? "MANUAL",
    grossPnlPct: sig.grossPnlPct ?? 0,
    netPnlPct: sig.netPnlPct ?? 0,
    portfolioPnlPct: sig.portfolioPnlPct ?? sig.netPnlPct ?? 0,
    feeBps: sig.feeBps,
    closedAt: sig.closedAt ?? null,
  };
  if (sig.fundingPnlPct !== undefined) payload.fundingPnlPct = sig.fundingPnlPct;
  return payload;
}

async function verifyLocally(pubKey, payload, expectedHash, signatureB64Url) {
  const bytes = new TextEncoder().encode(canonicalJson(payload));
  const computedHash = await sha256Hex(bytes);
  const hashMatches = computedHash === expectedHash;
  const sigValid = await crypto.subtle.verify("Ed25519", pubKey, base64UrlToBytes(signatureB64Url), bytes);
  return { hashMatches, sigValid, computedHash };
}

async function main() {
  const equity = parseEquityArg();

  // Step A (Free): Fetch public Ed25519 JWKS + track record
  const [jwksRes, trRes] = await Promise.all([
    fetch(`${BASE_URL}/.well-known/jwks.json`),
    fetch(`${BASE_URL}/v1/track-record`),
  ]);
  if (!jwksRes.ok) throw new Error(`JWKS HTTP ${jwksRes.status}`);
  if (!trRes.ok) throw new Error(`Track record HTTP ${trRes.status}`);

  const jwks = await jwksRes.json();
  const tr = await trRes.json();
  const jwk = jwks.keys?.[0];
  if (!jwk || jwk.crv !== "Ed25519") throw new Error("Missing Ed25519 JWK");

  const st = tr.stats || {};
  console.log("=== SignalFeed Track Record (Transparent Split) ===");
  console.log(
    `Total: ${st.totalTrades} trades (${st.backfillImportedTrades} historical backfill + ${st.liveCommittedTrades} live_committed forward)`
  );
  console.log(
    `Return: ${st.cumulativeReturnPct >= 0 ? "+" : ""}${st.cumulativeReturnPct}% | Sharpe: ${st.sharpeRatio} | PF: ${st.profitFactor} | Max DD: -${st.maxDrawdownPct}%`
  );
  console.log(`Signing Key: kid=${jwk.kid} (mode=${tr.keyMode})`);

  // Step B (100% Local Offline WebCrypto Ed25519 Verification)
  const pubKey = await crypto.subtle.importKey(
    "jwk",
    { kty: "OKP", crv: "Ed25519", x: jwk.x, ext: true },
    { name: "Ed25519" },
    true,
    ["verify"]
  );

  const closedList = Array.isArray(tr.recentClosed) ? tr.recentClosed : [];
  const target = closedList.find((x) => x.verifiedMode === "live_committed") || closedList[0];
  if (!target) throw new Error("No closed trades found to verify");

  const openRes = await verifyLocally(
    pubKey,
    buildOpenCanonicalPayload(target),
    target.openCommitHash,
    target.openSignature
  );
  const closeRes = await verifyLocally(
    pubKey,
    buildCloseCanonicalPayload(target),
    target.closeCommitHash,
    target.closeSignature
  );

  console.log(`\n=== Offline Ed25519 Proof Check (${target.signalId}, ${target.verifiedMode}) ===`);
  console.log(`Trade: ${target.symbol} ${target.side} | Opened: ${target.openedAt} | Closed: ${target.closedAt} | Portfolio PnL: ${target.portfolioPnlPct}%`);
  console.log(`LOCAL_OPEN_HASH_MATCH=${openRes.hashMatches}`);
  console.log(`LOCAL_OPEN_SIG_VALID=${openRes.sigValid}`);
  console.log(`LOCAL_CLOSE_HASH_MATCH=${closeRes.hashMatches}`);
  console.log(`LOCAL_CLOSE_SIG_VALID=${closeRes.sigValid}`);

  if (!openRes.hashMatches || !openRes.sigValid || !closeRes.hashMatches || !closeRes.sigValid) {
    throw new Error("Local Ed25519 proof verification FAILED!");
  }

  // Step C (Free): Blinded live commitments summary
  const pf = tr.latestPortfolioCommitment;
  console.log(`\n=== Blinded Live State (Free) ===`);
  console.log(`Open blinded commitments: ${(tr.openCommitments || []).length}`);
  if (pf) {
    console.log(
      `Portfolio snapshot ${pf.snapshotId}: ${pf.positionCount} positions | cashPct=${pf.cashPct}% | gross=${pf.grossExposurePct}% | net=${pf.netExposurePct}% | asOf=${pf.asOf}`
    );
  }

  // Step D (Optional Paid Paper-Rebalance Dry-Run)
  if (!API_KEY) {
    console.log(`\nTip: set DIGITALFUTURE_API_KEY="DF_LIVE_-..." to preview paper-rebalance targets for $${equity.toFixed(0)} equity.`);
    return;
  }

  const liveRes = await fetch(`${BASE_URL}/v1/portfolio/live`, {
    headers: { "X-API-Key": API_KEY, Accept: "application/json" },
  });
  if (!liveRes.ok) {
    const body = await liveRes.text();
    throw new Error(`/v1/portfolio/live returned HTTP ${liveRes.status}: ${body.slice(0, 200)}`);
  }
  const live = await liveRes.json();
  const snap = live.portfolio || live;
  const positions = Array.isArray(snap.positions) ? snap.positions : [];

  console.log(`\n=== Paper-Rebalance Dry-Run ($${equity.toFixed(2)} Equity · Non-Custodial) ===`);
  console.log(`Snapshot: ${snap.snapshotId} | As Of: ${snap.asOf} | Cash: ${snap.cashPct}% | Gross: ${snap.grossExposurePct}%`);
  for (const p of positions) {
    const targetUsd = (equity * Number(p.weightPct || 0)) / 100;
    console.log(
      `  ${String(p.symbol).padEnd(12)} ${String(p.side).padEnd(6)} weight=${Number(p.weightPct || 0).toFixed(2)}%  lev=${p.leverage ?? 1}x  target=$${targetUsd.toFixed(2)}`
    );
  }
}

main().catch((err) => {
  console.error("ERROR:", err);
  process.exit(1);
});
