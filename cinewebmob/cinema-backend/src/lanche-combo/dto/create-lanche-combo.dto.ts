import { IsString, IsNotEmpty, IsNumber, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateLancheComboDto {
    @ApiProperty({ description: 'Nome do Lanche ou Combo' })
    @IsString()
    @IsNotEmpty()
    nome: string;

    @ApiProperty({ description: 'Descrição dos itens inclusos' })
    @IsString()
    @IsNotEmpty()
    descricao: string;

    @ApiProperty({ description: 'Preço do Lanche ou Combo' })
    @IsNumber()
    @Min(0)
    @IsNotEmpty()
    preco: number;
}