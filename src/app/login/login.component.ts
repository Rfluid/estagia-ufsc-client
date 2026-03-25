import { Component, ElementRef, ViewChild, inject } from "@angular/core";
import { Router, RouterModule } from "@angular/router";
import { AuthService } from "../../core/auth/service/auth.service";
import { UserStoreService } from "../../core/user/store/user-store.service";
import { isHttpError } from "../../core/common/model/http-error-shape.model";

@Component({
    selector: "app-login",
    imports: [RouterModule],
    templateUrl: "./login.component.html",
    standalone: true,
})
export class LoginComponent {
    private authService = inject(AuthService);
    private userStore = inject(UserStoreService);
    private router = inject(Router);

    isLoading = false;

    @ViewChild("username") username!: ElementRef;
    @ViewChild("password") password!: ElementRef;

    errorMessage?: string;

    async login(): Promise<void> {
        this.isLoading = true;
        this.errorMessage = undefined;

        const email = this.username.nativeElement.value;
        const password = this.password.nativeElement.value;
        try {
            await this.authService.login(email, password);
            await this.userStore.getCurrent();
            this.router.navigate([""]);
        } catch (error: unknown) {
            if (isHttpError(error)) {
                this.errorMessage =
                    error.response?.data?.description || "Some error occurred logging in";
            } else if (error instanceof Error) {
                this.errorMessage = error.message;
            } else {
                this.errorMessage = "Some error occurred logging in";
            }
        } finally {
            this.isLoading = false;
        }
    }

    showPassword = false;
    togglePasswordVisibility(): void {
        this.showPassword = !this.showPassword;
    }
}
