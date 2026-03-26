import { Component, OnInit, OnDestroy, inject, ElementRef, ViewChild } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { SessionStoreService } from "../../../core/session/store/session-store.service";
import { AgentChatService, AgentEvent } from "../../../core/chat/agent-chat.service";
import { MessageFields } from "../../../core/message/entity/message.entity";

interface ChatMessage extends Partial<MessageFields> {
    role: "user" | "assistant";
    content: string;
    isPending?: boolean;
}

interface ToolCallStatus {
    tool: string;
    active: boolean;
}

const SUGGESTED_MESSAGES = [
    "Find me internships in computer vision",
    "What labs are doing machine learning research?",
    "Help me discover opportunities that match my interests",
    "Tell me about internships in data science",
];

@Component({
    selector: "app-chat",
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: "./chat.component.html",
})
export class ChatComponent implements OnInit, OnDestroy {
    @ViewChild("messagesEnd") messagesEnd?: ElementRef;

    sessionStore = inject(SessionStoreService);
    private agentChat = inject(AgentChatService);
    private route = inject(ActivatedRoute);

    sessionId = "";
    messages: ChatMessage[] = [];
    inputText = "";
    isSending = false;
    errorMessage = "";
    activeToolCall: ToolCallStatus | null = null;
    readonly suggestedMessages = SUGGESTED_MESSAGES;

    ngOnInit(): void {
        this.sessionId = this.route.snapshot.paramMap.get("id") ?? "";
        this.loadSession();
    }

    ngOnDestroy(): void { }

    async loadSession(): Promise<void> {
        await this.sessionStore.loadById(this.sessionId);
        const session = this.sessionStore.current;
        if (session?.messages) {
            this.messages = session.messages.map(m => ({
                id: m.id,
                role: m.role,
                content: m.content,
                created_at: m.created_at,
                session_id: m.session_id,
            }));
        }
        this.scrollToBottom();
    }

    async sendMessage(text?: string): Promise<void> {
        const content = (text ?? this.inputText).trim();
        if (!content || this.isSending) return;

        this.inputText = "";
        this.isSending = true;
        this.errorMessage = "";

        // Optimistic user bubble
        this.messages.push({ role: "user", content });
        // Pending assistant bubble
        const assistantMsg: ChatMessage = { role: "assistant", content: "", isPending: true };
        this.messages.push(assistantMsg);
        this.scrollToBottom();

        try {
            for await (const event of this.agentChat.sendMessage(this.sessionId, content)) {
                this.handleEvent(event, assistantMsg);
            }
        } catch {
            this.errorMessage = "Failed to get a response. Please try again.";
            this.messages.pop(); // remove pending bubble
        } finally {
            assistantMsg.isPending = false;
            this.activeToolCall = null;
            this.isSending = false;
            this.scrollToBottom();
        }
    }

    private handleEvent(event: AgentEvent, assistantMsg: ChatMessage): void {
        if (event.type === "token" && event.content) {
            assistantMsg.content += event.content;
            this.scrollToBottom();
        } else if (event.type === "tool_call" && event.tool) {
            this.activeToolCall = { tool: event.tool, active: event.status === "start" };
            if (event.status === "end") this.activeToolCall = null;
        }
    }

    private scrollToBottom(): void {
        setTimeout(() => {
            this.messagesEnd?.nativeElement?.scrollIntoView({ behavior: "smooth" });
        }, 0);
    }
}
