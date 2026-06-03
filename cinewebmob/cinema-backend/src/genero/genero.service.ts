import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { CreateGeneroDto } from './dto/create-genero.dto';
import { UpdateGeneroDto } from './dto/update-genero.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class GeneroService {
  constructor(private prisma: PrismaService) { }

  async create(createGeneroDto: CreateGeneroDto) {
    const existe = await this.prisma.genero.findUnique({
      where: { nome: createGeneroDto.nome }
    });

    if (existe) {
      throw new ConflictException('Esse gênero já está cadastrado!');
    }

    return this.prisma.genero.create({
      data: createGeneroDto,
    });
  }

  findAll() {
    return this.prisma.genero.findMany();
  }

  async findOne(id: string) {
    const genero = await this.prisma.genero.findUnique({ where: { id } });
    if (!genero) throw new NotFoundException('Gênero não encontrado');
    return genero;
  }

  async update(id: string, updateGeneroDto: UpdateGeneroDto) {
    await this.findOne(id); // Chama a função de cima para garantir que existe
    return this.prisma.genero.update({
      where: { id },
      data: updateGeneroDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id); // Garante que existe antes de tentar deletar
    return this.prisma.genero.delete({ where: { id } });
  }
}