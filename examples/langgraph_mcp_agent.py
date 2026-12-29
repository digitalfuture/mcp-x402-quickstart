"""LangGraph + langchain-mcp-adapters example using one shared DigitalFuture DF_LIVE_ API key.

Install:
    pip install langgraph langchain-mcp-adapters langchain-openai
Run:
    export OPENAI_API_KEY="sk-..."
    export DIGITALFUTURE_API_KEY="DF_LIVE_-..."  # https://buy.polar.sh/polar_cl_FJa66QZyMpP1QpVxGxYcrYiz4Qd4GBmGywNSV1uySi6
    python examples/langgraph_mcp_agent.py
"""

import asyncio
import os
from langchain_mcp_adapters.client import MultiServerMCPClient
from langgraph.prebuilt import create_react_agent


async def main() -> None:
    api_key = os.environ["DIGITALFUTURE_API_KEY"]
    headers = {"X-API-Key": api_key}

    client = MultiServerMCPClient(
        {
            "agentguard": {
                "transport": "streamable_http",
                "url": "https://agentguard.pulauberapi.workers.dev/mcp",
                "headers": headers,
            },
            "filingfeed": {
                "transport": "streamable_http",
                "url": "https://filingfeed.pulauberapi.workers.dev/mcp",
                "headers": headers,
            },
            "pkgshield": {
                "transport": "streamable_http",
                "url": "https://pkgshield.pulauberapi.workers.dev/mcp",
                "headers": headers,
            },
            "docparse": {
                "transport": "streamable_http",
                "url": "https://docparse.cloud.run/mcp",
                "headers": headers,
            },
        }
    )

    tools = await client.get_tools()
    agent = create_react_agent("openai:gpt-4o-mini", tools)
    result = await agent.ainvoke(
        {
            "messages": [
                {
                    "role": "user",
                    "content": "Audit npm package 'requests' for typosquatting and summarize safe x402 PDF parsing options.",
                }
            ]
        }
    )
    print(result["messages"][-1].content)


if __name__ == "__main__":
    asyncio.run(main())
