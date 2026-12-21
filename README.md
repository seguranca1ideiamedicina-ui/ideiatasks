# IdeiaTasks

Sistema de gerenciamento de tarefas e comunicação por cliente da Ideia Saúde Ocupacional.

## Arquitetura

- **Next.js + TypeScript**: aplicação web.
- **Supabase**: autenticação, banco de dados e armazenamento.
- **Vercel**: hospedagem e publicação contínua a partir da branch `main`.
- **GitHub**: código-fonte e histórico de alterações.

## Regras funcionais

- O painel administrativo consolida tarefas de todas as empresas.
- Cada cliente visualiza somente os dados da própria empresa.
- Clientes não podem criar, editar ou excluir tarefas.
- O chat é privado e sempre associado a uma tarefa específica.
- A administração pode gerenciar tarefas e consultar todas as empresas.

## Desenvolvimento local

1. Instale Node.js (versão LTS) e npm.
2. Execute `npm install`.
3. Copie `.env.example` para `.env.local` e preencha as credenciais do Supabase.
4. Execute `npm run dev` e acesse http://localhost:3000.

## Banco de dados

O arquivo `supabase/schema.sql` contém a estrutura inicial e as políticas de segurança (RLS). Execute-o no SQL Editor do projeto Supabase antes de disponibilizar o sistema.

## Publicação

Conecte este repositório à Vercel e configure `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` nas variáveis de ambiente. A publicação automática será acionada por atualizações na branch `main`.

> A publicação definitiva depende da configuração das contas/projetos Supabase e Vercel e das respectivas credenciais.
