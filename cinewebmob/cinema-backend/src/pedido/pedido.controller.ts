import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { PedidoService } from './pedido.service';
import { CreatePedidoDto } from './dto/create-pedido.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Pedidos')
@Controller('pedido')
export class PedidoController {
  constructor(private readonly pedidoService: PedidoService) { }

  @Post()
  @ApiOperation({ summary: 'Cria um pedido calculando automaticamente o valor total' })
  create(@Body() createPedidoDto: CreatePedidoDto) {
    return this.pedidoService.create(createPedidoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lista todos os pedidos com seus itens' })
  findAll() {
    return this.pedidoService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Busca um pedido pelo ID' })
  findOne(@Param('id') id: string) {
    return this.pedidoService.findOne(id);
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Lista pedidos de um usuário' })
  findByUser(@Param('userId') userId: string) {
    return this.pedidoService.findByUser(userId);
  }
}