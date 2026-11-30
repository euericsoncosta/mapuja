# Mapuja: estado do projeto

Fonte única de verdade. Atualizado ao fim de cada fase. Última atualização: 2026-11-30.

## Fase atual
**Fase 0 (plano) concluída, aguardando sua revisão.** Fase 1 não começa sem sua liberação.

## Pronto
- `.gitattributes` (`* text=auto eol=lf`)
- `docs/ESTADO.md` (este arquivo)
- `docs/PLANO.md`: telas, modelo de conteúdo, tokens visuais (estimados) com tabela de contraste, riscos, perguntas

## Validado em Android real
- Nada. Não há código ainda.

## NÃO validado
- Cores e medidas: estimadas das imagens, aguardando arquivos-fonte.
- Contraste: calculado sobre valores estimados.
- Versão do Expo SDK a usar: definida na Fase 1 conforme o Expo Go da Play Store.

## Decisões fechadas (resumo; texto integral no prompt inicial)
1. Monorepo: `apps/mobile` (Expo, TypeScript, Expo Router) e `apps/api` (Express MVC, Prisma, PostgreSQL, Docker Compose). API só na Fase 4.
2. Conta opcional; todo conteúdo funciona sem login e offline.
3. Menores: sem nome completo, CPF, endereço ou localização precisa. Nenhum campo pessoal antes da revisão jurídica.
4. Conteúdo em `content/` (Markdown + YAML) com `fonte_url`, `verificado_em`, `validade_dias`. Não verificado = EXEMPLO. Vencido nunca aparece aberto. Curador: você.
5. 4 abas (Início, Explorar, Agenda, Perfil), busca no topo, Salvos em até 2 toques, sem menu lateral.
6. Acessibilidade: 4,5:1 e 3:1 com teste automático, fonte 150%, TalkBack, 48 dp, sem rolagem horizontal.
7. Sem mapa, push, API do governo ou área administrativa nas primeiras fases.
8. Tema único Mapuja. Texto branco sobre laranja proibido. Mascote só como espaço reservado. Fonte do sistema.

## Perguntas abertas (detalhes e recomendações em `docs/PLANO.md`, seção 7)
- P1 Criar branch `main` como base dos PRs
- P2 Contorno marinho no botão laranja
- P3 "Meus interesses" local na Fase 2
- P4 Salvar local já na Fase 2
- P5 Saudação "Olá!" sem nome
- P6 Juntar Cursos e Faculdades
- P7 Fuso America/Fortaleza
- P8 Prazo dos arquivos-fonte

## Fases
0 plano (concluída) · 1 base · 2 conteúdo · 3 planejamento local · 4 API e conta · 5 dados reais e mapa
