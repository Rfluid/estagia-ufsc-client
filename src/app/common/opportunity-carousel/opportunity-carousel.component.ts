import { Component, ElementRef, OnInit, ViewChild, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { OpportunityStoreService } from "../../../core/opportunity/store/opportunity-store.service";
import { FavoriteStoreService } from "../../../core/favorite/store/favorite-store.service";
import { OpportunityFields } from "../../../core/opportunity/entity/opportunity.entity";

@Component({
    selector: "app-opportunity-carousel",
    standalone: true,
    imports: [CommonModule],
    templateUrl: "./opportunity-carousel.component.html",
})
export class OpportunityCarouselComponent implements OnInit {
    opportunityStore = inject(OpportunityStoreService);
    favoriteStore = inject(FavoriteStoreService);

    @ViewChild("scrollContainer") scrollContainer!: ElementRef<HTMLDivElement>;

    ngOnInit(): void {
        this.opportunityStore.get(true);
    }

    onScroll(): void {
        const el = this.scrollContainer.nativeElement;
        const nearEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 200;
        if (nearEnd && !this.opportunityStore.isLoading && this.opportunityStore.hasMore) {
            this.opportunityStore.get();
        }
    }

    async toggleFavorite(opp: OpportunityFields): Promise<void> {
        await this.favoriteStore.toggleOpportunityFavorite(opp.id);
    }

    trackOpportunity(_: number, o: OpportunityFields): string {
        return o.id;
    }
}
