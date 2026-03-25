import { Injectable, inject } from "@angular/core";
import { MainServerControllerService } from "../../common/controller/main-server-controller.service";
import { AuthService } from "../../auth/service/auth.service";
import { ServerEndpoints } from "../../common/constant/server-endpoints.enum";
import { User } from "../entity/user.entity";
import { Paginate } from "../../common/model/paginate.model";
import { DateOrder } from "../../common/model/date-order.model";

@Injectable({
    providedIn: "root",
})
export class UserControllerService extends MainServerControllerService {
    override auth: AuthService;

    constructor() {
        const auth = inject(AuthService);

        super();
        this.auth = auth;

        this.setPath(ServerEndpoints.user);
        this.setHttp();
    }

    async get(
        query: Record<string, string> = {},
        pagination: Paginate = { limit: 10, offset: 0 },
        order: DateOrder = {},
    ): Promise<User[]> {
        return (
            await this.http.get(``, {
                params: {
                    ...query,
                    ...pagination,
                    ...order,
                },
            })
        ).data;
    }

    async getCurrentUser(): Promise<User> {
        return (await this.http.get<User>(`${ServerEndpoints.me}`)).data;
    }

    async create(data: Partial<User>): Promise<User> {
        return (await this.http.post(``, data)).data;
    }

    async updateCurrentUser(data: Partial<User>): Promise<User> {
        return (await this.http.put(`${ServerEndpoints.me}`, data)).data;
    }

    async delete(id: string): Promise<void> {
        return (await this.http.delete<void>("", { data: { id } })).data;
    }
}
