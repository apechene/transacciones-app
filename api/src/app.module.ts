import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { TransactionsModule } from './transactions/transactions.module';
import { WsModule } from './ws/ws.module';


@Module({
imports: [PrismaModule, AuthModule, UsersModule, TransactionsModule, WsModule],
})
export class AppModule {}