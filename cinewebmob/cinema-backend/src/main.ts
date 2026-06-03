import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Permite que o frontend (localhost:8080) acesse o backend (localhost:3000)
  app.enableCors({
    origin: ['http://localhost:8080', 'http://localhost:3000'],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // REQUISITO DO PDF: Ativando a validação obrigatória
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // Remove campos extras que não estão no DTO
    forbidNonWhitelisted: true // Bloqueia se enviarem lixo na requisição
  }));

  // REQUISITO DO PDF: Documentação completa da API
  const config = new DocumentBuilder()
    .setTitle('API do Cinema - Lab 01')
    .setDescription('Sistema de gerenciamento do cinema com regras de negócio')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(3000);
}
bootstrap();