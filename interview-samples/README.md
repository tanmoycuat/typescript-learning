# Interview Sample Programs (TypeScript)

This folder keeps **separate programs** so each interview topic is clear and easy to explain.

## Programs

1. `01-read-write.ts`  
   Reads from a source file and writes processed output.

2. `02-call-llm.ts`  
   Calls an LLM using an OpenAI-compatible HTTP API.

3. `03-connect-public-mcp.ts`  
   Connects to a public MCP server over HTTP and lists tools.

## Run commands

```bash
npm run interview:read-write
npm run interview:llm
npm run interview:mcp
```

## Environment variables

### LLM sample (`02-call-llm.ts`)

- `LLM_API_URL` (example: `https://api.openai.com/v1/chat/completions`)
- `LLM_API_KEY`
- `LLM_MODEL` (example: `gpt-4o-mini`)

### MCP sample (`03-connect-public-mcp.ts`)

- `MCP_SERVER_URL` (public MCP server endpoint that supports JSON-RPC over HTTP)
- `MCP_AUTH_TOKEN` (optional)

## Interview explanation tip

Explain each sample in this order:
1. **Input**
2. **Validation**
3. **Processing / API call**
4. **Output**
5. **Error handling**
