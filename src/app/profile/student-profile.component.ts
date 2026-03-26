import { Component, OnInit, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { StudentStoreService } from "../../core/student/store/student-store.service";
import { PreferenceStoreService } from "../../core/preference/store/preference-store.service";
import { RoutePath } from "../app.routes";
import { SidebarLayoutComponent } from "../common/sidebar-layout/sidebar-layout.component";

@Component({
    selector: "app-student-profile",
    standalone: true,
    imports: [CommonModule, FormsModule, SidebarLayoutComponent],
    templateUrl: "./student-profile.component.html",
})
export class StudentProfileComponent implements OnInit {
    studentStore = inject(StudentStoreService);
    preferenceStore = inject(PreferenceStoreService);
    readonly RoutePath = RoutePath;

    name = "";
    course = "";
    bio = "";
    successMessage = "";
    errorMessage = "";

    ngOnInit(): void {
        this.load();
    }

    async load(): Promise<void> {
        await Promise.all([this.studentStore.loadMe(), this.preferenceStore.load()]);
        const p = this.studentStore.profile;
        if (p) {
            this.name = p.name;
            this.course = p.course ?? "";
            this.bio = p.bio ?? "";
        }
    }

    async save(): Promise<void> {
        this.successMessage = "";
        this.errorMessage = "";
        try {
            await this.studentStore.updateMe({
                name: this.name,
                course: this.course,
                bio: this.bio,
            });
            this.successMessage = "Profile updated successfully.";
        } catch {
            this.errorMessage = "Failed to update profile.";
        }
    }

    async removePreference(id: string): Promise<void> {
        await this.preferenceStore.remove(id);
    }
}
