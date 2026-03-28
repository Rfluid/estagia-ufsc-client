import {
    Component,
    OnInit,
    OnDestroy,
    inject,
    ElementRef,
    ViewChild,
    AfterViewInit,
    NgZone,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { SessionStoreService } from "../../../core/session/store/session-store.service";
import { MessageStoreService } from "../../../core/message/store/message-store.service";
import { AgentChatService, AgentEvent } from "../../../core/chat/agent-chat.service";
import { MessageFields } from "../../../core/message/entity/message.entity";
import { MarkdownPipe } from "../../../core/common/pipe/markdown.pipe";

interface ChatMessage extends Partial<MessageFields> {
    role: "user" | "assistant";
    content: string;
    isPending?: boolean;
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
    imports: [CommonModule, FormsModule, MarkdownPipe],
    templateUrl: "./chat.component.html",
})
export class ChatComponent implements OnInit, AfterViewInit, OnDestroy {
    @ViewChild("scrollContainer") scrollContainer?: ElementRef<HTMLElement>;
    @ViewChild("scrollSentinel") scrollSentinel?: ElementRef<HTMLElement>;

    sessionStore = inject(SessionStoreService);
    messageStore = inject(MessageStoreService);
    private agentChat = inject(AgentChatService);
    private route = inject(ActivatedRoute);
    private zone = inject(NgZone);

    sessionId = "";
    messages: ChatMessage[] = [];
    inputText = "";
    isGenerating = false;
    errorMessage = "";
    thoughtMessage = "";
    sessionName = "";
    readonly suggestedMessages = SUGGESTED_MESSAGES;

    private observer?: IntersectionObserver;

    ngOnInit(): void {
        this.sessionId = this.route.snapshot.paramMap.get("id") ?? "";
        this.loadInitialMessages();
    }

    ngAfterViewInit(): void {
        this.setupInfiniteScroll();
    }

    ngOnDestroy(): void {
        this.observer?.disconnect();
    }

    async loadInitialMessages(): Promise<void> {
        await this.messageStore.get(this.sessionId, true);
        // Store returns DESC (newest first) — matches flex-col-reverse layout
        this.messages = this.messageStore.items.map(m => ({
            id: m.id,
            role: m.role,
            content: m.content,
            created_at: m.created_at,
            session_id: m.session_id,
        }));
        // Load session name if already set (e.g. returning to a named session)
        const session = this.sessionStore.items.find(s => s.id === this.sessionId);
        if (session?.name) this.sessionName = session.name;
    }

    async loadMoreMessages(): Promise<void> {
        if (this.messageStore.isLoading || !this.messageStore.hasMore) return;

        const container = this.scrollContainer?.nativeElement;
        const previousScrollHeight = container?.scrollHeight ?? 0;

        await this.messageStore.get(this.sessionId);
        this.messages = this.messageStore.items.map(m => ({
            id: m.id,
            role: m.role,
            content: m.content,
            created_at: m.created_at,
            session_id: m.session_id,
        }));

        // Preserve scroll position after prepending older messages
        if (container) {
            requestAnimationFrame(() => {
                const newScrollHeight = container.scrollHeight;
                container.scrollTop += newScrollHeight - previousScrollHeight;
            });
        }
    }

    async sendMessage(text?: string): Promise<void> {
        const content = (text ?? this.inputText).trim();
        if (!content || this.isGenerating) return;

        this.inputText = "";
        this.isGenerating = true;
        this.errorMessage = "";

        // Newest-first array: unshift new messages to index 0
        const userMsg: ChatMessage = { role: "user", content };
        const assistantMsg: ChatMessage = { role: "assistant", content: "", isPending: true };
        this.messages = [assistantMsg, userMsg, ...this.messages];

        try {
            for await (const event of this.agentChat.sendMessage(this.sessionId, content)) {
                if (event.type === "error") {
                    throw new Error(event?.name || event?.content || "Agent stream error");
                }
                this.handleEvent(event, assistantMsg);
            }
        } catch (error) {
            this.errorMessage =
                error instanceof Error && error.message
                    ? error.message
                    : "Failed to get a response. Please try again.";
            // Remove the pending assistant bubble
            this.messages = this.messages.filter(m => m !== assistantMsg);
        } finally {
            assistantMsg.isPending = false;
            this.thoughtMessage = "";
            this.isGenerating = false;
        }
    }

    private handleEvent(event: AgentEvent, assistantMsg: ChatMessage): void {
        if (event.type === "token" && event.content) {
            this.thoughtMessage = "";
            assistantMsg.content += event.content;
        } else if (event.type === "thought" && event.content) {
            this.thoughtMessage = event.content;
        } else if (event.type === "session_name" && event.name) {
            this.sessionName = event.name;
            this.sessionStore.updateName(this.sessionId, event.name);
        }
    }

    private setupInfiniteScroll(): void {
        if (!this.scrollSentinel?.nativeElement) return;

        this.observer = new IntersectionObserver(
            entries => {
                if (entries[0]?.isIntersecting) {
                    this.zone.run(() => this.loadMoreMessages());
                }
            },
            {
                root: this.scrollContainer?.nativeElement,
                threshold: 0.1,
            },
        );

        this.observer.observe(this.scrollSentinel.nativeElement);
    }
}
