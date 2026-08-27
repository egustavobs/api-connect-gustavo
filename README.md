# API Connect

## Objetivo

A API Connect é uma API desenvolvida como MVP para realizar o cadastro, consulta, atualização e exclusão de usuários. Os dados são armazenados temporariamente em memória para simular uma persistência de dados.

## Tecnologias utilizadas

- Node.js
- Express
- Nodemon
- JSON
- Git e GitHub

## Como executar o projeto

1. Instale o Node.js.
2. Clone o repositório.
3. Acesse a pasta do projeto:
   
   cd api-connect

4. Instale as dependências:

   npm install

5. Inicie a aplicação em modo de desenvolvimento:

   npm run dev

A API estará disponível em:

http://localhost:3000

## Endpoints

| Método | Endpoint | Função | Status |
|---|---|---|---|
| GET | / | Verificar funcionamento da API | 200 |
| GET | /sobre | Consultar informações da API | 200 |
| POST | /usuarios | Cadastrar usuário | 201 |
| GET | /usuarios | Listar usuários | 200 |
| GET | /usuarios/:id | Buscar usuário por ID | 200 / 404 |
| PUT | /usuarios/:id | Atualizar usuário | 200 / 404 |
| DELETE | /usuarios/:id | Excluir usuário | 204 / 404 |

## Exemplo de cadastro

POST /usuarios

```json
{
    "nome": "Ana",
    "email": "ana@email.com"
}