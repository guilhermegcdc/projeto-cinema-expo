import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateGeneroDto {
    @ApiProperty({ description: 'Nome do gênero do filme', example: 'Ação' })
    @IsNotEmpty({ message: 'O nome do gênero é obrigatório' })
    @IsString()
    nome: string;
}