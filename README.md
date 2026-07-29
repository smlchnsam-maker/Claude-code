# Claude-code

## Alpha Vantage MCP

This repo is configured (see `.mcp.json`) to connect to Alpha Vantage's hosted MCP
server, giving Claude Code tools for real-time and historical market data
(quotes, fundamentals, technical indicators, etc.) — useful alongside the
finance agents/skills in `.claude/`.

To use it:

1. Get a free API key from https://www.alphavantage.co/support/#api-key
2. Set it as an environment variable before starting Claude Code:
   ```
   export ALPHAVANTAGE_API_KEY=your_key_here
   ```
3. Run `/mcp` in Claude Code to confirm the `alphavantage` server is connected.
