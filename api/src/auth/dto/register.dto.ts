import { IsEmail, IsNotEmpty, IsString, MinLength, IsOptional, IsIn } from 'class-validator';


export class RegisterDto {
@IsNotEmpty() @IsString() name: string;
@IsEmail() email: string;
@MinLength(6) password: string;
@IsOptional() @IsIn(['ADMIN','CLIENT']) role?: 'ADMIN' | 'CLIENT';
}