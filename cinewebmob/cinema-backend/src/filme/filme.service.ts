import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateFilmeDto } from './dto/create-filme.dto';
import { UpdateFilmeDto } from './dto/update-filme.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FilmeService {
  constructor(private prisma: PrismaService) { }

  async create(createFilmeDto: CreateFilmeDto) {
    // Regra de negócio: Verificar se o gênero existe
    const generoExiste = await this.prisma.genero.findUnique({
      where: { id: createFilmeDto.generoId },
    });

    if (!generoExiste) {
      throw new NotFoundException('O Gênero informado não existe!');
    }

    return this.prisma.filme.create({
      data: createFilmeDto,
    });
  }

  findAll() {
    // O include: { genero: true } faz o Prisma trazer os dados do gênero junto com o filme!
    return this.prisma.filme.findMany({
      include: { genero: true },
    });
  }

  async findOne(id: string) {
    const filme = await this.prisma.filme.findUnique({
      where: { id },
      include: { genero: true },
    });
    if (!filme) throw new NotFoundException('Filme não encontrado');
    return filme;
  }

  async update(id: string, updateFilmeDto: UpdateFilmeDto) {
    await this.findOne(id); // Garante que o filme existe

    // Se estiver tentando mudar o gênero, verifica se o novo existe
    if (updateFilmeDto.generoId) {
      const generoExiste = await this.prisma.genero.findUnique({
        where: { id: updateFilmeDto.generoId },
      });
      if (!generoExiste) throw new NotFoundException('O novo Gênero informado não existe!');
    }

    return this.prisma.filme.update({
      where: { id },
      data: updateFilmeDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id); // Garante que existe antes de deletar
    return this.prisma.filme.delete({ where: { id } });
  }
}
