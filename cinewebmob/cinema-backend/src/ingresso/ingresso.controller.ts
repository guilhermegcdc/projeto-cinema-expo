import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { IngressoService } from './ingresso.service';
import { CreateIngressoDto } from './dto/create-ingresso.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Ingressos')
@Controller('ingresso')
export class IngressoController {
  constructor(private readonly ingressoService: IngressoService) { }

  @Post()
  @ApiOperation({ summary: 'Cria um novo ingresso validando a capacidade da sala' })
  create(@Body() createIngressoDto: CreateIngressoDto) {
    return this.ingressoService.create(createIngressoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lista todos os ingressos' })
  findAll() {
    return this.ingressoService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Busca um ingresso pelo ID' })
  findOne(@Param('id') id: string) {
    return this.ingressoService.findOne(id);
  }
}