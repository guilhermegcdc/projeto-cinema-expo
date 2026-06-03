import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SalaService } from './sala.service';
import { CreateSalaDto } from './dto/create-sala.dto';
import { UpdateSalaDto } from './dto/update-sala.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Salas')
@Controller('sala')
export class SalaController {
  constructor(private readonly salaService: SalaService) { }

  @Post()
  @ApiOperation({ summary: 'Cria uma nova sala' })
  create(@Body() createSalaDto: CreateSalaDto) {
    return this.salaService.create(createSalaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lista todas as salas' })
  findAll() {
    return this.salaService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Busca uma sala pelo ID' })
  findOne(@Param('id') id: string) {
    return this.salaService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualiza os dados de uma sala' })
  update(@Param('id') id: string, @Body() updateSalaDto: UpdateSalaDto) {
    return this.salaService.update(id, updateSalaDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove uma sala' })
  remove(@Param('id') id: string) {
    return this.salaService.remove(id);
  }
}