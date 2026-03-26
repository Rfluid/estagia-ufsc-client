import { Injectable, inject } from "@angular/core";
import { LabControllerService } from "../controller/lab-controller.service";
import { LabFields } from "../entity/lab.entity";
import { UpdateLabModel } from "../model/update-lab.model";

@Injectable({
    providedIn: "root",
})
export class LabStoreService {
    private controller = inject(LabControllerService);

    profile: LabFields | null = null;
    isLoading = false;
    labsById = new Map<string, LabFields>();

    async loadMe(): Promise<void> {
        this.isLoading = true;
        try {
            this.profile = await this.controller.getMe();
        } finally {
            this.isLoading = false;
        }
    }

    async updateMe(payload: UpdateLabModel): Promise<void> {
        this.isLoading = true;
        try {
            this.profile = await this.controller.updateMe(payload);
        } finally {
            this.isLoading = false;
        }
    }

    async getById(id: string): Promise<LabFields> {
        const cached = this.labsById.get(id);
        if (cached) return cached;
        const lab = await this.controller.getById(id);
        this.labsById.set(id, lab);
        return lab;
    }
}
