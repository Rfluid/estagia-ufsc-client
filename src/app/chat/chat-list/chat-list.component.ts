import {
    Component,
    OnInit,
    OnDestroy,
    AfterViewInit,
    inject,
    ElementRef,
    ViewChild,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, RouterModule } from "@angular/router";
import { SessionStoreService } from "../../../core/session/store/session-store.service";
import { SessionFields } from "../../../core/session/entity/session.entity";
import { RoutePath } from "../../app.routes";
import { SidebarLayoutComponent } from "../../common/sidebar-layout/sidebar-layout.component";

@Component({
    selector: "app-chat-list",
    standalone: true,
    imports: [CommonModule, RouterModule, SidebarLayoutComponent],
    templateUrl: "./chat-list.component.html",
})
export class ChatListComponent implements OnInit, AfterViewInit, OnDestroy {
    @ViewChild("scrollSentinel") private scrollSentinel!: ElementRef;

    sessionStore = inject(SessionStoreService);
    private router = inject(Router);
    readonly RoutePath = RoutePath;

    private observer!: IntersectionObserver;

    ngOnInit(): void {
        this.sessionStore.get(true);
    }

    ngAfterViewInit(): void {
        this.observer = new IntersectionObserver(
            entries => {
                const entry = entries[0];
                if (
                    entry.isIntersecting &&
                    this.sessionStore.hasMore &&
                    !this.sessionStore.isLoading
                ) {
                    this.sessionStore.get();
                }
            },
            { threshold: 0.1 },
        );
        this.observer.observe(this.scrollSentinel.nativeElement);
    }

    ngOnDestroy(): void {
        this.observer?.disconnect();
    }

    async newChat(): Promise<void> {
        const session = await this.sessionStore.create();
        this.router.navigate([`/${RoutePath.chat}/${session.id}`]);
    }

    trackSession(_: number, session: SessionFields): string {
        return session.id;
    }
}
