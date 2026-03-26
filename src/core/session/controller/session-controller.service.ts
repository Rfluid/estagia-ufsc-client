import { Injectable } from "@angular/core";
import { MainServerControllerService } from "../../common/controller/main-server-controller.service";
import { ServerEndpoints } from "../../common/constant/server-endpoints.enum";
import { SessionFields } from "../entity/session.entity";

@Injectable({
    providedIn: "root",
})
export class SessionControllerService extends MainServerControllerService {
    constructor() {
        super();
        this.setPath(ServerEndpoints.sessions);
        this.setHttp();
    }

    async getAll(params?: { limit?: number; offset?: number }): Promise<SessionFields[]> {
        return (
            await this.requestWithoutWorkspace<SessionFields[]>("get", "", { params })
        ).data;
    }

    async create(): Promise<SessionFields> {
        return (await this.requestWithoutWorkspace<SessionFields>("post", "", { data: {} })).data;
    }

    async getById(id: string): Promise<SessionFields> {
        return (await this.requestWithoutWorkspace<SessionFields>("get", id)).data;
    }
}
