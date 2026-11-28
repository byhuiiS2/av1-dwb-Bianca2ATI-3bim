
# API Hello Kitty

Projeto desenvolvido para gerenciamento de personagens do universo Hello Kitty. O sistema possui uma API REST desenvolvida em Node.js e Express, integrada a uma interface web feita com React.

## Tecnologias utilizadas

- Node.js
- Express
- React
- Vite
- JavaScript
- Prisma ORM
- SQLite
- bcrypt
- JSON Web Token (JWT)
- Multer
- Swagger UI
- Axios
- GitHub

## Funcionalidades

### Personagens

O sistema permite:

- Listar todos os personagens
- Buscar um personagem pelo ID
- Cadastrar novos personagens
- Atualizar personagens
- Excluir personagens

Os dados são armazenados em um banco de dados SQLite, utilizando Prisma ORM.

### Usuários

O sistema permite:

- Cadastrar usuários
- Realizar login
- Criptografar senhas utilizando bcrypt
- Gerar token de autenticação JWT

### Autenticação

As rotas de personagens são protegidas por autenticação.

É necessário enviar um token no cabeçalho da requisição:

```text
Authorization: Bearer TOKEN
```

### Interface web

O frontend foi desenvolvido com React e permite:

- Criar uma conta
- Fazer login
- Visualizar personagens cadastrados
- Cadastrar personagens
- Editar personagens
- Excluir personagens
- Encerrar a sessão

## Como executar o projeto

### 1. Backend

Na pasta principal do projeto, instale as dependências:

```bash
npm install
```

Configure o arquivo `.env` com as variáveis:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="sua_chave_secreta"
```

Execute as migrações do banco de dados:

```bash
npx prisma migrate dev
```

Inicie o servidor:

```bash
npm run dev
```

O backend ficará disponível em:

```text
http://localhost:3000
```

### 2. Frontend

Abra outro terminal e entre na pasta frontend:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Inicie a aplicação:

```bash
npm run dev
```

O frontend ficará disponível em:

```text
http://localhost:5173
```

## Documentação da API

A documentação das rotas pode ser acessada pelo Swagger:

```text
http://localhost:3000/api-docs
```

## Autora

Projeto desenvolvido como atividade da disciplina de Desenvolvimento Web.
