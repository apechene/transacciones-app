import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from '@nestjs/passport';


@Controller('users')
export class UsersController {
constructor(private users: UsersService) {}


@Get('me')
@UseGuards(AuthGuard('jwt'))
me(@Req() req: any) {
return this.users.findMe(req.user.userId);
}
}