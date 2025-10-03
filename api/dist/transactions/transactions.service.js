"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const ws_gateway_1 = require("../ws/ws.gateway");
let TransactionsService = class TransactionsService {
    constructor(prisma, ws) {
        this.prisma = prisma;
        this.ws = ws;
    }
    async create(userId, dto) {
        const today = new Date();
        const dateStr = today.toISOString().slice(0, 10).replace(/-/g, '');
        const countToday = await this.prisma.transaction.count({
            where: {
                createdAt: {
                    gte: new Date(`${today.toISOString().slice(0, 10)}T00:00:00.000Z`),
                    lt: new Date(`${today.toISOString().slice(0, 10)}T23:59:59.999Z`)
                }
            }
        });
        const consecutivo = String(countToday + 1).padStart(4, '0');
        const numero = `TRX-${dateStr}-${consecutivo}`;
        const trx = await this.prisma.transaction.create({
            data: { ...dto, numero, userId }
        });
        return trx;
    }
    async listMine(userId) {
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
    async updateStatus(id, estado, soporteUrl) {
        const exists = await this.prisma.transaction.findUnique({ where: { id } });
        if (!exists)
            throw new common_1.NotFoundException('Transacción no encontrada');
        const updated = await this.prisma.transaction.update({
            where: { id },
            data: { estado, soporteUrl }
        });
        this.ws.notifyUser(updated.userId, {
            type: 'transaction_status',
            payload: { id: updated.id, estado: updated.estado, soporteUrl: updated.soporteUrl }
        });
        return updated;
    }
};
exports.TransactionsService = TransactionsService;
exports.TransactionsService = TransactionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService, ws_gateway_1.WsGateway])
], TransactionsService);
//# sourceMappingURL=transactions.service.js.map