import { Injectable } from "@angular/core";
import { MainServerControllerService } from "../../common/controller/main-server-controller.service";
import { ServerEndpoints } from "../../common/constant/server-endpoints.enum";
import { OpportunityFields } from "../entity/opportunity.entity";
import { CreateOpportunityModel, UpdateOpportunityModel } from "../model/opportunity.model";

@Injectable({
    providedIn: "root",
})
export class OpportunityControllerService extends MainServerControllerService {
    constructor() {
        super();
        this.setPath(ServerEndpoints.opportunities);
        this.setHttp();
    }

    async getAll(params?: { limit?: number; offset?: number }): Promise<OpportunityFields[]> {
        return (
            await this.requestWithoutWorkspace<OpportunityFields[]>("get", "", { params })
        ).data;
    }

    async getById(id: string): Promise<OpportunityFields> {
        return (await this.requestWithoutWorkspace<OpportunityFields>("get", id)).data;
    }

    async create(payload: CreateOpportunityModel): Promise<OpportunityFields> {
        return (
            await this.requestWithoutWorkspace<OpportunityFields>("post", "", { data: payload })
        ).data;
    }

    async update(id: string, payload: UpdateOpportunityModel): Promise<OpportunityFields> {
        return (
            await this.requestWithoutWorkspace<OpportunityFields>("put", id, { data: payload })
        ).data;
    }

    async delete(id: string): Promise<void> {
        await this.requestWithoutWorkspace("delete", id);
    }
}
