type JsonRpcSuccess<T> = {
  jsonrpc: "2.0";
  id: number;
  result: T;
};

type JsonRpcFailure = {
  jsonrpc: "2.0";
  id: number;
  error: {
    code: number;
    message: string;
    data?: unknown;
  };
};

type JsonRpcResponse<T> = JsonRpcSuccess<T> | JsonRpcFailure;

type InitializeResult = {
  serverInfo?: {
    name?: string;
    version?: string;
  };
};

type ListToolsResult = {
  tools?: Array<{
    name: string;
    description?: string;
  }>;
};

function getEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

async function callMcp<T>(method: string, params: Record<string, unknown>, id: number): Promise<T> {
  const serverUrl = getEnv("MCP_SERVER_URL");
  const authToken = process.env.MCP_AUTH_TOKEN;

  const headers: Record<string, string> = {
    "Content-Type": "application/json"
  };

  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  const response = await fetch(serverUrl, {
    method: "POST",
    headers,
    body: JSON.stringify({
      jsonrpc: "2.0",
      id,
      method,
      params
    })
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`MCP request failed (${response.status}): ${text}`);
  }

  const payload = (await response.json()) as JsonRpcResponse<T>;
  if ("error" in payload) {
    throw new Error(`MCP error ${payload.error.code}: ${payload.error.message}`);
  }

  return payload.result;
}

async function run(): Promise<void> {
  const initResult = await callMcp<InitializeResult>(
    "initialize",
    {
      protocolVersion: "2024-11-05",
      clientInfo: {
        name: "typescript-interview-sample",
        version: "1.0.0"
      },
      capabilities: {}
    },
    1
  );

  console.log("Connected to MCP server:");
  console.log(
    `- name: ${initResult.serverInfo?.name ?? "unknown"} | version: ${initResult.serverInfo?.version ?? "unknown"}`
  );

  const toolsResult = await callMcp<ListToolsResult>("tools/list", {}, 2);
  const toolNames = (toolsResult.tools ?? []).map((tool) => tool.name);

  console.log("\nTools available:");
  if (toolNames.length === 0) {
    console.log("- No tools returned by server.");
    return;
  }

  for (const toolName of toolNames) {
    console.log(`- ${toolName}`);
  }
}

run().catch((error: unknown) => {
  if (error instanceof Error) {
    console.error(`MCP sample failed: ${error.message}`);
  } else {
    console.error("MCP sample failed with an unknown error.");
  }
  process.exitCode = 1;
});

export {};
