import { Routes } from "@angular/router";
import { LoginComponent } from "./login/login.component";
import { RegisterComponent } from "./register/register.component";
import { VerifyEmailComponent } from "./verify-email/verify-email.component";
import { ForgotPasswordComponent } from "./forgot-password/forgot-password.component";
import { ResetPasswordComponent } from "./reset-password/reset-password.component";
import { HomeComponent } from "./home/home.component";
import { AccountComponent } from "./account/account.component";
import { userGuard } from "../core/auth/guard/user.guard";

export enum RoutePath {
    home = "home",
    account = "account",
    auth = "auth",
    login = "login",
    register = "register",
    verifyEmail = "verify-email",
    forgotPassword = "forgot-password",
    resetPassword = "reset-password",
}

export const routes: Routes = [
    // Public auth routes
    {
        path: `${RoutePath.auth}/${RoutePath.login}`,
        component: LoginComponent,
    },
    {
        path: `${RoutePath.auth}/${RoutePath.register}`,
        component: RegisterComponent,
    },
    {
        path: `${RoutePath.auth}/${RoutePath.verifyEmail}`,
        component: VerifyEmailComponent,
    },
    {
        path: `${RoutePath.auth}/${RoutePath.forgotPassword}`,
        component: ForgotPasswordComponent,
    },
    {
        path: `${RoutePath.auth}/${RoutePath.resetPassword}`,
        component: ResetPasswordComponent,
    },
    // Protected routes
    {
        path: RoutePath.home,
        component: HomeComponent,
        canActivate: [userGuard],
    },
    {
        path: RoutePath.account,
        component: AccountComponent,
        canActivate: [userGuard],
    },
    // Default redirect
    {
        path: "",
        redirectTo: RoutePath.home,
        pathMatch: "full",
    },
];
