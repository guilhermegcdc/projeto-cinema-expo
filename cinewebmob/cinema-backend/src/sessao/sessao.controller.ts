import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SessaoService } from './sessao.service';
import { CreateSessaoDto } from './dto/create-sessao.dto';
import { UpdateSessaoDto } from './dto/update-sessao.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Sessões')
@Controller('sessao')
export class SessaoController {
  constructor(private readonly sessaoService: SessaoService) { }

  @Post()
  @ApiOperation({ summary: 'Cria uma nova sessão validando choques de horário' })
  create(@Body() createSessaoDto: CreateSessaoDto) {
    return this.sessaoService.create(createSessaoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lista todas as sessões com os dados do filme e da sala' })
  findAll() {
    return this.sessaoService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Busca uma sessão pelo ID' })
  findOne(@Param('id') id: string) {
    return this.sessaoService.findOne(id);
  }

  @Get(':id/assentos')
  @ApiOperation({ summary: 'Lista os assentos ocupados de uma sessão' })
  async getOccupiedSeats(@Param('id') id: string) {
    return this.sessaoService.getOccupiedSeats(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualiza os dados de uma sessão' })
  update(@Param('id') id: string, @Body() updateSessaoDto: UpdateSessaoDto) {
    return this.sessaoService.update(id, updateSessaoDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove uma sessão' })
  remove(@Param('id') id: string) {
    return this.sessaoService.remove(id);
  }
}