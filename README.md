# API de Pessoas - Teste Técnico MedFutura

API REST simples para gerenciamento de pessoas, desenvolvida com Node.js, TypeScript, Express, Prisma e SQL Server.

## Tecnologias utilizadas

- Node.js (v18+)
- TypeScript 7
- Express 5
- Prisma ORM 7
- Zod (validação)
- SQL Server

## Como rodar o projeto

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar o banco de dados

Crie o banco de dados executando o arquivo `database.sql` no SQL Server Management Studio ou via terminal.

### 3. Configurar variáveis de ambiente

Copie o arquivo `.env.example` para `.env` e ajuste a connection string com suas credenciais:

```bash
cp .env.example .env
```

### 4. Rodar as migrations do Prisma

```bash
npx prisma migrate dev --name init
```

### 5. Gerar o Prisma Client

```bash
npx prisma generate
```

### 6. Iniciar o servidor

```bash
npm run dev
```

O servidor vai rodar em `http://localhost:3000`.

## Rotas disponíveis

### POST /pessoas

Cria uma nova pessoa.

**Body (JSON):**
```json
{
  "apelido": "jose",
  "nome": "José Roberto",
  "nascimento": "2000-10-01",
  "stack": ["C#", "Node", "Oracle"]
}
```

**Respostas:**
- `201` - Pessoa criada com sucesso
- `422` - Campos inválidos ou apelido duplicado
- `400` - Erro na requisição

---

### GET /pessoas/:id

Retorna os dados de uma pessoa pelo ID.

**Respostas:**
- `200` - Retorna o objeto da pessoa
- `404` - Pessoa não encontrada

---

### GET /pessoas?t=termo

Busca pessoas pelo termo (pesquisa em apelido, nome e stack).

**Exemplo:** `GET /pessoas?t=node`

**Respostas:**
- `200` - Retorna array de pessoas (pode ser vazio)
- `400` - Parâmetro "t" não informado

---

### PUT /pessoas/:id

Atualiza os dados de uma pessoa existente.

**Body (JSON):** Mesmo formato do POST.

**Respostas:**
- `200` - Pessoa atualizada com sucesso
- `422` - Campos inválidos
- `404` - Pessoa não encontrada

---

### DELETE /pessoas/:id

Remove uma pessoa do banco de dados.

**Respostas:**
- `204` - Pessoa removida (sem corpo na resposta)
- `400` - Erro na requisição

## Scripts disponíveis

- `npm run dev` - Roda em modo desenvolvimento com hot reload
- `npm run build` - Compila o TypeScript
- `npm start` - Roda a versão compilada (produção)
