export type ProfileChatEvent =
  | { type: "text"; text: string }
  | { type: "source"; text: string }
  | { type: "trace"; step?: string; status?: string; message?: string }
  | { type: "error"; message: string };

export type ChatTurn = { role: "user" | "assistant"; text: string };

const sessionKey = "portfolio-agentcore-session";

export function chatSessionId() {
  const existing = sessionStorage.getItem(sessionKey);
  if (existing) return existing;
  const id = `visitor${crypto.randomUUID().replace(/-/g, "")}`;
  sessionStorage.setItem(sessionKey, id);
  return id;
}

export async function streamProfileChat(
  query: string,
  onEvent: (event: ProfileChatEvent) => void,
  signal?: AbortSignal,
  history: ChatTurn[] = []
) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, history, sessionId: chatSessionId() }),
    signal
  });

  if (!response.ok || !response.body) {
    throw new Error("Profile retrieval failed.");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      if (!line.trim()) continue;
      onEvent(JSON.parse(line) as ProfileChatEvent);
    }
  }

  if (buffer.trim()) onEvent(JSON.parse(buffer) as ProfileChatEvent);
}
