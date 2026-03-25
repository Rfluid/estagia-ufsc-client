import { Component, Input, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { RoutePath } from "../../app.routes";
import { UserStoreService } from "../../../core/user/store/user-store.service";
import { AuthService } from "../../../core/auth/service/auth.service";

interface NavItem {
    label: string;
    icon: string;
    route: string;
    active: boolean;
}

@Component({
    selector: "app-sidebar",
    imports: [CommonModule, RouterModule],
    templateUrl: "./sidebar.component.html",
    styleUrl: "./sidebar.component.scss",
    standalone: true,
})
export class SidebarComponent {
    @Input() activePage!: RoutePath;

    private userStore = inject(UserStoreService);
    private authService = inject(AuthService);

    collapsed = false;

    get navItems(): NavItem[] {
        return [
            {
                label: "Home",
                icon: "home",
                route: `/${RoutePath.home}`,
                active: this.activePage === RoutePath.home,
            },
            {
                label: "Account",
                icon: "person",
                route: `/${RoutePath.account}`,
                active: this.activePage === RoutePath.account,
            },
        ];
    }

    get currentUser() {
        return this.userStore.currentUser;
    }

    toggleSidebar(): void {
        this.collapsed = !this.collapsed;
    }

    logout(): void {
        this.authService.logout();
    }
}
