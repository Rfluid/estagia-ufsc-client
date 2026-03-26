import { Component, OnInit, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { LabStoreService } from "../../../core/lab/store/lab-store.service";
import { OpportunityStoreService } from "../../../core/opportunity/store/opportunity-store.service";
import { RoutePath } from "../../app.routes";
import { SidebarLayoutComponent } from "../../common/sidebar-layout/sidebar-layout.component";

@Component({
    selector: "app-lab-dashboard",
    standalone: true,
    imports: [CommonModule, RouterModule, SidebarLayoutComponent],
    templateUrl: "./lab-dashboard.component.html",
})
export class LabDashboardComponent implements OnInit {
    labStore = inject(LabStoreService);
    opportunityStore = inject(OpportunityStoreService);
    readonly RoutePath = RoutePath;

    openCount = 0;

    ngOnInit(): void {
        this.labStore.loadMe();
        this.opportunityStore.get(true).then(() => {
            this.openCount = this.opportunityStore.items.filter(o => o.is_open).length;
        });
    }
}
