import { Component, OnInit, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { OpportunityStoreService } from "../../../core/opportunity/store/opportunity-store.service";
import { OpportunityFields } from "../../../core/opportunity/entity/opportunity.entity";
import { RoutePath } from "../../app.routes";
import { SidebarLayoutComponent } from "../../common/sidebar-layout/sidebar-layout.component";

@Component({
    selector: "app-student-opportunities",
    standalone: true,
    imports: [CommonModule, SidebarLayoutComponent],
    templateUrl: "./student-opportunities.component.html",
})
export class StudentOpportunitiesComponent implements OnInit {
    opportunityStore = inject(OpportunityStoreService);
    readonly RoutePath = RoutePath;

    ngOnInit(): void {
        this.opportunityStore.get(true);
    }

    trackOpportunity(_: number, o: OpportunityFields): string {
        return o.id;
    }
}
