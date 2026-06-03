import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LancheComboService } from './lanche-combo.service';
import { CreateLancheComboDto } from './dto/create-lanche-combo.dto';
import { UpdateLancheComboDto } from './dto/update-lanche-combo.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Lanches e Combos')
@Controller('lanche-combo')
export class LancheComboController {
  constructor(private readonly lancheComboService: LancheComboService) { }

  @Post()
  @ApiOperation({ summary: 'Cria um novo Lanche ou Combo' })
  create(@Body() createLancheComboDto: CreateLancheComboDto) {
    return this.lancheComboService.create(createLancheComboDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lista todos os Lanches e Combos' })
  findAll() {
    return this.lancheComboService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Busca um Lanche ou Combo pelo ID' })
  findOne(@Param('id') id: string) {
    return this.lancheComboService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualiza os dados de um Lanche ou Combo' })
  update(@Param('id') id: string, @Body() updateLancheComboDto: UpdateLancheComboDto) {
    return this.lancheComboService.update(id, updateLancheComboDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove um Lanche ou Combo' })
  remove(@Param('id') id: string) {
    return this.lancheComboService.remove(id);
  }
}