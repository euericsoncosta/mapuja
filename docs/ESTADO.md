# Mapuja: estado do projeto

Fonte única de verdade. Atualizado ao fim de cada fase. Última atualização: 2026-11-30.

## Fase atual
**Fase 3 (planejamento local) validada em Android real em 30/11/2026.** Em andamento: Etapa P1 do painel web do curador (API de conteúdo e banco).

## Pronto
- Fases 0, 1 e 2 mescladas na `main`.
- Fase 3 (tudo só no aparelho):
  - Dados locais em esquema versionado (v2) com migração da v1 da Fase 2, cópia de segurança de dado ilegível e proteção contra versão mais nova
  - Salvos (detalhe e cartões; lista a 2 toques pelo Explorar e pelo Perfil; remover com confirmação; aviso de item que sumiu)
  - Agenda: mês e dia; criar, editar, excluir (com confirmação) e concluir; 5 tipos; prazos de salvos separados dos compromissos
  - Sugestão de compromisso só como rascunho, criada após confirmação; sem data de EXEMPLO, "data a confirmar", não verificado, vencido ou encerrado
  - Objetivos com passos e progresso pelos passos
  - Lembrete visual: "Na sua agenda" na Início
  - "Apagar meus dados deste aparelho" no Perfil
  - Mascote nos estados vazios
- Correção: uma única cópia do React (19.3.0), fixada na raiz; teste automático falha se houver duas
- `npm run test` e `npm run typecheck` passando, inclusive em clone limpo com `core.autocrlf=true`

## Validado em Android real
- **Fase 1, em 30/11/2026** (`docs/TESTES-FASE-1.md`). Comandos de PowerShell do README funcionaram no Windows.
- **Fase 2, em 30/11/2026** (`docs/TESTES-FASE-2.md`, commit testado `2184309`). P12 vista no aparelho junto com a Fase 2.
- **Fase 3, em 30/11/2026** (`docs/TESTES-FASE-3.md`: passagem das escolhas da Fase 2, bloco A de regressão e bloco B; commit testado `2a9a6d1`).
- **Correção do React duplicado validada em aparelho** junto com a Fase 3 (regressão das Fases 1 e 2 sem problemas).

## NÃO validado
- **Rascunho de compromisso com data real**: depende de item real; só teste automático.
- **Ocultar "aguardando verificação" em release: SEM validação em aparelho**, porque ainda não existe build de release.
- **Notificação local**: não implementada (P15: fica para uma fase própria).
- Medidas (raios, espaçamentos, alturas): ainda ESTIMADAS.
- Mascote: **provisório**. A origem das imagens de referência precisa ser confirmada com a equipe **antes de qualquer publicação em loja**.
- Fonte: **ainda não definida**. Fonte do sistema; Outfit é candidata.

## Decisões fechadas
1. Monorepo: `apps/mobile` (Expo, TypeScript, Expo Router) e `apps/api` (Express MVC, Prisma, PostgreSQL, Docker Compose). API só na Fase 4.
2. Conta opcional; todo conteúdo funciona sem login e offline.
3. Menores: sem nome completo, CPF, endereço ou localização precisa. Nenhum campo pessoal antes da revisão jurídica.
4. Conteúdo em `content/` com fonte, `origem_referencia`, `verificado_em`, `responsavel_cadastro`, `validade_dias`. Não verificado = EXEMPLO. EXEMPLO ou vencido nunca aparece aberto. O assistente não escreve nem pesquisa dado real.
5. Estágios cadastrados pelo curador (sem fonte oficial automática). Curador provisório: o responsável pelo projeto.
6. 4 abas (Início, Explorar, Agenda, Perfil), busca no topo, Salvos em até 2 toques, sem menu lateral.
7. Acessibilidade: 4,5:1 e 3:1 com teste automático, fonte 150%, TalkBack, 48 dp, sem rolagem horizontal.
8. Sem mapa, push e API do governo nas primeiras fases (decisão 7 do prompt inicial). **Alterada pelo responsável em 30/11/2026:** a parte "sem área administrativa" caiu; o painel web do curador foi antecipado. Ele **não cria nenhum dado de aluno** e entra depois do merge da Fase 3, em etapas P1 (API e banco), P2 (painel) e P3 (app lendo da API).
9. Tema único com as cores medidas nas imagens como tokens oficiais; desvios D1 a D6 aprovados. Texto sobre laranja sempre marinho; botão laranja com contorno marinho de 1 dp.
10. Fase 2 inclui "Meus interesses" (só no aparelho, sem dado pessoal) e Salvar funcionando localmente. Botão sem função não entra.
11. Saudação "Olá!" fixa.
12. Fuso America/Fortaleza; prazos com fuso explícito, exibidos no formato brasileiro.
13. Cursos e Faculdades são duas categorias separadas.
14. Uso do logo e do mascote autorizado pelo professor Ericson, responsável pelo projeto, em 30/11/2026.
15. Mascote aprovado como provisório: oculto para leitor de tela, nunca único portador de informação.
16. Logo = mascote + a palavra "Mapuja" em texto.
17. Fonte do sistema na Fase 1; nenhum arquivo de fonte no repositório.
18. P12: "Aguardando verificação" só em desenvolvimento, oculto em release; "Data a confirmar" para item verificado sem data oficial, nunca aberto.
19. Interesses e etapa só ordenam, nunca escondem conteúdo. Botão Salvar só na Fase 3.
20. P13: no PR do primeiro item real, a regra de teste "todo item é EXEMPLO" vira "item real só com rastreabilidade completa e verificação dentro da validade".
21. P14: datas dos itens EXEMPLO ficam no ano 2099.
22. Tags: `fase-1-validada` no commit `08469c0`; `fase-2-validada` no commit `2184309` (criadas pelo responsável).
23. Uma única cópia do React fixada na raiz (`overrides`), com teste automático.
24. P15: notificação do sistema fica para uma fase própria: local, opcional por compromisso, desligada por padrão, texto genérico na tela bloqueada. Comportamento no Expo Go "a confirmar".

## Perguntas abertas
- Nenhuma.

## Fases
0 plano (aprovada) · 1 base (validada em Android) · 2 conteúdo (validada em Android) · 3 planejamento local (validada em Android) · P1–P3 painel do curador (P1 em andamento) · 4 API e conta · 5 dados reais e mapa
