import { Injectable, inject } from "@angular/core";
import { SessionControllerService } from "../controller/session-controller.service";
import { SessionFields } from "../entity/session.entity";

@Injectable({
    providedIn: "root",
})
export class SessionStoreService {
    private controller = inject(SessionControllerService);
    private pageSize = 15;

    items: SessionFields[] = [];
    current: SessionFields | null = null;
    isLoading = false;
    hasMore = true;

    async get(reset = false): Promise<void> {
        if (reset) {
            if (this.isLoading) return;
            this.items = [];
            this.hasMore = true;
        }
        if (!this.hasMore) return;
        this.isLoading = true;
        try {
            const fetched = await this.controller.getAll({
                limit: this.pageSize,
                offset: this.items.length,
            });
            this.items = [...this.items, ...fetched];
            this.hasMore = fetched.length === this.pageSize;
        } finally {
            this.isLoading = false;
        }
    }

    async create(): Promise<SessionFields> {
        this.isLoading = true;
        try {
            const session = await this.controller.create();
            this.items = [session, ...this.items];
            this.current = session;
            return session;
        } finally {
            this.isLoading = false;
        }
    }

    async loadById(id: string): Promise<void> {
        this.isLoading = true;
        try {
            this.current = await this.controller.getById(id);
        } finally {
            this.isLoading = false;
        }
    }

    updateName(id: string, name: string): void {
        const session = this.items.find(s => s.id === id);
        if (session) session.name = name;
        if (this.current?.id === id) this.current = { ...this.current, name };
    }
}
