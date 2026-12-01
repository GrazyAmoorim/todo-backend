-- Rode no Supabase: SQL Editor > New query > Run
create table if not exists public.tarefas (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  descricao text not null default '',
  cor text not null default 'amarelo' check (cor in ('amarelo','rosa','azul','verde')),
  concluida boolean not null default false,
  criado_em timestamptz not null default now()
);

-- Só o backend (service role) acessa a tabela; o front nunca fala direto com o banco
alter table public.tarefas enable row level security;
