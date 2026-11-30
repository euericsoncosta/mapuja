# Tarefas para a equipe

Tarefas pequenas, para um aluno concluir em poucos dias. A ordem e o motivo de cada bloco estão em `docs/PLANO.md`, Parte B.

- Dificuldade: **iniciante**, **intermediária** ou **avançada**.
- ⭐ = **boa primeira tarefa** (baixo risco, para conhecer o código).
- Toda tarefa segue o fluxo e a definição de pronto do `docs/GUIA-DA-EQUIPE.md` (seções f e g): branch próprio, PR pequeno, revisão do professor.
- Antes de começar, abra uma issue com o modelo "Tarefa" e o código da tarefa no título.

---

## Bloco 0. Boas primeiras tarefas (PLANO B1)

### ⭐ T01. Rodar o projeto e o roteiro da Fase 3 no seu celular
- **Descrição:** siga o `docs/GUIA-DA-EQUIPE.md` (seção b) do zero e execute o `docs/TESTES-FASE-3.md` (blocos A e B) num Android. Anote tudo o que for confuso no guia.
- **Arquivos:** `docs/GUIA-DA-EQUIPE.md` (só correções de texto que você encontrar).
- **Aceite:** PR com as correções do guia e, na descrição, o roteiro preenchido (OK ou problema em cada linha). Nenhum código muda.
- **Dificuldade:** iniciante.
- **Antes:** nada.

### ⭐ T02. Novo caso de busca sem acento
- **Descrição:** acrescente em `busca.test.ts` casos com maiúsculas e acentos misturados (ex.: `TECNOLOGIA`, `Olimpíada`), conferindo o resultado esperado com os itens de teste do próprio arquivo.
- **Arquivos:** `apps/mobile/src/__tests__/busca.test.ts`.
- **Aceite:** novos casos passam; nenhum código do app muda.
- **Dificuldade:** iniciante.
- **Antes:** T01.

### ⭐ T03. Busca também pelos requisitos: teste que prova
- **Descrição:** a busca já procura em `requisitos` (ver `buscar` em `conteudo/busca.ts`), mas nenhum teste prova isso. Crie um item de teste com um requisito e um caso que o encontre por uma palavra do requisito.
- **Arquivos:** `apps/mobile/src/__tests__/busca.test.ts`.
- **Aceite:** o teste falha se você tirar `...i.requisitos` de `buscar` (teste isso e desfaça) e passa com o código atual.
- **Dificuldade:** iniciante.
- **Antes:** T02.

### ⭐ T04. Teste: o estado vazio mostra o mascote oculto para o leitor de tela
- **Descrição:** renderize `EstadoVazio` e confira que o título e a mensagem aparecem e que o mascote está oculto para o leitor de tela (como no teste do `Mascote` em `componentes.test.tsx`).
- **Arquivos:** `apps/mobile/src/__tests__/componentes.test.tsx` (ou um arquivo novo).
- **Aceite:** teste novo passando.
- **Dificuldade:** iniciante.
- **Antes:** T01.

### ⭐ T05. Mensagem do importador para categoria errada
- **Descrição:** no teste do importador, crie um item com `categoria: enen` (erro de digitação) e confira que a mensagem diz o arquivo, o campo `categoria` e lista as categorias válidas.
- **Arquivos:** `scripts/conteudo/importar.test.mjs`.
- **Aceite:** teste novo passando; a mensagem continua clara para o curador.
- **Dificuldade:** iniciante.
- **Antes:** T01.

### ⭐ T06. Revisão de textos das telas
- **Descrição:** leia todos os textos visíveis em `apps/mobile/src/app/` e `componentes/` e corrija erros de digitação, acentos e inconsistências (ex.: "Salvos" e "Meus salvos"). Não mude regras.
- **Arquivos:** telas e componentes (só textos entre aspas).
- **Aceite:** PR só com textos; testes passando (alguns testes procuram textos exatos: atualize junto e explique no PR).
- **Dificuldade:** iniciante.
- **Antes:** T01.

### ⭐ T07. Teste: todo botão tem rótulo acessível
- **Descrição:** escreva um teste que renderize `Botao`, `Chip`, `BotaoSalvar` (com `DadosProvider`) e `Marcador` e confira que cada um é encontrado pelo papel e pelo nome (`getByRole('button' | 'checkbox', { name })`).
- **Arquivos:** novo `apps/mobile/src/__tests__/acessibilidade.test.tsx`.
- **Aceite:** teste novo passando; se algum componente não tiver rótulo, o PR corrige e explica.
- **Dificuldade:** intermediária.
- **Antes:** T04.

### ⭐ T08. Configurar a verificação automática no GitHub (com o professor)
- **Descrição:** junto com o professor, conferir que o fluxo `.github/workflows/verificacao.yml` roda nos PRs e que a proteção da `main` está ativa, seguindo `docs/CONFIGURAR-GITHUB.md`.
- **Arquivos:** nenhum (ou ajustes no workflow, se falhar).
- **Aceite:** um PR de teste mostra as verificações "Verificação" verdes, e o merge fica bloqueado sem aprovação.
- **Dificuldade:** iniciante.
- **Antes:** T01.

