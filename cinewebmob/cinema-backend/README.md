# 🎬 CineWebb — Backend

> ⚠️ **Este repositório contém o BACKEND da aplicação CineWebb.**
> Para o frontend, consulte o repositório correspondente.

API REST desenvolvida com **NestJS**, **Prisma ORM** e banco de dados **PostgreSQL**, responsável por toda a lógica de negócio do sistema de gerenciamento de cinema.

---

## 🛠️ Tecnologias

- [NestJS](https://nestjs.com/) — Framework Node.js
- [Prisma ORM](https://www.prisma.io/) — Mapeamento objeto-relacional
- [PostgreSQL](https://www.postgresql.org/) — Banco de dados relacional
- [Swagger](https://swagger.io/) — Documentação automática da API
- [class-validator](https://github.com/typestack/class-validator) — Validação de DTOs
- [Jest](https://jestjs.io/) — Testes unitários

---

## 📦 Módulos da API

| Módulo | Rota | Descrição |
|---|---|---|
| Gênero | `/genero` | Cadastro de gêneros de filme |
| Filme | `/filme` | Cadastro e gerenciamento de filmes |
| Sala | `/sala` | Cadastro de salas com capacidade |
| Sessão | `/sessao` | Agendamento de sessões com validação de horário |
| Ingresso | `/ingresso` | Venda de ingressos com controle de capacidade |
| Lanche/Combo | `/lanche-combo` | Cardápio de lanches e combos |
| Pedido | `/pedido` | Pedidos com cálculo automático do valor total |

---

## ✅ Regras de Negócio Implementadas

- **Conflito de horário**: Não é possível agendar duas sessões na mesma sala no mesmo intervalo de tempo
- **Capacidade da sala**: Não é possível vender mais ingressos do que a capacidade da sala comporta
- **Ingresso duplicado**: Um ingresso não pode pertencer a mais de um pedido
- **Pedido vazio**: Um pedido deve conter pelo menos um ingresso ou lanche
- **Cálculo automático**: O valor total do pedido é calculado automaticamente com base nos itens

---

## 🚀 Como rodar localmente

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env
# Edite o .env com sua DATABASE_URL

# Rodar as migrations
npx prisma migrate dev

# Iniciar o servidor em modo desenvolvimento
npm run start:dev
```

A API estará disponível em: `http://localhost:3000`

Documentação Swagger: `http://localhost:3000/api`

---

## 🧪 Testes

```bash
# Rodar todos os testes unitários
npm run test

# Rodar com cobertura
npm run test:cov
```
