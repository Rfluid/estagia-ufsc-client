import { Component, inject } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { AuthControllerService } from "../../core/auth/controller/auth-controller.service";
import { isHttpError } from "../../core/common/model/http-error-shape.model";

@Component({
    selector: "app-forgot-password",
    imports: [FormsModule, RouterModule],
    templateUrl: "./forgot-password.component.html",
    standalone: true,
})
export class ForgotPasswordComponent {
    private authController = inject(AuthControllerService);

    email = "";
    isLoading = false;
    errorMessage = "";
    successMessage = "";

    async submit(): Promise<void> {
        this.isLoading = true;
        this.errorMessage = "";
        try {
            const result = await this.authController.forgotPassword(this.email);
            this.successMessage = result.message || "Password reset email sent.";
        } catch (error: unknown) {
            if (isHttpError(error)) {
                this.errorMessage = error.response?.data?.description || "Request failed.";
            } else {
                this.errorMessage = "Request failed.";
            }
        } finally {
            this.isLoading = false;
        }
    }
}
