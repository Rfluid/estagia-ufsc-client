import { Injectable, inject } from "@angular/core";
import { User } from "../entity/user.entity";
import { UserControllerService } from "../controller/user-controller.service";
import { DateOrderEnum } from "../../common/model/date-order.model";
import { NGXLogger } from "ngx-logger";

@Injectable({
    providedIn: "root",
})
export class UserStoreService {
    private userController = inject(UserControllerService);
    private logger = inject(NGXLogger);

    private paginationLimit = 15;
    public reachedMaxLimit = false;

    currentUser!: User;

    users: User[] = [];
    usersById = new Map<string, User>();

    async loadCurrent() {
        try {
            if (!this.currentUser) await this.getCurrent();
        } catch (error) {
            this.logger.error("Error loading current user", error);
        }
    }

    async getCurrent(): Promise<User> {
        const fetchedUser = await this.userController.getCurrentUser();
        const user = { ...fetchedUser, password: "" };
        this.currentUser = user;
        this.usersById.set(user.id, user);
        return user;
    }

    async get(): Promise<void> {
        const users = await this.userController.get(
            {},
            {
                limit: this.paginationLimit,
                offset: this.users.length,
            },
            { created_at: DateOrderEnum.desc },
        );

        if (!users.length) {
            this.reachedMaxLimit = true;
            return;
        }

        this.add(users);
    }

    add(users: User[]) {
        users.forEach(u => this.usersById.set(u.id, u));
        this.users = [...this.users, ...users];
    }

    async getById(id: string): Promise<User> {
        const user = this.usersById.get(id);
        if (user) return user;
        const newUser = (await this.userController.get({ id }))[0];
        this.usersById.set(id, newUser);
        return newUser;
    }
}
