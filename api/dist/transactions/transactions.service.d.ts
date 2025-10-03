import { PrismaService } from '../prisma/prisma.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { WsGateway } from '../ws/ws.gateway';
export declare class TransactionsService {
    private prisma;
    private ws;
    constructor(prisma: PrismaService, ws: WsGateway);
    create(userId: string, dto: CreateTransactionDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        numero: string;
        tipo: import(".prisma/client").$Enums.Tipo;
        destino: string;
        valor: number;
        observaciones: string | null;
        estado: import(".prisma/client").$Enums.Estado;
        soporteUrl: string | null;
        userId: string;
    }>;
    listMine(userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        numero: string;
        tipo: import(".prisma/client").$Enums.Tipo;
        destino: string;
        valor: number;
        observaciones: string | null;
        estado: import(".prisma/client").$Enums.Estado;
        soporteUrl: string | null;
        userId: string;
    }[]>;
    listAll(): Promise<({
        user: {
            name: string;
            email: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        numero: string;
        tipo: import(".prisma/client").$Enums.Tipo;
        destino: string;
        valor: number;
        observaciones: string | null;
        estado: import(".prisma/client").$Enums.Estado;
        soporteUrl: string | null;
        userId: string;
    })[]>;
    updateStatus(id: string, estado: 'APROBADA' | 'RECHAZADA', soporteUrl?: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        numero: string;
        tipo: import(".prisma/client").$Enums.Tipo;
        destino: string;
        valor: number;
        observaciones: string | null;
        estado: import(".prisma/client").$Enums.Estado;
        soporteUrl: string | null;
        userId: string;
    }>;
}
