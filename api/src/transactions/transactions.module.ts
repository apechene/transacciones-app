import { Module } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { TransactionsController } from './transactions.controller';
import { WsModule } from '../ws/ws.module';


@Module({ imports: [WsModule], controllers: [TransactionsController], providers: [TransactionsService] })
export class TransactionsModule {}