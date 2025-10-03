import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { WsGateway } from '../ws/ws.gateway';

@Injectable()
export class TransactionsService {
  constructor(private prisma: PrismaService, private ws: WsGateway) {}

  async create(userId: string, dto: CreateTransactionDto) {
    // Fecha actual en formato YYYYMMDD
    const today = new Date();
    const dateStr = today.toISOString().slice(0,10).replace(/-/g, ''); // ej: 20251003

    // Contar cuántas transacciones ya existen hoy
    const countToday = await this.prisma.transaction.count({
      where: {
        createdAt: {
          gte: new Date(`${today.toISOString().slice(0,10)}T00:00:00.000Z`),
          lt:  new Date(`${today.toISOString().slice(0,10)}T23:59:59.999Z`)
        }
      }
    });

    // Consecutivo +1, padded con ceros
    const consecutivo = String(countToday + 1).padStart(4, '0');

    // Generar número final
    const numero = `TRX-${dateStr}-${consecutivo}`;

    const trx = await this.prisma.transaction.create({
      data: { ...dto, numero, userId }
    });

    return trx;
  }

  async listMine(userId: string) {
    return this.prisma.transaction.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });
  }

  async listAll() {
    return this.prisma.transaction.findMany({
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { name: true, email: true } } }
    });
  }

  async updateStatus(id: string, estado: 'APROBADA'|'RECHAZADA', soporteUrl?: string) {
    const exists = await this.prisma.transaction.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Transacción no encontrada');
    const updated = await this.prisma.transaction.update({
      where: { id },
      data: { estado, soporteUrl }
    });
    // Notificar al cliente en tiempo real
    this.ws.notifyUser(updated.userId, {
      type: 'transaction_status',
      payload: { id: updated.id, estado: updated.estado, soporteUrl: updated.soporteUrl }
    });
    return updated;
  }

  // 👇 Aquí agregamos la nueva función
  
}
