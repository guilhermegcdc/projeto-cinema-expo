<div align="center">
  <img src="https://raw.githubusercontent.com/expo/expo/main/docs/public/static/images/expo-logo.png" width="100" />
  <h1>🎬 CineWeb - Projeto Mobile & Backend</h1>
  <p><strong>Sistema Completo de Gerenciamento e Venda de Ingressos de Cinema</strong></p>
</div>

<br />

![CineWeb Cover](https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop)

## 📖 Sobre o Projeto
O **CineWeb** é um projeto acadêmico fullstack que simula um aplicativo de rede de cinemas. Ele é dividido em duas partes principais:
1. **Backend (NestJS + Prisma):** Uma API RESTful robusta, com autenticação JWT e banco de dados PostgreSQL.
2. **Frontend Mobile (React Native + Expo):** Um aplicativo moderno para os clientes navegarem pelas sessões, escolherem seus assentos interativamente, comprarem lanches e visualizarem seus ingressos digitais.

---

## 🚀 Principais Funcionalidades

### 📱 Aplicativo Mobile
* **Autenticação Segura:** Cadastro, Login e Recuperação de Senha via JWT.
* **Catálogo de Filmes:** Listagem de filmes em cartaz com detalhes como duração, classificação indicativa e gênero.
* **Programação Dinâmica:** Visualização clara das sessões disponíveis por data e sala.
* **Mapeamento de Assentos (Seat Picker):** Grade interativa de assentos. Assentos já vendidos ficam bloqueados em tempo real.
* **Bomboniere Integrada:** Adição de pipoca, combos e refrigerantes ao carrinho durante o fluxo de compra de ingresso.
* **Carteira de Ingressos:** Tela protegida por login ("Meus Ingressos") contendo o histórico de compras e ingressos digitais gerados.

### ⚙️ Backend API
* **CRUD Completo:** Gerenciamento de Filmes, Gêneros, Salas, Sessões e Lanches.
* **Proteção de Rotas:** Endpoints de compra e perfil protegidos pelo `JwtAuthGuard`.
* **Regras de Negócio:** Validação de lotação de salas e conflitos de assentos.
* **Swagger UI:** Documentação interativa da API disponível em `/api`.

---

## 🏗️ Arquitetura e Tecnologias

```mermaid
graph TD
    A[Aplicativo Mobile - React Native/Expo] -->|Axios REST / JWT| B(NestJS API Backend)
    B -->|Prisma ORM| C[(PostgreSQL Database)]
```

### Stack Utilizada
* **Mobile:** React Native, Expo, Expo Router, Lucide Icons, Axios.
* **Backend:** Node.js, NestJS v11, Prisma ORM, Passport, Bcrypt.
* **Banco de Dados:** PostgreSQL.

---

## 🏃 Como Rodar o Projeto Localmente

### 1. Preparando o Ambiente
Você precisará ter o [Node.js](https://nodejs.org/) e o [PostgreSQL](https://www.postgresql.org/) instalados na sua máquina.

Clone este repositório e acesse a pasta raiz:
```bash
git clone <url-do-seu-repositorio>
cd Entrega-Final-Cinema
```

### 2. Rodando o Backend (API)
```bash
# Entre na pasta do backend
cd cinewebmob/cinema-backend

# Instale as dependências
npm install

# Configure o arquivo .env com a URL do seu PostgreSQL
# Exemplo: DATABASE_URL="postgresql://postgres:suasenha@localhost:5432/cinema?schema=public"

# Gere os arquivos do Prisma e rode as migrations
npx prisma generate
npx prisma migrate dev --name init

# Popule o banco de dados com dados de teste (Filmes, Sessões, etc.)
npx ts-node prisma/seed.ts

# Inicie o servidor em modo de desenvolvimento (rodará na porta 3000)
npm run start:dev
```

### 3. Rodando o Aplicativo Mobile (Expo)
Em um **novo terminal**, faça o seguinte:
```bash
# Entre na pasta do aplicativo
cd cinewebmob/cinema-mobile

# Instale as dependências
npm install

# Inicie o servidor do Expo
npx expo start
```

#### Como abrir o App:
* **No seu Celular:** Baixe o aplicativo **"Expo Go"** (disponível na App Store ou Google Play). Escaneie o QR Code que aparecerá no terminal usando a câmera (iOS) ou o próprio Expo Go (Android). O celular e o computador devem estar na mesma rede Wi-Fi.
* **Na Web (Navegador):** Pressione a tecla `w` no terminal para rodar simulado no Chrome.
* **No Emulador Android:** Pressione a tecla `a` (Requer Android Studio configurado).

---

## 👨‍💻 Fluxo de Teste Sugerido
1. Inicie a API e depois inicie o App.
2. Crie uma conta na tela inicial clicando em **"Cadastre-se"**.
3. Navegue até a aba **Sessões** e escolha uma sessão para o filme "John Wick" ou "The Matrix".
4. Selecione seus assentos no grid (limite de 4 por compra).
5. Escolha os lanches (opcional) e prossiga para finalizar o pedido.
6. Confira o seu bilhete gerado na aba **"Meus Ingressos"**.

---
<p align="center">Projeto acadêmico desenvolvido para disciplina de Programação Web/Mobile.</p>
