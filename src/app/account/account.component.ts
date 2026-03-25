import { Component, inject } from "@angular/core";
import { SidebarLayoutComponent } from "../common/sidebar-layout/sidebar-layout.component";
import { RoutePath } from "../app.routes";
import { UserStoreService } from "../../core/user/store/user-store.service";

@Component({
    selector: "app-account",
    imports: [SidebarLayoutComponent],
    templateUrl: "./account.component.html",
    standalone: true,
})
export class AccountComponent {
    readonly RoutePath = RoutePath;
    userStore = inject(UserStoreService);
}
