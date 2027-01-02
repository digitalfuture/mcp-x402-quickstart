#!/usr/bin/env bash
set -euo pipefail

# Optional: set your shared Polar.sh prepaid key (works across all 14 services).
# Buy credits ($5/$10/$20, never expires):
# https://buy.polar.sh/polar_cl_FJa66QZyMpP1QpVxGxYcrYiz4Qd4GBmGywNSV1uySi6
KEY="${DIGITALFUTURE_API_KEY:-}"

add_server() {
  local name="$1"
  local url="$2"
  if [[ -n "$KEY" ]]; then
    claude mcp add --transport http "$name" "$url" --header "X-API-Key: $KEY"
  else
    claude mcp add --transport http "$name" "$url"
  fi
}

add_server agentguard     "https://guard.digitalfuture.app/mcp"
add_server agentproof     "https://proof.digitalfuture.app/mcp"
add_server chaindecode    "https://decode.digitalfuture.app/mcp"
add_server filingfeed     "https://filings.digitalfuture.app/mcp"
add_server pkgshield      "https://pkgshield.digitalfuture.app/mcp"
add_server scrubfix       "https://scrubfix.digitalfuture.app/mcp"
add_server finmath        "https://finmath.digitalfuture.app/mcp"
add_server agentlint      "https://lint.digitalfuture.app/mcp"
add_server docparse       "https://docparse.cloud.run/mcp"
add_server docforge       "https://docforge.cloud.run/mcp"
add_server sanctionsguard "https://sanctionsguard.cloud.run/mcp"
add_server tokenguard     "https://tokenguard.cloud.run/mcp"
add_server marketpulse    "https://marketpulse-mcp.cloud.run/mcp"
add_server signalfeed     "https://signals.digitalfuture.app/mcp"

echo "Added all 14 DigitalFuture Remote MCP servers to Claude Code."
