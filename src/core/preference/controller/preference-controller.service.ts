import { Injectable } from "@angular/core";
import { MainServerControllerService } from "../../common/controller/main-server-controller.service";
import { ServerEndpoints } from "../../common/constant/server-endpoints.enum";
import { PreferenceFields } from "../entity/preference.entity";
import { CreatePreferenceModel } from "../model/preference.model";

@Injectable({
    providedIn: "root",
})
export class PreferenceControllerService extends MainServerControllerService {
    constructor() {
        super();
        this.setPath(ServerEndpoints.preferences);
        this.setHttp();
    }

    async getAll(): Promise<PreferenceFields[]> {
        return (await this.requestWithoutWorkspace<PreferenceFields[]>("get", "")).data;
    }

    async create(payload: CreatePreferenceModel): Promise<PreferenceFields> {
        return (
            await this.requestWithoutWorkspace<PreferenceFields>("post", "", { data: payload })
        ).data;
    }

    async delete(id: string): Promise<void> {
        await this.requestWithoutWorkspace("delete", id);
    }
}
