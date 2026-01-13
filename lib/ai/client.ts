/**
 * DeepSeek AI Client
 * 
 * This is the ONLY AI provider used in Stubbly.
 * All AI operations must go through this client.
 * 
 * SECURITY: Never expose API keys to the client.
 * This file should ONLY be imported in server-side code.
 */

const DEEPSEEK_API_URL = "https://api.deepseek.com/v1/chat/completions";
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;

// Runtime validation - log once on server startup
if (typeof window === "undefined") {
  // Server-side only check
  if (DEEPSEEK_API_KEY) {
    console.log("DeepSeek API key loaded: true");
  } else {
    console.warn("DeepSeek API key loaded: false");
    console.warn("  Add DEEPSEEK_API_KEY to .env.local and restart the dev server");
  }
}

export interface DeepSeekMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface DeepSeekResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

/**
 * Call DeepSeek API with messages
 * Always returns structured JSON (parsed from response)
 */
export async function callDeepSeek(
  messages: DeepSeekMessage[],
  options?: {
    temperature?: number;
    max_tokens?: number;
    response_format?: { type: "json_object" };
  }
): Promise<string> {
  console.log("[callDeepSeek] Function started");
  console.log("[callDeepSeek] API key present:", !!DEEPSEEK_API_KEY);
  console.log("[callDeepSeek] API key length:", DEEPSEEK_API_KEY?.length || 0);
  console.log("[callDeepSeek] Messages:", messages.length);
  console.log("[callDeepSeek] Options:", JSON.stringify(options, null, 2));

  if (!DEEPSEEK_API_KEY) {
    console.error("[callDeepSeek] API key missing!");
    throw new Error(
      "DEEPSEEK_API_KEY is not set. " +
      "Please add DEEPSEEK_API_KEY to your .env.local file and restart the dev server. " +
      "Get your API key from: https://platform.deepseek.com/"
    );
  }

  try {
    const requestBody = {
      model: "deepseek-chat",
      messages,
      temperature: options?.temperature ?? 0.7,
      max_tokens: options?.max_tokens ?? 4000,
      ...(options?.response_format && { response_format: options.response_format }),
    };

    console.log("[callDeepSeek] Request URL:", DEEPSEEK_API_URL);
    console.log("[callDeepSeek] Request body (sanitized):", {
      model: requestBody.model,
      messages_count: requestBody.messages.length,
      temperature: requestBody.temperature,
      max_tokens: requestBody.max_tokens,
      has_response_format: !!requestBody.response_format,
    });

    console.log("[callDeepSeek] Making fetch request...");
    const response = await fetch(DEEPSEEK_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify(requestBody),
    });

    console.log("[callDeepSeek] Response status:", response.status);
    console.log("[callDeepSeek] Response ok:", response.ok);
    console.log("[callDeepSeek] Response headers:", Object.fromEntries(response.headers.entries()));

    if (!response.ok) {
      const errorText = await response.text();
      console.error("[callDeepSeek] API error response:", errorText);
      throw new Error(`DeepSeek API error: ${response.status} ${errorText}`);
    }

    console.log("[callDeepSeek] Parsing JSON response...");
    const data: DeepSeekResponse = await response.json();
    console.log("[callDeepSeek] Raw response received:");
    console.log("[callDeepSeek] - Response ID:", data.id);
    console.log("[callDeepSeek] - Model:", data.model);
    console.log("[callDeepSeek] - Choices count:", data.choices?.length || 0);
    console.log("[callDeepSeek] - Full response structure:", JSON.stringify(data, null, 2));

    // Safely extract content - handle different possible response structures
    let content: string | undefined;

    // Try standard OpenAI-compatible format first
    if (data.choices && data.choices.length > 0) {
      const firstChoice = data.choices[0];
      if (firstChoice.message) {
        content = firstChoice.message.content;
        console.log("[callDeepSeek] Content from choices[0].message.content");
      } else if ((firstChoice as any).text) {
        content = (firstChoice as any).text;
        console.log("[callDeepSeek] Content from choices[0].text");
      }
    }

    // Fallback: check for direct content field
    if (!content && (data as any).content) {
      content = (data as any).content;
      console.log("[callDeepSeek] Content from data.content");
    }

    // Fallback: check for text field
    if (!content && (data as any).text) {
      content = (data as any).text;
      console.log("[callDeepSeek] Content from data.text");
    }

    console.log("[callDeepSeek] Extracted content type:", typeof content);
    console.log("[callDeepSeek] Extracted content length:", content?.length || 0);
    console.log("[callDeepSeek] Extracted content preview:", content?.substring(0, 200) || "empty");

    if (!content || typeof content !== "string") {
      console.error("[callDeepSeek] No valid content found in response");
      console.error("[callDeepSeek] Response structure:", JSON.stringify(data, null, 2));
      throw new Error(`No content in DeepSeek response. Response structure: ${JSON.stringify(data)}`);
    }

    return content;
  } catch (error: any) {
    console.error("[callDeepSeek] Error caught:");
    console.error("[callDeepSeek] - Error type:", error.constructor.name);
    console.error("[callDeepSeek] - Error message:", error.message);
    console.error("[callDeepSeek] - Error stack:", error.stack);
    
    // Re-throw with more context
    if (error.message.includes("DeepSeek API error") || error.message.includes("No content")) {
      throw error;
    }
    
    throw new Error(`AI generation failed: ${error.message}`);
  }
}

/**
 * Call DeepSeek and parse JSON response
 * Validates the response is valid JSON
 */
export async function callDeepSeekJSON<T>(
  messages: DeepSeekMessage[],
  options?: {
    temperature?: number;
    max_tokens?: number;
  }
): Promise<T> {
  const content = await callDeepSeek(messages, {
    ...options,
    response_format: { type: "json_object" },
  });

  try {
    return JSON.parse(content) as T;
  } catch (error) {
    console.error("Failed to parse AI JSON response:", content);
    throw new Error("AI returned invalid JSON");
  }
}
