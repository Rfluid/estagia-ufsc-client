import { Injectable, inject } from "@angular/core";
import axios, { AxiosInstance, AxiosRequestConfig } from "axios";
import { AuthService } from "../../auth/service/auth.service";
import { environment } from "../../../environments/environment";
import { ServerEndpoints } from "../constant/server-endpoints.enum";

@Injectable({
    providedIn: "root",
})
export class MainServerControllerService {
    protected auth = inject(AuthService);

    prefix = `http${environment.mainServerSecurity ? "s" : ""}://${environment.mainServerUrl}`;
    path: ServerEndpoints[] = [];

    http: AxiosInstance = axios.create({
        baseURL: [this.prefix, ...this.path].join("/"),
        headers: {
            Authorization: `Bearer `,
        },
    });

    constructor() {
        this.watchToken();
    }

    setPath(...path: ServerEndpoints[]): void {
        this.path = path;
    }

    setHttp(token: string | null = localStorage.getItem("accessToken")): void {
        if (!token) return;
        const headers: Record<string, string> = {
            Authorization: `Bearer ${token}`,
        };
        this.http = axios.create({
            baseURL: [this.prefix, ...this.path].join("/"),
            headers,
        });
    }

    protected requestWithoutWorkspace<T>(
        method: "get" | "post" | "put" | "delete",
        url: string,
        config: AxiosRequestConfig = {},
    ) {
        const token = localStorage.getItem("accessToken");
        const baseURL = [this.prefix, ...this.path].join("/");
        return axios.request<T>({
            method,
            url: url ? `${baseURL}/${url}` : baseURL,
            ...config,
            headers: {
                Authorization: `Bearer ${token}`,
                ...config.headers,
            },
        });
    }

    watchToken(): void {
        this.auth.token.subscribe(token => {
            this.setHttp(token);
        });
    }
}
