import { Injectable } from "@angular/core";
import { MainServerControllerService } from "../../common/controller/main-server-controller.service";
import { ServerEndpoints } from "../../common/constant/server-endpoints.enum";
import { StudentFields } from "../entity/student.entity";
import { UpdateStudentModel } from "../model/update-student.model";

@Injectable({
    providedIn: "root",
})
export class StudentControllerService extends MainServerControllerService {
    constructor() {
        super();
        this.setPath(ServerEndpoints.students, ServerEndpoints.me);
        this.setHttp();
    }

    async getMe(): Promise<StudentFields> {
        return (await this.requestWithoutWorkspace<StudentFields>("get", "")).data;
    }

    async updateMe(payload: UpdateStudentModel): Promise<StudentFields> {
        return (await this.requestWithoutWorkspace<StudentFields>("put", "", { data: payload }))
            .data;
    }
}
