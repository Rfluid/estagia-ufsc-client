import { Component, OnInit, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { LabControllerService } from "../../../core/lab/controller/lab-controller.service";
import { LabFields } from "../../../core/lab/entity/lab.entity";
import { RoutePath } from "../../app.routes";
import { SidebarLayoutComponent } from "../../common/sidebar-layout/sidebar-layout.component";

@Component({
    selector: "app-student-labs",
    standalone: true,
    imports: [CommonModule, SidebarLayoutComponent],
    templateUrl: "./student-labs.component.html",
})
export class StudentLabsComponent implements OnInit {
    private labController = inject(LabControllerService);
    readonly RoutePath = RoutePath;

    labs: LabFields[] = [];
    isLoading = false;
    hasMore = true;
    private pageSize = 15;

    ngOnInit(): void {
        this.load(true);
    }

    async load(reset = false): Promise<void> {
        if (reset) {
            this.labs = [];
            this.hasMore = true;
        }
        if (!this.hasMore) return;
        this.isLoading = true;
        try {
            const fetched = await this.labController.getAll({
                limit: this.pageSize,
                offset: this.labs.length,
            });
            this.labs = [...this.labs, ...fetched];
            this.hasMore = fetched.length === this.pageSize;
        } finally {
            this.isLoading = false;
        }
    }

    trackLab(_: number, lab: LabFields): string {
        return lab.id;
    }
}
