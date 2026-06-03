import { IsString, IsNotEmpty, IsNumber, IsDateString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSessaoDto {
    @ApiProperty({ description: 'Data e hora da sessão no formato ISO 8601 (ex: 2026-04-01T20:00:00Z)' })
    @IsDateString()
    @IsNotEmpty()
    data: string;

    @ApiProperty({ description: 'Valor cobrado pelo ingresso' })
    @IsNumber()
    @Min(0)
    @IsNotEmpty()
    valorIngresso: number;

    @ApiProperty({ description: 'ID do Filme que será exibido' })
    @IsString()
    @IsNotEmpty()
    filmeId: string;

    @ApiProperty({ description: 'ID da Sala onde ocorrerá a sessão' })
    @IsString()
    @IsNotEmpty()
    salaId: string;
}