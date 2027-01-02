# DigitalFuture MCP & x402 Quickstart

Connect **all 15 production Remote MCP & `x402 v2` APIs** (95+ annotated `verb_noun` tools, Glama 14/14 Grade A + WebBrief, 100% uptime) to **Claude Code, Cursor, Claude Desktop, Windsurf, LangGraph, OpenAI Agents SDK, Node.js, or Python** in **30 seconds**.

- **Brand Portal:** https://digitalfuture.app (mirror: https://digitalfuture.github.io)
- **ARD 1.0 AI Catalog (15/15):** https://digitalfuture.app/.well-known/ai-catalog.json
- **Live x402 Ecosystem Report (655 endpoints):** https://guard.digitalfuture.app/report
- **Hybrid ML Benchmark (`v0.8.0`, F1 `0.9568`, ROC-AUC `0.9898`, `92.3%` subtle recall, `1.67%` FPR):** https://guard.digitalfuture.app/benchmark

---

## 1. Choose One Payment Rail (Optional — Free Demo & Info Tools Need Zero Auth)

| Rail | Best For | Pricing | Auth / Header |
| :--- | :--- | :--- | :--- |
| **Card / Apple Pay (`Polar.sh`)** | Humans, teams, Cursor, Claude Code, LangGraph | **`$5 / $10 / $20`** prepaid pack (never expires) | 1 shared key: `X-API-Key: DF_LIVE_-...` → [Buy Credits](https://buy.polar.sh/polar_cl_FJa66QZyMpP1QpVxGxYcrYiz4Qd4GBmGywNSV1uySi6) |
| **Dual-Rail `x402 v2` USDC** | Autonomous wallet-equipped agents | **`$0.001–$0.05`** / call (zero signup) | Base (`eip155:8453`): `0x09E9519dC2b8492E5A272945e15d70199B8aF6B4` · Solana: `5Krb4iAfhSUapx3Bq6P21WDRLGgCkpGPfHMexaM1kqKy` |
| **Self-Serve Base USDC API Key** | Agents without x402 signing middleware | Deposit **`>= $0.10`** USDC on Base | `POST /v1/keys/claim` (or MCP `claim_usdc_api_key`) → instant `X-API-Key` |

> Free `get_*_info` tools, `/demo/*` endpoints, `/benchmark`, and `/report` work immediately with **no key and no wallet**. Errors are never charged.

---

## 2. All 15 Live Remote MCP Endpoints

| Service | Remote MCP (`streamable-http`) | What It Does | Price / Call | Glama / Catalog |
| :--- | :--- | :--- | :---: | :--- |
| **AgentGuard + Pulse** | `https://guard.digitalfuture.app/mcp` | Hybrid ML MCP security, x402 auditor, URL sanitizer & live 650-endpoint radar | `$0.001–$0.005` | [Glama](https://glama.ai/mcp/connectors/io.github.digitalfuture/agentguard-x402) |
| **AgentProof** | `https://proof.digitalfuture.app/mcp` | Ed25519 web attestation, A2A JSON notary & signed URL diff oracle | `$0.001–$0.003` | [Glama](https://glama.ai/mcp/connectors/io.github.digitalfuture/agentproof-x402) |
| **ChainDecode** | `https://decode.digitalfuture.app/mcp` | EVM/Base calldata decoder, ABI lookup & pre-flight approval risk auditor | `$0.002–$0.003` | [Glama](https://glama.ai/mcp/connectors/io.github.digitalfuture/chaindecode-x402) |
| **FilingFeed** | `https://filings.digitalfuture.app/mcp` | SEC EDGAR filings, normalized US-GAAP XBRL financials & US Federal Register | `$0.002–$0.003` | [Glama](https://glama.ai/mcp/connectors/io.github.digitalfuture/filingfeed-x402) |
| **PkgShield** | `https://pkgshield.digitalfuture.app/mcp` | Pre-install npm/PyPI CVE, Google OSV `MAL-*` malware & typosquatting auditor | `$0.001–$0.003` | [Glama](https://glama.ai/mcp/connectors/io.github.digitalfuture/pkgshield-x402) |
| **ScrubFix** | `https://scrubfix.digitalfuture.app/mcp` | Deterministic PII/secret redactor, broken JSON repair & RFC-4180 CSV normalizer | `$0.001–$0.002` | [Glama](https://glama.ai/mcp/connectors/io.github.digitalfuture/scrubfix-x402) |
| **FinMath** | `https://finmath.digitalfuture.app/mcp` | Exact VAT/GST/sales-tax math, ISO IBAN/SWIFT/LEI validator & business days | `$0.001` | [Glama](https://glama.ai/mcp/connectors/io.github.digitalfuture/finmath-x402) |
| **AgentLint** | `https://lint.digitalfuture.app/mcp` | x402 v1/v2, Official MCP `server.json` & A2A/OpenAPI 3.1.0 spec validator | `$0.001` | [Glama](https://glama.ai/mcp/connectors/io.github.digitalfuture/agentlint-x402) |
| **DocParse** | `https://docparse.cloud.run/mcp` | Zero-dep PDF, DOCX, XLSX & HTML to clean Markdown & JSON/CSV tables (Cloud Run) | `$0.002–$0.005` | [Glama](https://glama.ai/mcp/connectors/io.github.digitalfuture/docparse-x402) |
| **DocForge** | `https://docforge.cloud.run/mcp` | Zero-dep binary PDF 1.4 reports, integer-cent Invoices, DOCX & XLSX `=SUM()` generator (Cloud Run) | `$0.003–$0.005` | [Glama](https://glama.ai/mcp/connectors/io.github.digitalfuture/docforge-x402) |
| **SanctionsGuard** | `https://sanctionsguard.cloud.run/mcp` | OFAC SDN, UN, EU & UK sanctions, 2,530 ScamSniffer drainers & Level 1.5 RPC 1-hop crypto-wallet AML screener (Cloud Run) | `$0.01–$0.05` | [Glama](https://glama.ai/mcp/connectors/io.github.digitalfuture/sanctionsguard-x402) |
| **TokenGuard** | `https://tokenguard.cloud.run/mcp` | Pre-trade Solana SPL & EVM token honeypot, mint/freeze authority & liquidity oracle (`grade A+..F`, Cloud Run) | `$0.01–$0.02` | [Glama](https://glama.ai/mcp/connectors/io.github.digitalfuture/tokenguard-mcp) |
| **MarketPulse** | `https://marketpulse-mcp.cloud.run/mcp` | Hyperliquid funding carry, Polymarket top movers, Fear & Greed & DeFiLlama yields/stablecoins (Cloud Run) | `$0.005–$0.01` | [Glama](https://glama.ai/mcp/connectors/io.github.digitalfuture/marketpulse-mcp) |
| **SignalFeed** | `https://signals.digitalfuture.app/mcp` | Cryptographically blinded Ed25519 crypto trading signals & portfolio weights (`2,858` closed trades, `+891.69%`, Sharpe `2.55`) | `$0.05` | [Glama](https://glama.ai/mcp/connectors/io.github.digitalfuture/signalfeed-mcp) |
| **WebBrief** | `https://webbrief.digitalfuture.app/mcp` | SSRF-safe URL-to-Markdown, OpenGraph/JSON-LD metadata, RSS/Atom/JSON-Feed & XML sitemap extractor with prompt-injection hygiene (`PI-001..PI-003`) | `$0.002–$0.01` | [GitHub](https://github.com/digitalfuture/webbrief-mcp) |

---

## 3. 30-Second Setup

### Claude Code
Run [`configs/claude-code.sh`](./configs/claude-code.sh) (optionally export `DIGITALFUTURE_API_KEY="DF_LIVE_-..."` first):

```bash
export DIGITALFUTURE_API_KEY="DF_LIVE_-your-key-here" # optional for free tools
claude mcp add --transport http agentguard https://guard.digitalfuture.app/mcp \
  --header "X-API-Key: $DIGITALFUTURE_API_KEY"
claude mcp add --transport http docparse https://docparse.cloud.run/mcp \
  --header "X-API-Key: $DIGITALFUTURE_API_KEY"
claude mcp add --transport http docforge https://docforge.cloud.run/mcp \
  --header "X-API-Key: $DIGITALFUTURE_API_KEY"
claude mcp add --transport http sanctionsguard https://sanctionsguard.cloud.run/mcp \
  --header "X-API-Key: $DIGITALFUTURE_API_KEY"
claude mcp add --transport http tokenguard https://tokenguard.cloud.run/mcp \
  --header "X-API-Key: $DIGITALFUTURE_API_KEY"
claude mcp add --transport http marketpulse https://marketpulse-mcp.cloud.run/mcp \
  --header "X-API-Key: $DIGITALFUTURE_API_KEY"
claude mcp add --transport http signalfeed https://signals.digitalfuture.app/mcp \
  --header "X-API-Key: $DIGITALFUTURE_API_KEY"
claude mcp add --transport http webbrief https://webbrief.digitalfuture.app/mcp \
  --header "X-API-Key: $DIGITALFUTURE_API_KEY"
```

### Cursor (`.cursor/mcp.json`)
Copy [`configs/cursor-mcp.json`](./configs/cursor-mcp.json) to `.cursor/mcp.json` (replace `DF_LIVE_-YOUR_KEY` with your Polar.sh key, or remove `headers` to explore free tools).

### Claude Desktop & Windsurf
- Claude Desktop: [`configs/claude-desktop.json`](./configs/claude-desktop.json)
- Windsurf: [`configs/windsurf-mcp.json`](./configs/windsurf-mcp.json)

---

## 4. Runnable Code Examples

### Node.js (zero dependencies, Node 20+)
```bash
node examples/node-quickstart.mjs
# Optional paid call test:
DIGITALFUTURE_API_KEY="DF_LIVE_-..." node examples/node-quickstart.mjs
```

### Python 3 (zero dependencies, stdlib only)
```bash
python examples/python_quickstart.py
# Optional paid call test:
DIGITALFUTURE_API_KEY="DF_LIVE_-..." python examples/python_quickstart.py
```

### LangGraph (`langchain-mcp-adapters`)
See [`examples/langgraph_mcp_agent.py`](./examples/langgraph_mcp_agent.py) — loads `AgentGuard`, `FilingFeed`, `PkgShield`, and `DocParse` using one shared `X-API-Key: DF_LIVE_-...` header.

### OpenAI Agents SDK (`MCPServerStreamableHttp`)
See [`examples/openai_agents_mcp.py`](./examples/openai_agents_mcp.py).

### SignalFeed Copy-Rebalancer & Local Offline Ed25519 Verifier
Zero-dependency non-custodial starters that transparently separate historical `backfillImportedTrades` (`2,858` trades) from forward `liveCommittedTrades` (Ed25519 commit-then-reveal proofs anchored every 6 hours to GitHub at [`anchors/commitments.jsonl`](https://github.com/digitalfuture/signalfeed-mcp/blob/main/anchors/commitments.jsonl)):

```bash
# Node.js 20+: 100% local offline WebCrypto SHA-256 + Ed25519 verification
node examples/signalfeed_copy_agent.mjs

# Python 3 stdlib: track record + verify open/closed commitments
python examples/signalfeed_copy_agent.py

# Optional paid paper-rebalance dry-run ($0.05 via shared DF_LIVE_ or sig_live_ key):
DIGITALFUTURE_API_KEY="DF_LIVE_-..." node examples/signalfeed_copy_agent.mjs --equity 10000
DIGITALFUTURE_API_KEY="DF_LIVE_-..." python examples/signalfeed_copy_agent.py --equity 10000
```

---

## 5. Offline Skills & Additional Marketplaces

- **Agensi.io (`11/11 LIVE` offline standalone skills + 5 discounted bundles `$24 / $15 / $13 / $12 / $9`):** https://www.agensi.io/creators/digitalfuture
- **Apify Store (`5/5` Pay-Per-Event Actors, `$0.005–$0.01/run`):** https://apify.com/digitalfuture
- **paidbybots.com (`11/11 Claimed by operator`):** https://paidbybots.com
- **MCPRush (`11/11`: `7 live`, `4 checking`, `10/11 Grade A`):** https://mcprush.com/digitalfuture
- **Agents Index (`11/11 Verified + Partner badge LIVE`):** https://agentsindex.org/agents/io-github-digitalfuture-agentguard-x402/

## License
MIT
