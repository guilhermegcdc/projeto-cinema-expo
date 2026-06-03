import { Test, TestingModule } from '@nestjs/testing';
import { LancheComboService } from './lanche-combo.service';
import { PrismaService } from '../prisma/prisma.service';

describe('LancheComboService', () => {
  let service: LancheComboService;

  const mockPrismaService = {
    lancheCombo: { findMany: jest.fn(), findUnique: jest.fn(), create: jest.fn(), update: jest.fn(), delete: jest.fn() },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LancheComboService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<LancheComboService>(LancheComboService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});