type ChatCompletionMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

type ChatCompletionResponse = {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
};

function getEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

async function callLlm(messages: ChatCompletionMessage[]): Promise<string> {
  const apiUrl = getEnv("LLM_API_URL");
  const apiKey = getEnv("LLM_API_KEY");
  const model = getEnv("LLM_MODEL");

  const response = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.2
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`LLM request failed (${response.status}): ${errorText}`);
  }

  const data = (await response.json()) as ChatCompletionResponse;
  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error("LLM response did not include choices[0].message.content");
  }

  return content.trim();
}

async function run(): Promise<void> {
  const messages: ChatCompletionMessage[] = [
    { role: "system", content: "You are a concise interview helper." },
    {
      role: "user",
      content: "Explain TypeScript type narrowing in 3 short bullet points."
    }
  ];

  const answer = await callLlm(messages);
  console.log("LLM response:\n");
  console.log(answer);
}

run().catch((error: unknown) => {
  if (error instanceof Error) {
    console.error(`LLM sample failed: ${error.message}`);
  } else {
    console.error("LLM sample failed with an unknown error.");
  }
  process.exitCode = 1;
});

export {};
