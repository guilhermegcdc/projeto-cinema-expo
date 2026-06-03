import { IsString, IsNotEmpty, IsNumber, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateIngressoDto {
    @ApiProperty({ description: 'Tipo do ingresso (ex: Inteira, Meia)' })
    @IsString()
    @IsNotEmpty()
    tipo: string;

    @ApiProperty({ description: 'Valor pago pelo ingresso' })
    @IsNumber()
    @Min(0)
    @IsNotEmpty()
    valorPago: number;

    @ApiProperty({ description: 'ID da Sessão' })
    @IsString()
    @IsNotEmpty()
    sessaoId: string;
}