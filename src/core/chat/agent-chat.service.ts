import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment";
import { AuthService } from "../auth/service/auth.service";
import { inject } from "@angular/core";

export type AgentEventType =
    | "token"
    | "thought"
    | "tool_start"
    | "tool_end"
    | "done"
    | "error"
    | "session_name";

export interface AgentEvent {
    type: AgentEventType;
    content?: string;
    tool?: string;
    session_id?: string;
    name?: string;
}

@Injectable({
    providedIn: "root",
})
export class AgentChatService {
    private auth = inject(AuthService);

    /**
     * Sends a message to the agent and yields SSE AgentEvents.
     * Uses fetch() + ReadableStream instead of EventSource because EventSource
     * does not support POST requests or custom Authorization headers.
     */
    prefix = `http${environment.agentServerSecurity ? "s" : ""}://${environment.agentServerUrl}`;

    async *sendMessage(sessionId: string, message: string): AsyncGenerator<AgentEvent> {
        const token = this.auth.getToken();
        const response = await fetch(`${this.prefix}/chat/${sessionId}/stream`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ message }),
        });

        if (!response.ok || !response.body) {
            throw new Error(`Agent stream error: ${response.status}`);
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });

            // SSE lines end with \n\n, data lines start with "data: "
            const parts = buffer.split("\n\n");
            buffer = parts.pop() ?? "";

            for (const part of parts) {
                const line = part.trim();
                if (!line.startsWith("data:")) continue;
                const jsonStr = line.slice("data:".length).trim();
                try {
                    const event: AgentEvent = JSON.parse(jsonStr);
                    yield event;
                } catch {
                    // skip malformed SSE line
                }
            }
        }
    }
}
