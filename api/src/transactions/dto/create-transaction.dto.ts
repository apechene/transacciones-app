import { IsIn, IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';


export class CreateTransactionDto {
@IsIn(['TRANSFERENCIA','RECARGA','FACTURA']) tipo: 'TRANSFERENCIA'|'RECARGA'|'FACTURA';
@IsString() @IsNotEmpty() destino: string;
@IsInt() @Min(1) valor: number;
@IsOptional() @IsString() observaciones?: string;
}