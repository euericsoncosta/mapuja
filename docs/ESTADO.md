# Mapuja: estado do projeto

Fonte única de verdade. Atualizado ao fim de cada fase. Última atualização: 2026-11-30.

## Fase atual
**Fase 2 (conteúdo) validada em Android real em 30/11/2026.** Fase 3 (planejamento local) liberada.

## Pronto
- Fase 0 e Fase 1 (base) mescladas na `main`.
- Fase 2:
  - Primeiro acesso em 2 passos (etapa e interesses), só no aparelho, com "Pular"; editável no Perfil
  - Início: saudação, busca, destaques, prazos próximos, bloco "Para descobrir"
  - Explorar: 7 categorias, filtros (categoria, etapa, situação), busca sem acento, ordem por interesse sem esconder itens
  - Detalhe: selos, explicação, etapas, requisitos, datas, fonte com link, última verificação
  - Estados reais: carregando e erro (preferências), vazio (busca, destaques, prazos), erro (item não encontrado), sem conexão (Início e fonte no detalhe)
  - 14 itens EXEMPLO (2 por categoria); `docs/GUIA-CURADOR.md` com campos por tipo, validade sugerida e ordem dos itens reais
- `npm run test` e `npm run typecheck` passando, inclusive em clone limpo com `core.autocrlf=true`

## Validado em Android real
- **Fase 1, em 30/11/2026**, pelo responsável, no Expo Go, seguindo `docs/TESTES-FASE-1.md`. Comandos de PowerShell do README funcionaram no Windows.
- **Fase 2, em 30/11/2026**, pelo responsável, no Expo Go, seguindo `docs/TESTES-FASE-2.md` (commit testado `2184309`).
- P12 vista no aparelho junto com a Fase 2 (selos "Data a confirmar" e "Aguardando verificação" em desenvolvimento).

## NÃO validado
- **Ocultar "aguardando verificação" em release: SEM validação em aparelho**, porque ainda não existe build de release (só teste automático).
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
8. Sem mapa, push, API do governo ou área administrativa nas primeiras fases.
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
22. Tags: `fase-1-validada` no commit `08469c0`.

## Perguntas abertas
- Nenhuma.

## Fases
0 plano (aprovada) · 1 base (validada em Android) · 2 conteúdo (validada em Android) · 3 planejamento local · 4 API e conta · 5 dados reais e mapa
