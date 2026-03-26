import { Component, Input, OnInit, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, RouterModule } from "@angular/router";
import { RoutePath } from "../../app.routes";
import { UserStoreService } from "../../../core/user/store/user-store.service";
import { AuthService } from "../../../core/auth/service/auth.service";
import { AuthControllerService } from "../../../core/auth/controller/auth-controller.service";
import { SessionStoreService } from "../../../core/session/store/session-store.service";

@Component({
    selector: "app-sidebar",
    imports: [CommonModule, RouterModule],
    templateUrl: "./sidebar.component.html",
    styleUrl: "./sidebar.component.scss",
    standalone: true,
})
export class SidebarComponent implements OnInit {
    @Input() activePage!: string;

    private userStore = inject(UserStoreService);
    private authService = inject(AuthService);
    private authController = inject(AuthControllerService);
    private router = inject(Router);
    sessionStore = inject(SessionStoreService);

    collapsed = false;
    sessionsExpanded = true;

    readonly RoutePath = RoutePath;

    get role(): "student" | "lab" | null {
        return this.authController.getRole();
    }

    get currentUser() {
        return this.userStore.currentUser;
    }

    ngOnInit(): void {
        if (this.role === "student") {
            this.sessionStore.get(true);
        }
    }

    toggleSidebar(): void {
        this.collapsed = !this.collapsed;
    }

    toggleSessions(): void {
        this.sessionsExpanded = !this.sessionsExpanded;
    }

    async newSession(): Promise<void> {
        const session = await this.sessionStore.create();
        this.router.navigate([`/${RoutePath.chat}/${session.id}`]);
    }

    logout(): void {
        this.authService.logout();
    }
}
