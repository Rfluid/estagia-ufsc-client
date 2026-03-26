import {
    Component,
    OnInit,
    OnDestroy,
    AfterViewInit,
    inject,
    ElementRef,
    ViewChild,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { OpportunityStoreService } from "../../../core/opportunity/store/opportunity-store.service";
import { OpportunityFields } from "../../../core/opportunity/entity/opportunity.entity";
import { RoutePath } from "../../app.routes";
import { SidebarLayoutComponent } from "../../common/sidebar-layout/sidebar-layout.component";

@Component({
    selector: "app-opportunity-list",
    standalone: true,
    imports: [CommonModule, RouterModule, SidebarLayoutComponent],
    templateUrl: "./opportunity-list.component.html",
})
export class OpportunityListComponent implements OnInit, AfterViewInit, OnDestroy {
    @ViewChild("scrollSentinel") private scrollSentinel!: ElementRef;

    opportunityStore = inject(OpportunityStoreService);
    readonly RoutePath = RoutePath;

    confirmDeleteId: string | null = null;
    private observer!: IntersectionObserver;

    ngOnInit(): void {
        this.opportunityStore.get(true);
    }

    ngAfterViewInit(): void {
        this.observer = new IntersectionObserver(
            entries => {
                const entry = entries[0];
                if (
                    entry.isIntersecting &&
                    this.opportunityStore.hasMore &&
                    !this.opportunityStore.isLoading
                ) {
                    this.opportunityStore.get();
                }
            },
            { threshold: 0.1 },
        );
        this.observer.observe(this.scrollSentinel.nativeElement);
    }

    ngOnDestroy(): void {
        this.observer?.disconnect();
    }

    confirmDelete(id: string): void {
        this.confirmDeleteId = id;
    }

    cancelDelete(): void {
        this.confirmDeleteId = null;
    }

    async deleteOpportunity(id: string): Promise<void> {
        await this.opportunityStore.delete(id);
        this.confirmDeleteId = null;
    }

    trackOpportunity(_: number, o: OpportunityFields): string {
        return o.id;
    }
}