---

## Bloco 1. Painel web do curador, Etapa P1: API e banco (PLANO B2)

Antes do bloco: decisão D3 do PLANO (aproveitar ou não o branch `claude/p1-api-conteudo`). As tarefas supõem "aproveitar o que for revisado".

### T10. Trazer o pacote compartilhado de regras para a main
- **Descrição:** revisar `packages/conteudo` do branch `claude/p1-api-conteudo` (regras do importador extraídas para um pacote) e trazê-lo à `main` por um PR. O importador passa a usar o pacote.
- **Arquivos:** `packages/conteudo/`, `scripts/conteudo/importar.mjs`, `package.json` (workspaces).
- **Aceite:** os testes do importador passam sem mudar nenhuma expectativa; `npm run content` gera o mesmo `gerado.json` de antes (compare os dois).
- **Dificuldade:** intermediária.
- **Antes:** bloco 0; decisão D3.

### T11. Banco local com Docker Compose
- **Descrição:** `docker-compose.yml` na raiz com PostgreSQL, porta só em `127.0.0.1`, senha vinda de `.env`; `.env.example` sem segredo real; scripts `npm run banco` e `npm run banco:parar`.
- **Arquivos:** `docker-compose.yml`, `.env.example`, `.gitignore`, `package.json`, README.
- **Aceite:** no Windows com Docker Desktop, `npm run banco` sobe o banco; `.env` não entra no Git.
- **Dificuldade:** iniciante.
- **Antes:** nada.

### T12. Esquema Prisma e migração inicial
- **Descrição:** revisar o `apps/api/prisma/schema.prisma` do branch da P1 (conteúdo, categoria, curador, sessão, auditoria; estados rascunho, publicado e arquivado) e criar a migração. Script `npm run banco:migrar`.
- **Arquivos:** `apps/api/prisma/`, `apps/api/prisma.config.ts`, `apps/api/package.json`.
- **Aceite:** `npm run banco:migrar` cria as tabelas num banco vazio; nenhum campo de dado de aluno.
- **Dificuldade:** intermediária.
- **Antes:** T11.

### T13. Esqueleto Express em MVC com segurança básica
- **Descrição:** `apps/api/src` com pastas `routes`, `controllers`, `services`, `models`, `middlewares`; formato único de erro; `helmet`, CORS restrito (origens por variável de ambiente), limite de requisições, limite de tamanho do corpo; rota `GET /api/v1/saude`.
- **Arquivos:** `apps/api/src/...`, `apps/api/package.json`.
- **Aceite:** testes (supertest): rota inexistente devolve 404 no formato único; origem não permitida não recebe cabeçalho CORS; `npm run api` sobe o servidor.
- **Dificuldade:** intermediária.
- **Antes:** T12.

### T14. Rotas públicas de leitura
- **Descrição:** `GET /api/v1/conteudos` (só publicados), `GET /api/v1/conteudos/:id` (404 para rascunho e arquivado), `GET /api/v1/catalogos`.
- **Arquivos:** `routes`, `controllers`, `services`, `models` de conteúdo.
- **Aceite:** testes provando que rascunho nunca aparece; validação de parâmetros com mensagem no formato único.
- **Dificuldade:** intermediária.
- **Antes:** T13.

### T15. Sincronização incremental
- **Descrição:** `GET /api/v1/sync?desde=<carimbo>` com `versao_esquema`, `carimbo`, `alterados` e `removidos`.
- **Aceite:** testes: item publicado entra em `alterados`; item arquivado depois do carimbo entra em `removidos`; sem `desde`, devolve tudo.
- **Dificuldade:** avançada.
- **Antes:** T14.

### T16. Senha e comando para criar curador
- **Descrição:** hash de senha com `scrypt` (nativo do Node) ou `argon2`; comando `npm run curador:criar` que pergunta e-mail, nome e senha (sem mostrar a senha na tela). Sem cadastro público.
- **Aceite:** testes de hash e verificação; senha curta recusada; a senha nunca aparece em log.
- **Dificuldade:** intermediária.
- **Antes:** T12.

### T17. Login, sessão e saída
- **Descrição:** login com cookie de sessão (proposta no PLANO B2.2); expiração; "sair" e "sair de todas"; limite de tentativas por conta e por IP; mensagem única "E-mail ou senha incorretos."
- **Aceite:** testes: rota de curador sem login responde 401; e-mail inexistente e senha errada dão a mesma resposta; bloqueio após 5 falhas; "sair de todas" invalida as outras sessões.
- **Dificuldade:** avançada.
- **Antes:** T13, T16.

