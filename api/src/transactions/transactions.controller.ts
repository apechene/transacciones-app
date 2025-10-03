import { Body, Controller, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { Response } from 'express';
import { Res } from '@nestjs/common';

@Controller('transactions')
@UseGuards(AuthGuard('jwt'))
export class TransactionsController {
constructor(private service: TransactionsService) {}


// Cliente crea
@Post()
create(@Req() req: any, @Body() dto: CreateTransactionDto) {
return this.service.create(req.user.userId, dto);
}


// Cliente lista propias
@Get('mine')
mine(@Req() req: any) {
return this.service.listMine(req.user.userId);
}


// Admin lista todas
@Get()
@UseGuards(RolesGuard)
@Roles('ADMIN')
listAll() {
return this.service.listAll();
}


// Admin aprueba/rechaza
@Patch(':id/status')
@UseGuards(RolesGuard)
@Roles('ADMIN')
updateStatus(
@Param('id') id: string,
@Query('estado') estado: 'APROBADA'|'RECHAZADA',
@Body('soporteUrl') soporteUrl?: string,
) {
return this.service.updateStatus(id, estado, soporteUrl);
}
}

