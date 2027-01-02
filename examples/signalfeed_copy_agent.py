"""Zero-dependency Python 3 SignalFeed Copy-Rebalancer & Proof Verifier starter.

Non-custodial dry-run ONLY — never executes live exchange orders.

Free run (track record + verify latest live_committed closed & open proofs):
    python examples/signalfeed_copy_agent.py

Optional paid paper-rebalance dry-run ($0.05 via Polar.sh DF_LIVE_ or sig_live_ key):
    DIGITALFUTURE_API_KEY="DF_LIVE_-..." python examples/signalfeed_copy_agent.py --equity 10000
"""

import json
import os
import sys
import urllib.error
import urllib.request

BASE_URL = os.environ.get("SIGNALFEED_URL", "https://signals.digitalfuture.app").rstrip("/")
API_KEY = os.environ.get("DIGITALFUTURE_API_KEY", "").strip()


def parse_equity() -> float:
    if "--equity" in sys.argv:
        idx = sys.argv.index("--equity")
        if idx + 1 < len(sys.argv):
            val = float(sys.argv[idx + 1])
            if val > 0:
                return val
    return 10000.0


def get_json(url: str, headers: dict | None = None) -> tuple[int, dict]:
    req_headers = {"User-Agent": "signalfeed-copy-starter/1.0", "Accept": "application/json"}
    if headers:
        req_headers.update(headers)
    req = urllib.request.Request(url, headers=req_headers, method="GET")
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            return resp.status, json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as err:
        return err.code, json.loads(err.read().decode("utf-8"))


def main() -> None:
    equity = parse_equity()
    _, tr = get_json(f"{BASE_URL}/v1/track-record")
    st = tr.get("stats", {})

    print("=== SignalFeed Track Record (Transparent Split) ===")
    print(
        f"Total: {st.get('totalTrades')} trades "
        f"({st.get('backfillImportedTrades')} historical backfill + {st.get('liveCommittedTrades')} live_committed forward)"
    )
    print(
        f"Return: {st.get('cumulativeReturnPct')}% | Sharpe: {st.get('sharpeRatio')} | "
        f"PF: {st.get('profitFactor')} | Max DD: -{st.get('maxDrawdownPct')}%"
    )

    recent_closed = tr.get("recentClosed", [])
    live_closed = next((x for x in recent_closed if x.get("verifiedMode") == "live_committed"), None)
    target_closed = live_closed or (recent_closed[0] if recent_closed else None)

    if target_closed:
        sid = target_closed["signalId"]
        _, v = get_json(f"{BASE_URL}/v1/verify/{sid}")
        print(f"CLOSED_VERIFY {sid} ({v.get('verifiedMode')}): valid={v.get('valid')}")
        if not v.get("valid"):
            sys.exit(1)

    open_list = tr.get("openCommitments", [])
    print(f"Open blinded commitments: {len(open_list)}")
    if open_list:
        oid = open_list[0]["signalId"]
        _, ov = get_json(f"{BASE_URL}/v1/verify/{oid}")
        print(f"OPEN_VERIFY {oid} ({ov.get('verifiedMode')}): valid={ov.get('valid')}")
        if not ov.get("valid"):
            sys.exit(1)

    if not API_KEY:
        print(
            f'\nTip: set DIGITALFUTURE_API_KEY="DF_LIVE_-..." to preview paper-rebalance '
            f"allocations for ${equity:.0f} equity."
        )
        return

    status, live = get_json(f"{BASE_URL}/v1/portfolio/live", headers={"X-API-Key": API_KEY})
    if status != 200:
        raise RuntimeError(f"/v1/portfolio/live returned HTTP {status}: {live}")

    snap = live.get("portfolio", live)
    print(f"\n=== Paper-Rebalance Dry-Run (${equity:.2f} Equity · Non-Custodial) ===")
    print(
        f"Snapshot: {snap.get('snapshotId')} | As Of: {snap.get('asOf')} | "
        f"Cash: {snap.get('cashPct')}% | Gross: {snap.get('grossExposurePct')}%"
    )
    for pos in snap.get("positions", []):
        w = float(pos.get("weightPct", 0))
        target_usd = equity * w / 100.0
        print(
            f"  {str(pos.get('symbol', '')).ljust(12)} {str(pos.get('side', '')).ljust(6)} "
            f"weight={w:.2f}%  lev={pos.get('leverage', 1)}x  target=${target_usd:.2f}"
        )


if __name__ == "__main__":
    main()