### T18. Criar e editar conteúdo (curador)
- **Descrição:** `POST` e `PUT` de conteúdo usando as regras do pacote compartilhado (T10); auditoria de cada mudança.
- **Aceite:** testes: item inválido devolve 422 com erros por campo; edição registrada na auditoria.
- **Dificuldade:** avançada.
- **Antes:** T10, T17.

### T19. Publicar, renovar verificação e arquivar
- **Descrição:** regras de publicação (fonte e verificação dentro da validade; marca `[CONFIRMAR NA FONTE]` bloqueia); renovar verificação define a data de hoje (Fortaleza) e o curador; arquivar tira o item das rotas públicas.
- **Aceite:** testes de cada regra, inclusive "vencido nunca sai como aberto" e "marca pendente não publica".
- **Dificuldade:** avançada.
- **Antes:** T18.

### T20. Fila de revisão e consulta de auditoria
- **Descrição:** `GET` da fila (vencidos e a vencer, por urgência) e da auditoria (por item).
- **Aceite:** testes com itens vencidos, a vencer e em dia.
- **Dificuldade:** intermediária.
- **Antes:** T19.

### T21. Carga inicial e exportação
- **Descrição:** `npm run banco:carga` lê `content/` (com o pacote compartilhado) e grava no banco; `npm run banco:exportar` grava o banco de volta em arquivos que o importador aceita.
- **Aceite:** exportar logo depois de carregar gera arquivos que passam no importador e trazem os mesmos dados.
- **Dificuldade:** intermediária.
- **Antes:** T18.

### T22. docs/API.md e docs/HOSPEDAGEM.md
- **Descrição:** documentar todas as rotas (exemplos de pedido e resposta, erros) e o que seria preciso para hospedar (domínio, HTTPS, cópia de segurança, monitoramento), **sem preços**.
- **Aceite:** revisão do professor.
- **Dificuldade:** iniciante.
- **Antes:** T20, T21.

---

## Bloco 2. Etapa P2: painel web (PLANO B2)

### T30. Escolha de tecnologia e esqueleto do painel
- **Descrição:** propor a tecnologia (preferência do responsável: React + Vite + TypeScript), com justificativa e licenças; criar `apps/painel` e `npm run painel`.
- **Aceite:** aprovação do professor; nenhum código do painel entra no app.
- **Dificuldade:** intermediária.
- **Antes:** bloco 1.

### T31. Tela de login
- **Dificuldade:** intermediária. **Antes:** T30, T17.
- **Aceite:** navegável por teclado; mensagem de erro anunciada; contraste ok.

### T32. Visão geral por categoria e estado, e fila por urgência
- **Dificuldade:** intermediária. **Antes:** T31, T20.

### T33. Lista com busca e filtros
- **Dificuldade:** intermediária. **Antes:** T31.

### T34. Formulário de criar e editar por tipo
- **Descrição:** validação na hora, ajuda nos campos.
- **Dificuldade:** avançada. **Antes:** T33, T18.

### T35. Pré-visualização "como aparece no app"
- **Dificuldade:** intermediária. **Antes:** T34.

### T36. Botões "Abrir fonte", "Confirmei na fonte hoje" (bloqueado com marca pendente), publicar e arquivar com confirmação
- **Dificuldade:** intermediária. **Antes:** T34, T19.

### T37. Histórico de alterações do item
- **Dificuldade:** iniciante. **Antes:** T20, T33.

### T38. Testes dos fluxos e roteiro manual de 15 minutos (notebook e celular)
- **Dificuldade:** intermediária. **Antes:** T31 a T37.

---

## Bloco 3. Etapa P3: app lendo da API (PLANO B2)

### T40. Endereço da API por configuração e versão de esquema
- **Descrição:** variável de ambiente do Expo para o endereço da API; aviso claro quando a versão de esquema for incompatível. README: celular e computador na mesma rede e o app apontando para o **IP do computador**, não `localhost`.
- **Dificuldade:** intermediária. **Antes:** bloco 1.

### T41. Sincronização e cache no aparelho
- **Descrição:** o app continua com o pacote embutido; havendo conexão, sincroniza e guarda; sem conexão ou servidor fora, mostra o último conteúdo e a data da última atualização.
- **Aceite:** testes: primeira abertura sem rede, sincronização, item removido, servidor fora do ar. Salvos, agenda e objetivos continuam só no aparelho.
- **Dificuldade:** avançada. **Antes:** T40, T15.

---

## Blocos seguintes (detalhar quando chegar a hora)

- **Rascunhos de conteúdo (PLANO B3):** aguardam o texto do pedido do responsável (pergunta D1).
- **Notificação local (PLANO B4):** quebrar em tarefas depois de confirmar o funcionamento no Expo Go.
- **Conta de estudante (PLANO B5):** só depois da revisão jurídica.
- **Oportunidades reais e mapa (PLANO B6):** dependem de fonte de dados e provedor aprovados.
