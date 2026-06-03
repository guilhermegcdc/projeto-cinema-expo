import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateIngressoDto } from './dto/create-ingresso.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class IngressoService {
  constructor(private prisma: PrismaService) { }

  async create(createIngressoDto: CreateIngressoDto) {
    const { sessaoId, tipo, valorPago, assento } = createIngressoDto;

    const sessao = await this.prisma.sessao.findUnique({
      where: { id: sessaoId },
      include: { sala: true },
    });

    if (!sessao) {
      throw new NotFoundException('Sessão não encontrada.');
    }

    const ingressosVendidos = await this.prisma.ingresso.count({
      where: { sessaoId },
    });

    if (ingressosVendidos >= sessao.sala.capacidade) {
      throw new BadRequestException('Capacidade esgotada! Não há mais lugares disponíveis para esta sessão.');
    }

    return this.prisma.ingresso.create({
      data: {
        tipo,
        valorPago,
        sessaoId,
        assento,
      },
    });
  }

  findAll() {
    return this.prisma.ingresso.findMany({
      include: { sessao: true }, 
    });
  }

  async findOne(id: string) {
    const ingresso = await this.prisma.ingresso.findUnique({
      where: { id },
      include: { sessao: true },
    });

    if (!ingresso) throw new NotFoundException('Ingresso não encontrado');
    return ingresso;
  }

}