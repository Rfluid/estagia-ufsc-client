import { Injectable } from "@angular/core";
import { MainServerControllerService } from "../../common/controller/main-server-controller.service";
import { ServerEndpoints } from "../../common/constant/server-endpoints.enum";
import { Example } from "../entity/example.entity";
import { Paginate } from "../../common/model/paginate.model";
import { DateOrder } from "../../common/model/date-order.model";

@Injectable({ providedIn: "root" })
export class ExampleControllerService extends MainServerControllerService {
    constructor() {
        super();
        this.setPath(ServerEndpoints.example);
        this.setHttp();
    }

    async get(paginate: Paginate, order: DateOrder): Promise<Example[]> {
        return (
            await this.http.get<Example[]>("", {
                params: { ...paginate, ...order },
            })
        ).data;
    }

    async getById(id: string): Promise<Example> {
        return (await this.http.get<Example>(id)).data;
    }

    async create(payload: Partial<Example>): Promise<Example> {
        return (await this.http.post<Example>("", payload)).data;
    }

    async update(id: string, payload: Partial<Example>): Promise<Example> {
        return (await this.http.put<Example>(id, payload)).data;
    }

    async delete(id: string): Promise<void> {
        await this.http.delete(id);
    }
}
