import { Component, Input } from "@angular/core";
import { SidebarComponent } from "../sidebar/sidebar.component";

@Component({
    selector: "app-sidebar-layout",
    imports: [SidebarComponent],
    templateUrl: "./sidebar-layout.component.html",
    standalone: true,
})
export class SidebarLayoutComponent {
    @Input() activePage!: string;
}
