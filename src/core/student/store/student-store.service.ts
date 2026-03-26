import { Injectable, inject } from "@angular/core";
import { StudentControllerService } from "../controller/student-controller.service";
import { StudentFields } from "../entity/student.entity";
import { UpdateStudentModel } from "../model/update-student.model";

@Injectable({
    providedIn: "root",
})
export class StudentStoreService {
    private controller = inject(StudentControllerService);

    profile: StudentFields | null = null;
    isLoading = false;

    async loadMe(): Promise<void> {
        this.isLoading = true;
        try {
            this.profile = await this.controller.getMe();
        } finally {
            this.isLoading = false;
        }
    }

    async updateMe(payload: UpdateStudentModel): Promise<void> {
        this.isLoading = true;
        try {
            this.profile = await this.controller.updateMe(payload);
        } finally {
            this.isLoading = false;
        }
    }
}
