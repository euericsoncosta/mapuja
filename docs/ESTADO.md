# Mapuja: estado do projeto

Fonte única de verdade. Atualizado ao fim de cada fase. Última atualização: 2026-11-30.

## Fase atual
**Fase 0 (plano) aprovada em 30/11/2026.** Fase 1 (base) liberada.

## Pronto
- `docs/PLANO.md`: telas, modelo de conteúdo com rastreabilidade, tokens de cor oficiais (medidos nas imagens), desvios D1 a D6 aprovados, mascote, tipografia, riscos
- `docs/referencia/`: as 2 imagens de referência
- `design/mascote/`: mascote em SVG e PNG 1x/2x/3x, **provisório** (vetorizado da imagem), base com corte reto
- `design/brasoes/`: brasões dos cursos (Enfermagem, Finanças, Informática, Segurança do Trabalho, Agronegócio, Eletrotécnica), versão 2: completo (com faixa) e só escudo, em SVG e PNG 1x/2x/3x, **propostos**, aguardando aprovação (PLANO 3.6). Também versão monocromática estilo bordado, sem louros, em `design/brasoes/monocromatico/`; PDFs A4 para impressão (com e sem nome) em `design/brasoes/impressao/`; falta escolher o estilo oficial

## Validado em Android real
- Nada. Não há código ainda.

## NÃO validado
- Medidas (raios, espaçamentos, alturas): ainda ESTIMADAS.
- Mascote: **provisório**. A origem das imagens de referência precisa ser confirmada com a equipe **antes de qualquer publicação em loja**.
- Fonte: **ainda não definida**. Fonte do sistema na Fase 1; Outfit é candidata.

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

## Perguntas abertas
- Nenhuma.

## Fases
0 plano (aprovada) · 1 base (liberada) · 2 conteúdo · 3 planejamento local · 4 API e conta · 5 dados reais e mapa
