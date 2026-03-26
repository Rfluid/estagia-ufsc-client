import { Injectable } from "@angular/core";
import { MainServerControllerService } from "../../common/controller/main-server-controller.service";
import { ServerEndpoints } from "../../common/constant/server-endpoints.enum";
import { MessageFields } from "../entity/message.entity";

@Injectable({
    providedIn: "root",
})
export class MessageControllerService extends MainServerControllerService {
    constructor() {
        super();
        this.setPath(ServerEndpoints.sessions);
        this.setHttp();
    }

    async getBySession(
        sessionId: string,
        params?: { limit?: number; offset?: number },
    ): Promise<MessageFields[]> {
        return (
            await this.requestWithoutWorkspace<MessageFields[]>(
                "get",
                `${sessionId}/${ServerEndpoints.messages}`,
                { params },
            )
        ).data;
    }
}
