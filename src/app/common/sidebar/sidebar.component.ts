import { Component, Input, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { RoutePath } from "../../app.routes";
import { UserStoreService } from "../../../core/user/store/user-store.service";
import { AuthService } from "../../../core/auth/service/auth.service";
import { AuthControllerService } from "../../../core/auth/controller/auth-controller.service";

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
    @Input() activePage!: string;

    private userStore = inject(UserStoreService);
    private authService = inject(AuthService);
    private authController = inject(AuthControllerService);

    collapsed = false;

    get role(): "student" | "lab" | null {
        return this.authController.getRole();
    }

    get navItems(): NavItem[] {
        if (this.role === "lab") {
            return [
                {
                    label: "Dashboard",
                    icon: "dashboard",
                    route: `/${RoutePath.lab}`,
                    active: this.activePage === RoutePath.lab,
                },
                {
                    label: "Profile",
                    icon: "manage_accounts",
                    route: `/${RoutePath.lab}/${RoutePath.labProfile}`,
                    active: this.activePage === RoutePath.labProfile,
                },
                {
                    label: "Opportunities",
                    icon: "work_outline",
                    route: `/${RoutePath.lab}/${RoutePath.opportunities}`,
                    active: this.activePage === RoutePath.opportunities,
                },
            ];
        }
        // default: student
        return [
            {
                label: "Chat",
                icon: "chat",
                route: `/${RoutePath.chat}`,
                active: this.activePage === RoutePath.chat,
            },
            {
                label: "Profile",
                icon: "person",
                route: `/${RoutePath.profile}`,
                active: this.activePage === RoutePath.profile,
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
