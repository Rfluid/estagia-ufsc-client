import { Component, OnInit, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FavoriteStoreService } from "../../../core/favorite/store/favorite-store.service";
import { FavoriteOpportunityFields } from "../../../core/favorite/entity/favorite.entity";
import { RoutePath } from "../../app.routes";
import { SidebarLayoutComponent } from "../../common/sidebar-layout/sidebar-layout.component";
import { OpportunityCarouselComponent } from "../../common/opportunity-carousel/opportunity-carousel.component";

@Component({
    selector: "app-student-opportunities",
    standalone: true,
    imports: [CommonModule, SidebarLayoutComponent, OpportunityCarouselComponent],
    templateUrl: "./student-opportunities.component.html",
})
export class StudentOpportunitiesComponent implements OnInit {
    favoriteStore = inject(FavoriteStoreService);
    readonly RoutePath = RoutePath;

    ngOnInit(): void {
        this.favoriteStore.loadIds();
        this.favoriteStore.loadFavoriteOpportunities(true);
    }

    async removeFavorite(opp: FavoriteOpportunityFields): Promise<void> {
        await this.favoriteStore.toggleOpportunityFavorite(opp.opportunity_id);
    }

    trackFavorite(_: number, f: FavoriteOpportunityFields): string {
        return f.id;
    }
}
