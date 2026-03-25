import { Injectable, inject } from "@angular/core";
import { ExampleControllerService } from "../controller/example-controller.service";
import { Example } from "../entity/example.entity";
import { DateOrderEnum } from "../../common/model/date-order.model";

@Injectable({ providedIn: "root" })
export class ExampleStoreService {
    private controller = inject(ExampleControllerService);

    /* ───── State ───── */
    items: Example[] = [];
    itemsById = new Map<string, Example>();
    isLoading = false;
    hasMore = true;

    private readonly pageSize = 15;

    /* ───── Load (paginated) ───── */
    async get(reset = false): Promise<void> {
        if (this.isLoading) return;
        if (!reset && !this.hasMore) return;

        if (reset) {
            this.items = [];
            this.itemsById.clear();
            this.hasMore = true;
        }

        this.isLoading = true;
        try {
            const result = await this.controller.get(
                { limit: this.pageSize, offset: this.items.length },
                { created_at: DateOrderEnum.desc },
            );

            if (result.length < this.pageSize) {
                this.hasMore = false;
            }
            this.add(result);
        } finally {
            this.isLoading = false;
        }
    }

    /* ───── Add to local state ───── */
    private add(items: Example[]): void {
        for (const item of items) {
            if (!this.itemsById.has(item.id)) {
                this.items.push(item);
            }
            this.itemsById.set(item.id, item);
        }
    }

    /* ───── Create ───── */
    async create(payload: Partial<Example>): Promise<Example> {
        const created = await this.controller.create(payload);
        this.items.unshift(created);
        this.itemsById.set(created.id, created);
        return created;
    }

    /* ───── Update ───── */
    async update(id: string, payload: Partial<Example>): Promise<Example> {
        const updated = await this.controller.update(id, payload);
        this.itemsById.set(id, updated);
        const idx = this.items.findIndex(i => i.id === id);
        if (idx !== -1) this.items[idx] = updated;
        return updated;
    }

    /* ───── Delete ───── */
    async delete(id: string): Promise<void> {
        await this.controller.delete(id);
        this.itemsById.delete(id);
        this.items = this.items.filter(i => i.id !== id);
    }
}
