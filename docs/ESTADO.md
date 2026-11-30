# Mapuja: estado do projeto

Fonte única de verdade, em no máximo 1 página. Atualizado ao fim de cada tarefa que muda o que está pronto ou validado. Última atualização: 2026-11-30.

## Fase atual
**Fases 0 a 3 integradas na `main`. Projeto passado para a equipe de alunos do curso técnico**, sob orientação do professor responsável. Próximo passo: boas primeiras tarefas (`docs/TAREFAS.md`), depois o painel web do curador (`docs/PLANO.md`, B2).

## Pronto (na `main`)
- App Android (Expo SDK 58, TypeScript, Expo Router), offline e sem login: tema único com contraste testado; 4 abas; primeiro acesso (etapa e interesses); Início; Explorar com filtros e busca sem acento; detalhe com selos; salvos; agenda; sugestão de compromisso; objetivos; "Apagar meus dados".
- Dados do estudante só no aparelho, em esquema versionado (v2) com migração testada.
- Conteúdo em `content/` (14 itens, **todos EXEMPLO**), importador com validação.
- `npm run test` e `npm run typecheck` passando, verificados no GitHub em Windows e Linux. A verificação inclui o passo "Arquivos proibidos no Git" (repositório público).
- Conteúdo aguardando verificação: **0 itens** (todo o conteúdo é EXEMPLO).
- Documentação da equipe: `GUIA-DA-EQUIPE`, `TAREFAS`, `PROMPT-BASE`, `CONFIGURAR-GITHUB`, `CONTRIBUTING`; modelos de PR e issue; verificação automática (`.github/workflows/verificacao.yml`).

## Validado em Android real (pelo responsável, no Expo Go)
| Fase | Data | Commit testado | Tag |
|---|---|---|---|
| 1. Base | 30/11/2026 | `08469c0` | `fase-1-validada` (pendente) |
| 2. Conteúdo (com P12 vista no aparelho) | 30/11/2026 | `2184309` | `fase-2-validada` (criada) |
| 3. Planejamento local (com regressão das Fases 1 e 2 e correção do React duplicado) | 30/11/2026 | `2a9a6d1` | `fase-3-validada` (pendente) |

Comandos de PowerShell do README funcionaram no Windows.

## NÃO validado em aparelho
- Ocultar "aguardando verificação" em **build de release** (não existe build de release).
- Rascunho de compromisso com **data real** (depende de item real).
- Notificação local (não implementada).
- Medidas visuais (raios, espaçamentos, alturas): ainda ESTIMADAS.
- Mascote **provisório**: confirmar a origem das imagens com a equipe de design antes de qualquer loja. Fonte ainda não definida (sistema; Outfit candidata).

## Trabalho iniciado e não integrado
- Branch `claude/p1-api-conteudo`, rascunho da Etapa P1. **Decisão D3: aproveitar.** A equipe continua a partir dele: primeiro a T10 (PR só de `packages/conteudo`), depois a T10b (uma fonte das regras de selo, revisão obrigatória do responsável). O que existe e o que nunca foi testado: PLANO, B2.3.

## Decisões fechadas
Lista completa: `docs/PLANO.md`, Parte C. Em 30/11/2026 o responsável alterou a decisão "sem área administrativa nas primeiras fases": o painel web do curador foi antecipado e **não cria nenhum dado de aluno**. Também em 30/11/2026:
- D3: aproveitar o branch da P1.
- Texto dos rascunhos de conteúdo (PLANO B3.1).
- D10: o FIES entra em `sisu-prouni`, com o rótulo "SISU, Prouni e FIES" (tarefa T09).
- D11: a regra P12 prevalece. Rascunho de evento entra sem data e sem `data_a_confirmar`.

## Perguntas abertas
`docs/PLANO.md`, Parte D. A mais urgente é a **D2**: em 30/11/2026, depois do aviso de troca, o branch padrão do GitHub **ainda era `claude/compassionate-knuth-ol57yc`** (clone sem `-b` e API). D1, D3, D10 e D11 foram decididas em 30/11/2026.

## Fases
0 plano · 1 base ✔ · 2 conteúdo ✔ · 3 planejamento local ✔ (✔ = validada em Android) · B1 primeiras tarefas · B2 painel do curador (P1, P2, P3) · B3 rascunhos (depois da P2) · B4 notificação · B5 conta (após revisão jurídica) · B6 oportunidades e mapa
