import { Test, TestingModule } from '@nestjs/testing';
import { FilmeController } from './filme.controller';
import { FilmeService } from './filme.service';
import { PrismaService } from '../prisma/prisma.service';

describe('FilmeController', () => {
  let controller: FilmeController;

  const mockPrismaService = {
    filme: {
      findMany: jest.fn().mockResolvedValue([]),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
    genero: {
      findUnique: jest.fn(),
    }
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FilmeController],
      providers: [
        FilmeService,
        {
          provide: PrismaService,
          useValue: mockPrismaService, // Injetando o mock
        },
      ],
    }).compile();

    controller = module.get<FilmeController>(FilmeController);
  });

  it('deve estar definido', () => {
    expect(controller).toBeDefined();
  });
});