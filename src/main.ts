import "@angular/localize/init";
import { bootstrapApplication } from "@angular/platform-browser";
import { appConfig } from "./app/app.config";
import { AppComponent } from "./app/app.component";

// Dark mode detection
const savedTheme = localStorage.getItem("theme");
if (
    savedTheme === "dark" ||
    (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
    document.documentElement.classList.add("dark");
}

bootstrapApplication(AppComponent, appConfig).catch(err => console.error(err));
