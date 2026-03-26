import { Injectable, inject } from "@angular/core";
import { PreferenceControllerService } from "../controller/preference-controller.service";
import { PreferenceFields } from "../entity/preference.entity";

@Injectable({
    providedIn: "root",
})
export class PreferenceStoreService {
    private controller = inject(PreferenceControllerService);

    items: PreferenceFields[] = [];
    isLoading = false;

    async load(): Promise<void> {
        this.isLoading = true;
        try {
            this.items = await this.controller.getAll();
        } finally {
            this.isLoading = false;
        }
    }

    async add(label: string): Promise<PreferenceFields> {
        this.isLoading = true;
        try {
            const created = await this.controller.create({ label });
            this.items = [created, ...this.items];
            return created;
        } finally {
            this.isLoading = false;
        }
    }

    async remove(id: string): Promise<void> {
        this.isLoading = true;
        try {
            await this.controller.delete(id);
            this.items = this.items.filter(p => p.id !== id);
        } finally {
            this.isLoading = false;
        }
    }
}
