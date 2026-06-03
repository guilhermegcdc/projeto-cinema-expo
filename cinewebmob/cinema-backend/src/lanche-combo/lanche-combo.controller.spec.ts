import { Test, TestingModule } from '@nestjs/testing';
import { LancheComboController } from './lanche-combo.controller';
import { LancheComboService } from './lanche-combo.service';
import { PrismaService } from '../prisma/prisma.service';

describe('LancheComboController', () => {
  let controller: LancheComboController;

  const mockPrismaService = {
    lancheCombo: { findMany: jest.fn(), findUnique: jest.fn(), create: jest.fn(), update: jest.fn(), delete: jest.fn() },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LancheComboController],
      providers: [
        LancheComboService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    controller = module.get<LancheComboController>(LancheComboController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});