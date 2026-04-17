import { describe, it, expect, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the invokeLLM function
vi.mock("./_core/llm", () => ({
  invokeLLM: vi.fn(),
}));

import { invokeLLM } from "./_core/llm";

const mockInvokeLLM = invokeLLM as ReturnType<typeof vi.fn>;

function createTestContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("Chatbot Router", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should successfully respond to a chat message", async () => {
    const mockResponse = "RIVR Systems offers four core services: Web Design, Development, Branding, and Motion & 3D.";

    mockInvokeLLM.mockResolvedValueOnce({
      choices: [
        {
          message: {
            content: mockResponse,
          },
        },
      ],
    });

    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.chatbot.chat({
      messages: [
        {
          role: "user",
          content: "What services does RIVR offer?",
        },
      ],
    });

    expect(result.response).toBe(mockResponse);
    expect(mockInvokeLLM).toHaveBeenCalled();

    // Verify the system prompt was included
    const callArgs = mockInvokeLLM.mock.calls[0][0];
    expect(callArgs.messages[0].role).toBe("system");
    expect(callArgs.messages[0].content).toContain("RIVR Assistant");
    expect(callArgs.messages[0].content).toContain("RIVR Systems");
  });

  it("should include knowledge base in system prompt", async () => {
    mockInvokeLLM.mockResolvedValueOnce({
      choices: [
        {
          message: {
            content: "Test response",
          },
        },
      ],
    });

    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    await caller.chatbot.chat({
      messages: [
        {
          role: "user",
          content: "Tell me about pricing",
        },
      ],
    });

    const callArgs = mockInvokeLLM.mock.calls[0][0];
    const systemPrompt = callArgs.messages[0].content;

    // Verify knowledge base content is included
    expect(systemPrompt).toContain("Launchpad");
    expect(systemPrompt).toContain("Scale");
    expect(systemPrompt).toContain("Enterprise");
    expect(systemPrompt).toContain("$500");
    expect(systemPrompt).toContain("jonas@rivrsystems.com");
  });

  it("should filter out system messages from user input", async () => {
    mockInvokeLLM.mockResolvedValueOnce({
      choices: [
        {
          message: {
            content: "Response",
          },
        },
      ],
    });

    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    await caller.chatbot.chat({
      messages: [
        {
          role: "system",
          content: "This should be filtered",
        },
        {
          role: "user",
          content: "User question",
        },
      ],
    });

    const callArgs = mockInvokeLLM.mock.calls[0][0];
    const messages = callArgs.messages;

    // First message should be the system prompt with knowledge base
    expect(messages[0].role).toBe("system");
    expect(messages[0].content).toContain("RIVR Assistant");

    // Second message should be the user message
    expect(messages[1].role).toBe("user");
    expect(messages[1].content).toBe("User question");

    // System message from input should be filtered out
    expect(messages.some((m: any) => m.content === "This should be filtered")).toBe(false);
  });

  it("should handle LLM errors gracefully", async () => {
    mockInvokeLLM.mockRejectedValueOnce(new Error("LLM service unavailable"));

    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.chatbot.chat({
        messages: [
          {
            role: "user",
            content: "Test message",
          },
        ],
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toContain("LLM service unavailable");
    }
  });

  it("should throw error when LLM returns empty response", async () => {
    mockInvokeLLM.mockResolvedValueOnce({
      choices: [
        {
          message: {
            content: "",
          },
        },
      ],
    });

    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.chatbot.chat({
        messages: [
          {
            role: "user",
            content: "Test message",
          },
        ],
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toContain("Chatbot response failed");
    }
  });

  it("should trim whitespace from response", async () => {
    const responseWithWhitespace = "  Response with extra spaces  \n";

    mockInvokeLLM.mockResolvedValueOnce({
      choices: [
        {
          message: {
            content: responseWithWhitespace,
          },
        },
      ],
    });

    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.chatbot.chat({
      messages: [
        {
          role: "user",
          content: "Test",
        },
      ],
    });

    expect(result.response).toBe("Response with extra spaces");
  });

  it("should handle multiple conversation turns", async () => {
    mockInvokeLLM.mockResolvedValueOnce({
      choices: [
        {
          message: {
            content: "Second response",
          },
        },
      ],
    });

    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.chatbot.chat({
      messages: [
        {
          role: "user",
          content: "First question",
        },
        {
          role: "assistant",
          content: "First response",
        },
        {
          role: "user",
          content: "Second question",
        },
      ],
    });

    expect(result.response).toBe("Second response");

    const callArgs = mockInvokeLLM.mock.calls[0][0];
    const messages = callArgs.messages;

    // Should have system prompt + all user/assistant messages
    expect(messages.length).toBeGreaterThanOrEqual(3);
    expect(messages[0].role).toBe("system");
  });
});
