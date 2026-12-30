#!/usr/bin/env bash
set -euo pipefail

# Optional: set your shared Polar.sh prepaid key (works across all 11 services).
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

add_server agentguard  "https://agentguard.pulauberapi.workers.dev/mcp"
add_server agentproof  "https://agentproof.pulauberapi.workers.dev/mcp"
add_server chaindecode "https://chaindecode.pulauberapi.workers.dev/mcp"
add_server filingfeed  "https://filingfeed.pulauberapi.workers.dev/mcp"
add_server pkgshield   "https://pkgshield.pulauberapi.workers.dev/mcp"
add_server scrubfix    "https://scrubfix.pulauberapi.workers.dev/mcp"
add_server finmath     "https://finmath.pulauberapi.workers.dev/mcp"
add_server agentlint   "https://agentlint.pulauberapi.workers.dev/mcp"
add_server docparse    "https://docparse.cloud.run/mcp"
add_server docforge       "https://docforge.cloud.run/mcp"
add_server sanctionsguard "https://sanctionsguard.cloud.run/mcp"

echo "Added all 11 DigitalFuture Remote MCP servers to Claude Code."
