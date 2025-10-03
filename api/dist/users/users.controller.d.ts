import { UsersService } from './users.service';
export declare class UsersController {
    private users;
    constructor(users: UsersService);
    me(req: any): import(".prisma/client").Prisma.Prisma__UserClient<{
        name: string;
        id: string;
        email: string;
        role: import(".prisma/client").$Enums.Role;
    }, null, import("@prisma/client/runtime/library").DefaultArgs>;
}
