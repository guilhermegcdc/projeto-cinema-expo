import { IsInt, IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateFilmeDto {
    @ApiProperty({ example: 'Vingadores: Ultimato', description: 'Título do filme' })
    @IsNotEmpty({ message: 'O título é obrigatório' })
    @IsString()
    titulo: string;

    @ApiProperty({ example: 181, description: 'Duração do filme em minutos' })
    @IsNotEmpty({ message: 'A duração é obrigatória' })
    @IsInt({ message: 'A duração deve ser um número inteiro' })
    duracao: number;

    @ApiProperty({ example: '12 anos', description: 'Classificação indicativa' })
    @IsNotEmpty({ message: 'A classificação etária é obrigatória' })
    @IsString()
    classificacaoEtaria: string;

    @ApiProperty({ description: 'ID do Gênero atrelado a este filme' })
    @IsNotEmpty({ message: 'O ID do gênero é obrigatório' })
    @IsUUID(undefined, { message: 'O ID do gênero deve ser um UUID válido' })
    generoId: string;
}