import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/register.dto';


@Injectable()
export class AuthService {
constructor(private prisma: PrismaService, private jwt: JwtService) {}


async register(dto: RegisterDto) {
const exists = await this.prisma.user.findUnique({ where: { email: dto.email } });
if (exists) throw new UnauthorizedException('Email ya registrado');
const passwordHash = await bcrypt.hash(dto.password, 10);
const user = await this.prisma.user.create({
data: { name: dto.name, email: dto.email, passwordHash, role: dto.role || 'CLIENT' },
select: { id: true, name: true, email: true, role: true },
});
const token = await this.jwt.signAsync({ sub: user.id, role: user.role });
return { user, token };
}


async login(email: string, password: string) {
const user = await this.prisma.user.findUnique({ where: { email } });
if (!user) throw new UnauthorizedException('Credenciales inválidas');
const ok = await bcrypt.compare(password, user.passwordHash);
if (!ok) throw new UnauthorizedException('Credenciales inválidas');
const payload = { sub: user.id, role: user.role } as any;
const token = await this.jwt.signAsync(payload);
return { user: { id: user.id, name: user.name, email: user.email, role: user.role }, token };
}
}