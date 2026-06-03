import { Test, TestingModule } from '@nestjs/testing';
import { GeneroController } from './genero.controller';
import { GeneroService } from './genero.service';
import { PrismaService } from '../prisma/prisma.service';

describe('GeneroController', () => {
  let controller: GeneroController;
  const mockPrismaService = {
    genero: {
      findMany: jest.fn().mockResolvedValue([]),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GeneroController],
      providers: [
        GeneroService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    controller = module.get<GeneroController>(GeneroController);
  });

  it('deve estar definido', () => {
    expect(controller).toBeDefined();
  });
});