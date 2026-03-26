import { Injectable, inject } from "@angular/core";
import { MessageControllerService } from "../controller/message-controller.service";
import { MessageFields } from "../entity/message.entity";

@Injectable({
    providedIn: "root",
})
export class MessageStoreService {
    private controller = inject(MessageControllerService);
    private pageSize = 20;

    items: MessageFields[] = [];
    isLoading = false;
    hasMore = true;

    async get(sessionId: string, reset = false): Promise<void> {
        if (reset) {
            this.items = [];
            this.hasMore = true;
        }
        if (!this.hasMore || this.isLoading) return;
        this.isLoading = true;
        try {
            const fetched = await this.controller.getBySession(sessionId, {
                limit: this.pageSize,
                offset: this.items.length,
            });
            this.items = [...this.items, ...fetched];
            this.hasMore = fetched.length === this.pageSize;
        } finally {
            this.isLoading = false;
        }
    }
}
