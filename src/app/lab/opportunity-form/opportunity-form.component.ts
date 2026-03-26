import { Component, OnInit, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { OpportunityStoreService } from "../../../core/opportunity/store/opportunity-store.service";
import { RoutePath } from "../../app.routes";
import { SidebarLayoutComponent } from "../../common/sidebar-layout/sidebar-layout.component";

@Component({
    selector: "app-opportunity-form",
    standalone: true,
    imports: [CommonModule, FormsModule, SidebarLayoutComponent],
    templateUrl: "./opportunity-form.component.html",
})
export class OpportunityFormComponent implements OnInit {
    opportunityStore = inject(OpportunityStoreService);
    private route = inject(ActivatedRoute);
    private router = inject(Router);
    readonly RoutePath = RoutePath;

    id: string | null = null;
    title = "";
    description = "";
    isOpen = true;
    isLoading = false;
    errorMessage = "";

    get isEdit(): boolean {
        return !!this.id;
    }

    ngOnInit(): void {
        this.id = this.route.snapshot.paramMap.get("id");
        if (this.id) {
            const existing = this.opportunityStore.itemsById.get(this.id);
            if (existing) {
                this.title = existing.title;
                this.description = existing.description;
                this.isOpen = existing.is_open;
            }
        }
    }

    async save(): Promise<void> {
        if (!this.title || !this.description) return;
        this.isLoading = true;
        this.errorMessage = "";
        try {
            if (this.id) {
                await this.opportunityStore.update(this.id, {
                    title: this.title,
                    description: this.description,
                    is_open: this.isOpen,
                });
            } else {
                await this.opportunityStore.create({
                    title: this.title,
                    description: this.description,
                    is_open: this.isOpen,
                });
            }
            this.router.navigate([`/${RoutePath.lab}/${RoutePath.opportunities}`]);
        } catch {
            this.errorMessage = "Failed to save opportunity.";
        } finally {
            this.isLoading = false;
        }
    }

    cancel(): void {
        this.router.navigate([`/${RoutePath.lab}/${RoutePath.opportunities}`]);
    }
}
