import { Component, inject, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { AuthControllerService } from "../../core/auth/controller/auth-controller.service";
import { RoutePath } from "../app.routes";

@Component({
    selector: "app-home",
    imports: [],
    template: ``,
    standalone: true,
})
export class HomeComponent implements OnInit {
    private router = inject(Router);
    private authController = inject(AuthControllerService);

    ngOnInit(): void {
        const role = this.authController.getRole();
        if (role === "lab") {
            this.router.navigate([`/${RoutePath.lab}`]);
        } else {
            // Default to chat (student) for all non-lab authenticated users
            this.router.navigate([`/${RoutePath.chat}`]);
        }
    }
}

