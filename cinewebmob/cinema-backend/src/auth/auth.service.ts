import { Injectable, UnauthorizedException, ConflictException, NotFoundException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  // Armazena tokens de recuperação em memória (simulado para projeto acadêmico)
  private resetTokens = new Map<string, { email: string; expiresAt: Date }>();

  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    // Verifica se email já existe
    const existing = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (existing) {
      throw new ConflictException('Este email já está cadastrado.');
    }

    // Hash da senha
    const hashedPassword = await bcrypt.hash(dto.senha, 10);

    const user = await this.prisma.user.create({
      data: {
        nome: dto.nome,
        email: dto.email,
        senha: hashedPassword,
      },
    });

    // Retorna token JWT
    const token = this.generateToken(user.id, user.email);
    return {
      user: { id: user.id, nome: user.nome, email: user.email },
      access_token: token,
    };
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user) {
      throw new UnauthorizedException('Email ou senha inválidos.');
    }

    const senhaValida = await bcrypt.compare(dto.senha, user.senha);
    if (!senhaValida) {
      throw new UnauthorizedException('Email ou senha inválidos.');
    }

    const token = this.generateToken(user.id, user.email);
    return {
      user: { id: user.id, nome: user.nome, email: user.email },
      access_token: token,
    };
  }

  async forgotPassword(email: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) {
      // Não revela se o email existe (segurança)
      return { message: 'Se o email existir, um token de recuperação será enviado.' };
    }

    // Gera token simulado (em produção seria enviado por email)
    const token = Math.random().toString(36).substring(2, 8).toUpperCase();
    this.resetTokens.set(token, {
      email: user.email,
      expiresAt: new Date(Date.now() + 30 * 60 * 1000), // 30 min
    });

    console.log(`\n🔑 TOKEN DE RECUPERAÇÃO para ${email}: ${token}\n`);

    return {
      message: 'Se o email existir, um token de recuperação será enviado.',
      // Em dev, retornamos o token para facilitar testes
      token_dev: token,
    };
  }

  async resetPassword(token: string, novaSenha: string) {
    const resetData = this.resetTokens.get(token);
    if (!resetData) {
      throw new BadRequestException('Token inválido ou expirado.');
    }

    if (new Date() > resetData.expiresAt) {
      this.resetTokens.delete(token);
      throw new BadRequestException('Token expirado.');
    }

    const hashedPassword = await bcrypt.hash(novaSenha, 10);
    await this.prisma.user.update({
      where: { email: resetData.email },
      data: { senha: hashedPassword },
    });

    this.resetTokens.delete(token);
    return { message: 'Senha alterada com sucesso!' };
  }

  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, nome: true, email: true, createdAt: true },
    });
    if (!user) throw new NotFoundException('Usuário não encontrado.');
    return user;
  }

  private generateToken(userId: string, email: string): string {
    return this.jwtService.sign({ sub: userId, email });
  }
}
