import { Component, inject, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute, RouterModule } from "@angular/router";
import { AuthControllerService } from "../../core/auth/controller/auth-controller.service";
import { isHttpError } from "../../core/common/model/http-error-shape.model";

@Component({
    selector: "app-reset-password",
    imports: [FormsModule, RouterModule],
    templateUrl: "./reset-password.component.html",
    standalone: true,
})
export class ResetPasswordComponent implements OnInit {
    private authController = inject(AuthControllerService);
    private route = inject(ActivatedRoute);

    token = "";
    password = "";
    confirmPassword = "";
    isLoading = false;
    errorMessage = "";
    successMessage = "";

    ngOnInit(): void {
        this.token = this.route.snapshot.queryParams["token"] || "";
    }

    async submit(): Promise<void> {
        if (this.password !== this.confirmPassword) {
            this.errorMessage = "Passwords do not match.";
            return;
        }
        this.isLoading = true;
        this.errorMessage = "";
        try {
            const result = await this.authController.resetPassword(this.token, this.password);
            this.successMessage = result.message || "Password reset successfully.";
        } catch (error: unknown) {
            if (isHttpError(error)) {
                this.errorMessage = error.response?.data?.description || "Reset failed.";
            } else {
                this.errorMessage = "Reset failed.";
            }
        } finally {
            this.isLoading = false;
        }
    }
}
