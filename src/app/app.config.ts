import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from "@angular/core";
import { provideRouter } from "@angular/router";
import { routes } from "./app.routes";
import { provideAnimationsAsync } from "@angular/platform-browser/animations/async";
import { provideAnimations } from "@angular/platform-browser/animations";
import { NgxLoggerLevel, LoggerModule } from "ngx-logger";
import { environment } from "../environments/environment";
import { provideHttpClient } from "@angular/common/http";

export const appConfig: ApplicationConfig = {
    providers: [
        provideZoneChangeDetection({ eventCoalescing: true }),
        provideRouter(routes),
        provideAnimationsAsync(),
        provideAnimations(),
        provideHttpClient(),
        importProvidersFrom(
            LoggerModule.forRoot({
                level:
                    environment.env === "production" ? NgxLoggerLevel.INFO : NgxLoggerLevel.DEBUG,
                disableConsoleLogging: false,
            }),
        ),
    ],
};
