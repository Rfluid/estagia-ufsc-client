import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthService } from "../service/auth.service";
import { AuthControllerService } from "../controller/auth-controller.service";
import { RoutePath } from "../../../app/app.routes";

export const studentGuard: CanActivateFn = async (route, state) => {
    const authService = inject(AuthService);
    const authController = inject(AuthControllerService);
    const router = inject(Router);

    const queryParams = new URLSearchParams(state.url.split("?")[1]);
    const token = queryParams.get("access_token");
    if (token) {
        authService.setToken(token);
        authService.loginTime = new Date();
    }

    try {
        await authService.checkAndRefreshToken();
        if (!authService.getToken()) {
            return router.createUrlTree([`/${RoutePath.auth}/${RoutePath.login}`]);
        }
        const role = authController.getRole();
        if (role !== "student") {
            return router.createUrlTree([`/${RoutePath.home}`]);
        }
        return true;
    } catch {
        return router.createUrlTree([`/${RoutePath.auth}/${RoutePath.login}`]);
    }
};
