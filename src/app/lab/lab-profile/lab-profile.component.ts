import { Component, OnInit, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { LabStoreService } from "../../../core/lab/store/lab-store.service";
import { RoutePath } from "../../app.routes";
import { SidebarLayoutComponent } from "../../common/sidebar-layout/sidebar-layout.component";

@Component({
    selector: "app-lab-profile",
    standalone: true,
    imports: [CommonModule, FormsModule, SidebarLayoutComponent],
    templateUrl: "./lab-profile.component.html",
})
export class LabProfileComponent implements OnInit {
    labStore = inject(LabStoreService);
    readonly RoutePath = RoutePath;

    name = "";
    description = "";
    website = "";
    successMessage = "";
    errorMessage = "";

    ngOnInit(): void {
        this.load();
    }

    async load(): Promise<void> {
        await this.labStore.loadMe();
        const p = this.labStore.profile;
        if (p) {
            this.name = p.name;
            this.description = p.description ?? "";
            this.website = p.website ?? "";
        }
    }

    async save(): Promise<void> {
        this.successMessage = "";
        this.errorMessage = "";
        try {
            await this.labStore.updateMe({
                name: this.name,
                description: this.description,
                website: this.website,
            });
            this.successMessage = "Profile updated successfully.";
        } catch {
            this.errorMessage = "Failed to update profile.";
        }
    }
}
