export interface MessageFields {
    id: string;
    session_id: string;
    role: "user" | "assistant";
    content: string;
    created_at: Date;
}
