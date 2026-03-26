import { Injectable, inject } from "@angular/core";
import { OpportunityControllerService } from "../controller/opportunity-controller.service";
import { OpportunityFields } from "../entity/opportunity.entity";
import { CreateOpportunityModel, UpdateOpportunityModel } from "../model/opportunity.model";

@Injectable({
    providedIn: "root",
})
export class OpportunityStoreService {
    private controller = inject(OpportunityControllerService);
    private pageSize = 15;

    items: OpportunityFields[] = [];
    itemsById = new Map<string, OpportunityFields>();
    isLoading = false;
    hasMore = true;

    async get(reset = false): Promise<void> {
        if (reset) {
            this.items = [];
            this.itemsById.clear();
            this.hasMore = true;
        }
        if (!this.hasMore) return;
        this.isLoading = true;
        try {
            const fetched = await this.controller.getAll({
                limit: this.pageSize,
                offset: this.items.length,
            });
            fetched.forEach(o => this.itemsById.set(o.id, o));
            this.items = [...this.items, ...fetched];
            this.hasMore = fetched.length === this.pageSize;
        } finally {
            this.isLoading = false;
        }
    }

    async create(payload: CreateOpportunityModel): Promise<OpportunityFields> {
        this.isLoading = true;
        try {
            const created = await this.controller.create(payload);
            this.itemsById.set(created.id, created);
            this.items = [created, ...this.items];
            return created;
        } finally {
            this.isLoading = false;
        }
    }

    async update(id: string, payload: UpdateOpportunityModel): Promise<OpportunityFields> {
        this.isLoading = true;
        try {
            const updated = await this.controller.update(id, payload);
            this.itemsById.set(id, updated);
            this.items = this.items.map(o => (o.id === id ? updated : o));
            return updated;
        } finally {
            this.isLoading = false;
        }
    }

    async delete(id: string): Promise<void> {
        this.isLoading = true;
        try {
            await this.controller.delete(id);
            this.itemsById.delete(id);
            this.items = this.items.filter(o => o.id !== id);
        } finally {
            this.isLoading = false;
        }
    }
}
