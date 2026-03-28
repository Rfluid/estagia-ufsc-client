import { Injectable } from "@angular/core";
import { MainServerControllerService } from "../../common/controller/main-server-controller.service";
import { ServerEndpoints } from "../../common/constant/server-endpoints.enum";
import {
    FavoriteIdsResponse,
    FavoriteLabFields,
    FavoriteOpportunityFields,
} from "../entity/favorite.entity";

@Injectable({
    providedIn: "root",
})
export class FavoriteControllerService extends MainServerControllerService {
    constructor() {
        super();
        this.setPath(ServerEndpoints.favorites);
        this.setHttp();
    }

    async getFavoriteLabs(params?: {
        limit?: number;
        offset?: number;
    }): Promise<FavoriteLabFields[]> {
        return (await this.requestWithoutWorkspace<FavoriteLabFields[]>("get", "labs", { params }))
            .data;
    }

    async addFavoriteLab(labId: string): Promise<void> {
        await this.requestWithoutWorkspace("post", `labs/${labId}`);
    }

    async removeFavoriteLab(labId: string): Promise<void> {
        await this.requestWithoutWorkspace("delete", `labs/${labId}`);
    }

    async getFavoriteOpportunities(params?: {
        limit?: number;
        offset?: number;
    }): Promise<FavoriteOpportunityFields[]> {
        return (
            await this.requestWithoutWorkspace<FavoriteOpportunityFields[]>(
                "get",
                "opportunities",
                {
                    params,
                },
            )
        ).data;
    }

    async addFavoriteOpportunity(opportunityId: string): Promise<void> {
        await this.requestWithoutWorkspace("post", `opportunities/${opportunityId}`);
    }

    async removeFavoriteOpportunity(opportunityId: string): Promise<void> {
        await this.requestWithoutWorkspace("delete", `opportunities/${opportunityId}`);
    }

    async getFavoriteIds(): Promise<FavoriteIdsResponse> {
        return (await this.requestWithoutWorkspace<FavoriteIdsResponse>("get", "ids")).data;
    }
}
