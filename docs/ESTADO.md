# Mapuja: estado do projeto

Fonte única de verdade. Atualizado ao fim de cada fase. Última atualização: 2026-11-30.

## Fase atual
**Fase 0 (plano) revisada e ajustada; PR aberto para `main`, aguardando seu merge.** A Fase 1 só começa depois do merge.

## Pronto
- `main` com só o `.gitattributes` (`* text=auto eol=lf`)
- `docs/ESTADO.md` (este arquivo)
- `docs/PLANO.md`: telas, modelo de conteúdo com rastreabilidade, cores EXTRAÍDAS DA IMAGEM com contraste recalculado, desvios do design (D1 a D6), mascote, tipografia, riscos, perguntas
- `docs/referencia/`: as 2 imagens de referência
- `design/mascote/`: mascote em SVG e PNG 1x/2x/3x, **PROVISÓRIO: vetorizado da imagem**
- `docs/comparacao-mascote-logo.png`: original x recriado

## Validado em Android real
- Nada. Não há código ainda.

## NÃO validado
- Cores: extraídas dos pixels das imagens, não dos originais da equipe. Medidas ainda ESTIMADAS.
- Mascote vetorizado: aguardando sua aprovação (P11).
- Fonte das imagens: não identificada com segurança; fonte do sistema (P10).
- Versão do Expo SDK: definida na Fase 1 conforme o Expo Go da Play Store.

## Decisões fechadas (texto integral no prompt inicial e no PLANO)
1. Monorepo: `apps/mobile` (Expo, TypeScript, Expo Router) e `apps/api` (Express MVC, Prisma, PostgreSQL, Docker Compose). API só na Fase 4.
2. Conta opcional; todo conteúdo funciona sem login e offline.
3. Menores: sem nome completo, CPF, endereço ou localização precisa. Nenhum campo pessoal antes da revisão jurídica.
4. Conteúdo em `content/` com fonte, `origem_referencia`, `verificado_em`, `responsavel_cadastro`, `validade_dias`. Não verificado = EXEMPLO. EXEMPLO ou vencido nunca aparece aberto. O assistente não escreve nem pesquisa dado real.
5. Estágios cadastrados pelo curador (sem fonte oficial automática). Curador provisório: você.
6. 4 abas (Início, Explorar, Agenda, Perfil), busca no topo, Salvos em até 2 toques, sem menu lateral.
7. Acessibilidade: 4,5:1 e 3:1 com teste automático, fonte 150%, TalkBack, 48 dp, sem rolagem horizontal.
8. Sem mapa, push, API do governo ou área administrativa nas primeiras fases.
9. Tema único. Texto sobre laranja sempre marinho; botão laranja com contorno marinho de 1 dp. Fonte do sistema até decisão.
13. Cursos e Faculdades são duas categorias separadas.
14. Uso do logo e do mascote autorizado pelo professor Ericson, responsável pelo projeto, em 30/11/2026.
10. Fase 2 inclui "Meus interesses" (só no aparelho, sem dado pessoal) e Salvar funcionando localmente. Botão sem função não entra.
11. Saudação "Olá!" fixa.
12. Fuso America/Fortaleza; prazos com fuso explícito, exibidos no formato brasileiro.

## Perguntas abertas (detalhes em `docs/PLANO.md`, seção 7.2)
- P10 Fonte: sistema ou Outfit (parecida, não idêntica)
- P11 Aprovar o mascote vetorizado

## Fases
0 plano (em revisão) · 1 base · 2 conteúdo · 3 planejamento local · 4 API e conta · 5 dados reais e mapa
