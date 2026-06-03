import { Test, TestingModule } from '@nestjs/testing';
import { SalaController } from './sala.controller';
import { SalaService } from './sala.service';
import { PrismaService } from '../prisma/prisma.service';

describe('SalaController', () => {
  let controller: SalaController;

  const mockPrismaService = {
    sala: {
      findMany: jest.fn().mockResolvedValue([]),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SalaController],
      providers: [
        SalaService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    controller = module.get<SalaController>(SalaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
