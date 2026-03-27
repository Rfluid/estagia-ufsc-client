import { Component, OnInit, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FavoriteStoreService } from "../../../core/favorite/store/favorite-store.service";
import { FavoriteLabFields } from "../../../core/favorite/entity/favorite.entity";
import { RoutePath } from "../../app.routes";
import { SidebarLayoutComponent } from "../../common/sidebar-layout/sidebar-layout.component";
import { OpportunityCarouselComponent } from "../../common/opportunity-carousel/opportunity-carousel.component";

@Component({
    selector: "app-student-labs",
    standalone: true,
    imports: [CommonModule, SidebarLayoutComponent, OpportunityCarouselComponent],
    templateUrl: "./student-labs.component.html",
})
export class StudentLabsComponent implements OnInit {
    favoriteStore = inject(FavoriteStoreService);
    readonly RoutePath = RoutePath;

    ngOnInit(): void {
        this.favoriteStore.loadIds();
        this.favoriteStore.loadFavoriteLabs(true);
    }

    async removeFavorite(lab: FavoriteLabFields): Promise<void> {
        await this.favoriteStore.toggleLabFavorite(lab.lab_id);
    }

    trackFavorite(_: number, f: FavoriteLabFields): string {
        return f.id;
    }
}
