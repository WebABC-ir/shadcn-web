import { agentTools, createAgent } from "@ui-sdk/web/agent";

export type AgentBridge = ReturnType<typeof mountAgentBridge>;

/**
 * Exposes UI SDK's WebMCP-compatible agent bridge (`snapshot`, `query`, `act`)
 * for every registered `@ui-sdk/web` component on the page.
 */
export function mountAgentBridge() {
  const agent = createAgent();
  return {
    agent,
    tools: {
      snapshot: () => agent.snapshot(),
      query: (options: Parameters<typeof agent.query>[0]) =>
        agent.query(options),
      act: (request: Parameters<typeof agent.act>[0]) => agent.act(request),
    },
    definitions: agentTools,
  };
}
