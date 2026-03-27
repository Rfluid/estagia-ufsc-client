import { Injectable, inject } from "@angular/core";
import { FavoriteControllerService } from "../controller/favorite-controller.service";
import { FavoriteLabFields, FavoriteOpportunityFields } from "../entity/favorite.entity";

@Injectable({
    providedIn: "root",
})
export class FavoriteStoreService {
    private controller = inject(FavoriteControllerService);
    private pageSize = 15;

    // Favorite IDs for quick lookup
    favoriteLabIds = new Set<string>();
    favoriteOpportunityIds = new Set<string>();

    // Favorite lists
    favoriteLabs: FavoriteLabFields[] = [];
    favoriteOpportunities: FavoriteOpportunityFields[] = [];

    isLoadingLabs = false;
    isLoadingOpportunities = false;
    hasMoreLabs = true;
    hasMoreOpportunities = true;

    async loadIds(): Promise<void> {
        const ids = await this.controller.getFavoriteIds();
        this.favoriteLabIds = new Set(ids.lab_ids);
        this.favoriteOpportunityIds = new Set(ids.opportunity_ids);
    }

    async loadFavoriteLabs(reset = false): Promise<void> {
        if (reset) {
            this.favoriteLabs = [];
            this.hasMoreLabs = true;
        }
        if (!this.hasMoreLabs) return;
        this.isLoadingLabs = true;
        try {
            const fetched = await this.controller.getFavoriteLabs({
                limit: this.pageSize,
                offset: this.favoriteLabs.length,
            });
            this.favoriteLabs = [...this.favoriteLabs, ...fetched];
            this.hasMoreLabs = fetched.length === this.pageSize;
        } finally {
            this.isLoadingLabs = false;
        }
    }

    async loadFavoriteOpportunities(reset = false): Promise<void> {
        if (reset) {
            this.favoriteOpportunities = [];
            this.hasMoreOpportunities = true;
        }
        if (!this.hasMoreOpportunities) return;
        this.isLoadingOpportunities = true;
        try {
            const fetched = await this.controller.getFavoriteOpportunities({
                limit: this.pageSize,
                offset: this.favoriteOpportunities.length,
            });
            this.favoriteOpportunities = [...this.favoriteOpportunities, ...fetched];
            this.hasMoreOpportunities = fetched.length === this.pageSize;
        } finally {
            this.isLoadingOpportunities = false;
        }
    }

    async toggleLabFavorite(labId: string): Promise<void> {
        if (this.favoriteLabIds.has(labId)) {
            await this.controller.removeFavoriteLab(labId);
            this.favoriteLabIds.delete(labId);
            this.favoriteLabs = this.favoriteLabs.filter(f => f.lab_id !== labId);
        } else {
            await this.controller.addFavoriteLab(labId);
            this.favoriteLabIds.add(labId);
        }
    }

    async toggleOpportunityFavorite(opportunityId: string): Promise<void> {
        if (this.favoriteOpportunityIds.has(opportunityId)) {
            await this.controller.removeFavoriteOpportunity(opportunityId);
            this.favoriteOpportunityIds.delete(opportunityId);
            this.favoriteOpportunities = this.favoriteOpportunities.filter(
                f => f.opportunity_id !== opportunityId,
            );
        } else {
            await this.controller.addFavoriteOpportunity(opportunityId);
            this.favoriteOpportunityIds.add(opportunityId);
        }
    }

    isLabFavorited(labId: string): boolean {
        return this.favoriteLabIds.has(labId);
    }

    isOpportunityFavorited(opportunityId: string): boolean {
        return this.favoriteOpportunityIds.has(opportunityId);
    }
}
