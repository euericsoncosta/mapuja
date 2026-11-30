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

### T09. Rótulo da categoria: "SISU, Prouni e FIES" (decisão D10)
- **Descrição:** trocar só o **nome visível** da categoria `sisu-prouni` em `content/categorias.yaml` para "SISU, Prouni e FIES". O identificador `sisu-prouni` **não muda**, para não quebrar itens salvos nem filtros. Conferir onde o nome aparece: grade de categorias do Explorar, nome da categoria nos cartões e título da tela de detalhe.
- **Arquivos:** `content/categorias.yaml`; testes que citem o nome da categoria, se houver.
- **Aceite:**
  - o rótulo cabe nos chips e na grade do Explorar com **fonte a 150%** (conferido em Android real), sem texto cortado e **sem rolagem horizontal**;
  - os testes de busca continuam passando (`npm run test`), e a busca por "fies" encontra itens da categoria pelo nome dela;
  - o `id` continua `sisu-prouni`.
- **Dificuldade:** iniciante.
- **Antes:** T01.

---

## Bloco 1. Painel web do curador, Etapa P1: API e banco (PLANO B2)

**Decisão D3: APROVEITAR** o branch `claude/p1-api-conteudo`. Ele fica preservado e a equipe continua a partir dele. O que existe, o que falta e o que nunca foi testado está no PLANO, seção B2.3.

### T10. Atualizar o branch da P1 e abrir PR só do pacote de regras
- **Descrição:**
  1. Crie `tarefa/T10-pacote-conteudo` a partir de `claude/p1-api-conteudo`.
  2. Traga a `main` atualizada para ele (`git merge main`).
  3. Revise o esquema Prisma e a migração inicial, anotando dúvidas no PR.
  4. Abra um PR **só do pacote `packages/conteudo`** e da troca do importador para usá-lo: pequeno e **separado** do resto da API. Para isso, deixe fora do PR `apps/api` (o esquema e as dependências da API entram nas tarefas seguintes).
- **Arquivos:** `packages/conteudo/`, `scripts/conteudo/importar.mjs`, `package.json` (workspaces), `package-lock.json`.
- **Aceite:**
  - os testes do importador passam **sem mudar nenhuma expectativa**;
  - `npm run content` gera o mesmo `gerado.json` de antes (compare os dois arquivos);
  - **testes novos** para as funções do pacote que nunca foram testadas (`situacaoPrazo`, `diasParaVencer`, `camposComMarcaPendente`, `motivosParaNaoPublicar`);
  - as anotações da revisão do esquema estão no PR.
- **Dificuldade:** intermediária.
- **Antes:** bloco 0.

### T10b. Uma só fonte das regras de selo e situação (app, importador e API)
- **Descrição:** fazer o app (`apps/mobile/src/conteudo/situacao.ts`) usar o pacote `@mapuja/conteudo` em vez da própria cópia das regras. Confira que o Metro (empacotador do Expo) e o Jest resolvem o pacote do workspace, e escreva um teste que **falhe se importador, app e API divergirem**: a mesma tabela de casos (EXEMPLO, aguardando, vencido, verificado, data a confirmar, aberto, em breve, encerrado; viradas de dia em Fortaleza) passa pelas funções de todos.
- **Arquivos:** `apps/mobile/src/conteudo/situacao.ts`, `packages/conteudo/src/situacao.mjs`, `apps/mobile/package.json`, novos testes.
- **Aceite:**
  - não existe mais uma segunda implementação das regras de selo e situação no app;
  - o teste de equivalência passa e **falha** se você mudar uma regra num lugar só (mostre isso no PR);
  - `npm run test` e `npm run typecheck` passam;
  - o app abre no Expo Go com os mesmos selos de antes (roteiro A da Fase 3).
- **Dificuldade:** **avançada**. **Revisão obrigatória do responsável.**
- **Antes:** T10. **Vem antes das rotas** (T14 em diante).

### T11. Banco local com Docker Compose
- **Descrição:** `docker-compose.yml` na raiz com PostgreSQL, porta só em `127.0.0.1`, senha vinda de `.env`; `.env.example` sem segredo real; scripts `npm run banco` e `npm run banco:parar`.
- **Arquivos:** `docker-compose.yml`, `.env.example`, `.gitignore`, `package.json`, README.
- **Aceite:** no Windows com Docker Desktop, `npm run banco` sobe o banco; `.env` não entra no Git.
- **Dificuldade:** iniciante.
- **Antes:** nada.

### T12. Esquema Prisma e migração inicial
- **Descrição:** trazer para a `main` o `apps/api/prisma/schema.prisma` e a migração do branch da P1 (revisados na T10), com o script `npm run banco:migrar`.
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
- **Antes:** T13, T10b.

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
- **Descrição:** `POST` e `PUT` de conteúdo usando as regras do pacote compartilhado (T10, T10b); auditoria de cada mudança.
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

## Bloco 4. Rascunhos de conteúdo para verificação do curador (PLANO B3, depois da P2)

Regras e texto integral: PLANO, B3.1. Decisões que valem para o bloco: **D10** (FIES entra em `sisu-prouni`, rótulo "SISU, Prouni e FIES") e **D11** (rascunho de evento: "aguardando verificação", sem data e sem o campo `data_a_confirmar`).

