# To-Do List — Backend

API REST em Node.js + Express com banco no Supabase.

## Rotas
| Método | Rota | Ação |
|---|---|---|
| GET | /tarefas | Lista tarefas |
| GET | /tarefas/:id | Busca uma tarefa |
| POST | /tarefas | Cria tarefa |
| PUT | /tarefas/:id | Edita tarefa |
| DELETE | /tarefas/:id | Exclui tarefa |

## Rodar localmente
1. Rode o `schema.sql` no SQL Editor do Supabase
2. Copie `.env.example` para `.env` e preencha
3. `npm install` e `npm start`

## Deploy
Importe este repositório na Vercel e configure as variáveis `SUPABASE_URL` e `SUPABASE_KEY`.
