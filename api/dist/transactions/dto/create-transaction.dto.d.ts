export declare class CreateTransactionDto {
    tipo: 'TRANSFERENCIA' | 'RECARGA' | 'FACTURA';
    destino: string;
    valor: number;
    observaciones?: string;
}
