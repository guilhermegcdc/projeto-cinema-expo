import { IsArray, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePedidoDto {
    @ApiProperty({ description: 'Lista de IDs dos ingressos comprados', type: [String], required: false })
    @IsArray()
    @IsString({ each: true })
    @IsOptional()
    ingressoIds?: string[];

    @ApiProperty({ description: 'Lista de IDs dos lanches ou combos comprados', type: [String], required: false })
    @IsArray()
    @IsString({ each: true })
    @IsOptional()
    lancheIds?: string[];

    @ApiProperty({ description: 'ID do usuário (opcional)', required: false })
    @IsString()
    @IsOptional()
    userId?: string;
}