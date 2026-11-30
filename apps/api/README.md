# apps/api: RASCUNHO INCOMPLETO da Etapa P1 (não revisado)

Este branch (`claude/p1-api-conteudo`) foi interrompido no início da Etapa P1, por decisão do responsável (passagem do projeto para a equipe).

O que existe aqui:
- `packages/conteudo`: regras de validação do conteúdo extraídas do importador para um pacote compartilhado (o importador `npm run content` já usa este pacote; os testes do importador passam).
- `apps/api/prisma/schema.prisma` e a primeira migração (`prisma/migrations/`): conteúdo, categoria, curador, sessão, registro de auditoria.
- Dependências da API instaladas (Express 5, Prisma 7.10.1 com adaptador `pg`, zod, helmet, cors, express-rate-limit; testes com tsx e supertest).

O que NÃO existe: rotas, controllers, services, autenticação, Docker Compose, carga inicial, exportação, testes da API, docs/API.md.
Nada aqui foi revisado nem testado além do importador. Ver docs/PLANO.md ("Próximos passos") e docs/TAREFAS.md na main.