### T50. Marca com descrição e bloqueio de verificado com marca
- **Descrição:** aceitar `[CONFIRMAR NA FONTE: o que conferir]` além da forma curta; o importador e a API **recusam** item com `verificado_em` preenchido que ainda tenha a marca.
- **Arquivos:** `packages/conteudo/`, testes do importador e da API.
- **Aceite:** testes para as duas formas da marca, com e sem `verificado_em`.
- **Dificuldade:** intermediária. **Antes:** T10, T19.

### T51. Lista "PARA O CURADOR CONFERIR" que o app não mostra
- **Descrição:** definir o formato (sugestão: comentário HTML `<!-- PARA O CURADOR CONFERIR ... -->` no topo do corpo) e fazer o importador e a API retirarem esse comentário antes de entregar ao app.
- **Aceite:** teste provando que o comentário nunca chega ao `gerado.json` nem às rotas públicas.
- **Dificuldade:** intermediária. **Antes:** T50.

### T52. Regra P13 e rascunho sem "data a confirmar" (D11)
- **Descrição:**
  - trocar o teste "todo item é EXEMPLO" por "item real só com rastreabilidade completa e verificação dentro da validade" (P13);
  - D11: **não mudar** a regra P12. Escrever um teste que prove que o importador recusa `data_a_confirmar: true` em item sem `verificado_em`, e aceita evento "aguardando verificação" sem data e sem esse campo.
- **Aceite:** testes das regras; nenhum item aguardando aparece em release (o teste existente continua passando).
- **Dificuldade:** intermediária. **Antes:** T50.

### T53. Comando de pendências do curador
- **Descrição:** `npm run content:pendencias` lista, por arquivo, os itens aguardando verificação e todas as marcas `[CONFIRMAR NA FONTE]` (com a descrição). Se a API já existir, o painel mostra a mesma lista.
- **Aceite:** teste com arquivos de exemplo; saída clara no PowerShell.
- **Dificuldade:** iniciante. **Antes:** T50.

### T54. GUIA-CURADOR com o fluxo de verificação
- **Descrição:** documentar o fluxo: ler, abrir a fonte, corrigir, apagar as marcas, preencher `verificado_em`, importar (ou publicar no painel), conferir no celular.
- **Aceite:** o responsável segue o guia com um rascunho e consegue publicar.
- **Dificuldade:** iniciante. **Antes:** T53.

### T55 a T61. Rascunhos dos guias (um por tarefa)
Um PR por guia, cada um seguindo **todas** as regras do B3.1: sem `verificado_em`; nenhuma data, taxa, nota de corte, número de vagas, percentual ou regra de edição escrita de memória (usar a marca); `fonte_url` só com o portal que se acredita oficial, marcado "a confirmar pelo curador"; lista "PARA O CURADOR CONFERIR" no topo; etapas numeradas e requisitos; linguagem simples.

| Tarefa | Guia |
|---|---|
| T55 | ENEM: o que é e como se inscrever |
| T56 | SISU |
| T57 | Prouni |
| T58 | FIES (categoria `sisu-prouni`, conforme D10) |
| T59 | Vestibular da UECE |
| T60 | Olimpíadas científicas (guia geral) |
| T61 | Estágio para estudante de curso técnico |

- **Aceite de cada uma:** importador aceita; o item aparece só em desenvolvimento, como "Aguardando verificação"; o comando da T53 lista as marcas; um colega revisou se sobrou algum dado escrito de memória sem marca.
- **Dificuldade:** iniciante (redação), com revisão cuidadosa. **Antes:** T51, T52; para a T56 a T58, também a T09.

### T62. Eventos de inscrição só como estrutura (D11)
- **Descrição:** eventos de inscrição do ENEM, SISU, Prouni e UECE como **"aguardando verificação"**: sem `verificado_em`, **sem nenhuma data** e **sem o campo `data_a_confirmar`**. Quem define a data, ou marca "data a confirmar", é o curador, ao verificar.
- **Aceite:** o importador aceita; nenhum dos campos `inscricao_inicio`, `inscricao_fim`, `data_a_confirmar` ou `verificado_em` no arquivo; o item só aparece em desenvolvimento.
- **Dificuldade:** iniciante. **Antes:** T52.

### T63. Modelos de estágio, curso e faculdade
- **Descrição:** não criar vaga, curso recomendado nem faculdade (escolha do curador); deixar só os modelos em `content/_modelos/`, cada um com um exemplo marcado EXEMPLO.
- **Dificuldade:** iniciante. **Antes:** T52.

### T64. ESTADO com a contagem de itens aguardando verificação
- **Descrição:** o `docs/ESTADO.md` informa quantos itens aguardam verificação (de preferência pela saída do comando da T53).
- **Dificuldade:** iniciante. **Antes:** T55 a T62.

## Blocos seguintes (detalhar quando chegar a hora)

- **Notificação local (PLANO B4):** quebrar em tarefas depois de confirmar o funcionamento no Expo Go.
- **Conta de estudante (PLANO B5):** só depois da revisão jurídica.
- **Oportunidades reais e mapa (PLANO B6):** dependem de fonte de dados e provedor aprovados.
