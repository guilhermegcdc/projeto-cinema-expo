import { IsString, IsInt, IsNotEmpty, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSalaDto {
    @ApiProperty({ description: 'Número ou identificação única da sala (ex: Sala 1, VIP A)' })
    @IsString()
    @IsNotEmpty()
    numero: string;

    @ApiProperty({ description: 'Capacidade máxima de assentos da sala' })
    @IsInt()
    @Min(1)
    @IsNotEmpty()
    capacidade: number;
}