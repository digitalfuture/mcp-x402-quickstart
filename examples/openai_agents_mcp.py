"""OpenAI Agents SDK example connecting to DigitalFuture Remote MCP servers with one shared DF_LIVE_ key.

Install:
    pip install openai-agents
Run:
    export OPENAI_API_KEY="sk-..."
    export DIGITALFUTURE_API_KEY="DF_LIVE_-..."  # https://buy.polar.sh/polar_cl_FJa66QZyMpP1QpVxGxYcrYiz4Qd4GBmGywNSV1uySi6
    python examples/openai_agents_mcp.py
"""

import asyncio
import os
from agents import Agent, Runner
from agents.mcp import MCPServerStreamableHttp


async def main() -> None:
    headers = {"X-API-Key": os.environ["DIGITALFUTURE_API_KEY"]}

    async with (
        MCPServerStreamableHttp(
            name="AgentGuard",
            params={"url": "https://agentguard.pulauberapi.workers.dev/mcp", "headers": headers},
        ) as agentguard,
        MCPServerStreamableHttp(
            name="DocParse",
            params={"url": "https://docparse.cloud.run/mcp", "headers": headers},
        ) as docparse,
    ):
        agent = Agent(
            name="DigitalFuture Assistant",
            instructions="Use AgentGuard to verify MCP/x402 safety and DocParse to convert documents to Markdown.",
            mcp_servers=[agentguard, docparse],
        )
        result = await Runner.run(agent, "Check get_agentguard_info and list DocParse capabilities.")
        print(result.final_output)


if __name__ == "__main__":
    asyncio.run(main())
