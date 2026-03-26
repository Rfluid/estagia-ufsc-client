import { Injectable } from "@angular/core";
import { MainServerControllerService } from "../../common/controller/main-server-controller.service";
import { ServerEndpoints } from "../../common/constant/server-endpoints.enum";
import { LabFields } from "../entity/lab.entity";
import { UpdateLabModel } from "../model/update-lab.model";

@Injectable({
    providedIn: "root",
})
export class LabControllerService extends MainServerControllerService {
    constructor() {
        super();
        this.setPath(ServerEndpoints.labs);
        this.setHttp();
    }

    async getMe(): Promise<LabFields> {
        return (await this.requestWithoutWorkspace<LabFields>("get", ServerEndpoints.me)).data;
    }

    async updateMe(payload: UpdateLabModel): Promise<LabFields> {
        return (
            await this.requestWithoutWorkspace<LabFields>("put", ServerEndpoints.me, {
                data: payload,
            })
        ).data;
    }

    async getAll(params?: { limit?: number; offset?: number }): Promise<LabFields[]> {
        return (await this.requestWithoutWorkspace<LabFields[]>("get", "", { params })).data;
    }

    async getById(id: string): Promise<LabFields> {
        return (await this.requestWithoutWorkspace<LabFields>("get", id)).data;
    }
}
