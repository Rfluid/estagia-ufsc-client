import { Component, inject, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { SidebarLayoutComponent } from "../common/sidebar-layout/sidebar-layout.component";
import { RoutePath } from "../app.routes";
import { ExampleStoreService } from "../../core/example/store/example-store.service";

@Component({
    selector: "app-home",
    imports: [CommonModule, SidebarLayoutComponent],
    templateUrl: "./home.component.html",
    standalone: true,
})
export class HomeComponent implements OnInit {
    readonly RoutePath = RoutePath;
    exampleStore = inject(ExampleStoreService);

    ngOnInit(): void {
        this.exampleStore.get(true);
    }
}
