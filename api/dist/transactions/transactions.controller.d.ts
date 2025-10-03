import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
export declare class TransactionsController {
    private service;
    constructor(service: TransactionsService);
    create(req: any, dto: CreateTransactionDto): Promise<{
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
    mine(req: any): Promise<{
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
