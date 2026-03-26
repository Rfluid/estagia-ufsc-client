import { Routes } from "@angular/router";
import { LoginComponent } from "./login/login.component";
import { RegisterComponent } from "./register/register.component";
import { VerifyEmailComponent } from "./verify-email/verify-email.component";
import { ForgotPasswordComponent } from "./forgot-password/forgot-password.component";
import { ResetPasswordComponent } from "./reset-password/reset-password.component";
import { HomeComponent } from "./home/home.component";
import { userGuard } from "../core/auth/guard/user.guard";
import { studentGuard } from "../core/auth/guard/student.guard";
import { labGuard } from "../core/auth/guard/lab.guard";

export enum RoutePath {
    home = "home",
    auth = "auth",
    login = "login",
    register = "register",
    verifyEmail = "verify-email",
    forgotPassword = "forgot-password",
    resetPassword = "reset-password",

    // Student routes
    chat = "chat",
    profile = "profile",

    // Lab routes
    lab = "lab",
    labProfile = "lab-profile",
    opportunities = "opportunities",

    // Student interest routes
    labs = "labs",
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
    // Protected home (role-redirects internally)
    {
        path: RoutePath.home,
        component: HomeComponent,
        canActivate: [userGuard],
    },
    // Student routes
    {
        path: RoutePath.chat,
        loadComponent: () =>
            import("./chat/chat-list/chat-list.component").then(m => m.ChatListComponent),
        canActivate: [studentGuard],
    },
    {
        path: `${RoutePath.chat}/:id`,
        loadComponent: () => import("./chat/chat/chat.component").then(m => m.ChatComponent),
        canActivate: [studentGuard],
    },
    {
        path: RoutePath.profile,
        loadComponent: () =>
            import("./profile/student-profile.component").then(m => m.StudentProfileComponent),
        canActivate: [studentGuard],
    },
    // Lab routes
    {
        path: RoutePath.lab,
        loadComponent: () =>
            import("./lab/lab-dashboard/lab-dashboard.component").then(
                m => m.LabDashboardComponent,
            ),
        canActivate: [labGuard],
    },
    {
        path: `${RoutePath.lab}/${RoutePath.labProfile}`,
        loadComponent: () =>
            import("./lab/lab-profile/lab-profile.component").then(m => m.LabProfileComponent),
        canActivate: [labGuard],
    },
    {
        path: `${RoutePath.lab}/${RoutePath.opportunities}`,
        loadComponent: () =>
            import("./lab/opportunity-list/opportunity-list.component").then(
                m => m.OpportunityListComponent,
            ),
        canActivate: [labGuard],
    },
    {
        path: `${RoutePath.lab}/${RoutePath.opportunities}/new`,
        loadComponent: () =>
            import("./lab/opportunity-form/opportunity-form.component").then(
                m => m.OpportunityFormComponent,
            ),
        canActivate: [labGuard],
    },
    {
        path: `${RoutePath.lab}/${RoutePath.opportunities}/:id`,
        loadComponent: () =>
            import("./lab/opportunity-form/opportunity-form.component").then(
                m => m.OpportunityFormComponent,
            ),
        canActivate: [labGuard],
    },
    // Student interest routes
    {
        path: RoutePath.opportunities,
        loadComponent: () =>
            import("./student/student-opportunities/student-opportunities.component").then(
                m => m.StudentOpportunitiesComponent,
            ),
        canActivate: [studentGuard],
    },
    {
        path: RoutePath.labs,
        loadComponent: () =>
            import("./student/student-labs/student-labs.component").then(
                m => m.StudentLabsComponent,
            ),
        canActivate: [studentGuard],
    },
    // Default redirect
    {
        path: "",
        redirectTo: RoutePath.home,
        pathMatch: "full",
    },
];
