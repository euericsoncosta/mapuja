# Mapuja: plano (Fase 0)

Documento de planejamento. O estado do projeto fica só em `docs/ESTADO.md`.

Jornada: DESCOBRIR > ENTENDER > ESCOLHER > PLANEJAR.
Público: ensino fundamental, ensino médio e jovem adulto.
Nome de trabalho: Mapuja. Sem identificador de pacote fixo e sem nome em loja até eu confirmar direitos.

---

## 1. Telas

### 1.1 Das imagens de referência para o app

As imagens mostram 15 telas. Nem todas entram, porque as decisões fechadas tiram conta, mapa, menu lateral e push das primeiras fases.

| Tela na imagem | Destino | Fase |
|---|---|---|
| Login | Fica para depois (conta opcional) | 4 |
| Cadastro 1/3 (nome completo, e-mail, senha) | Refeita: **apelido** no lugar de nome completo | 4 |
| Cadastro 2/3 (idade, instituição, curso) | Refeita: só **ano de nascimento**; instituição e curso dependem da revisão jurídica | 4 |
| Cadastro 3/3 (interesses) | Vira "Meus interesses", opcional, guardado só no aparelho, sem conta, sem idade nem outro dado pessoal | 2 |
| Tela inicial | Aba **Início** | 2 |
| Menu lateral | **Removido.** Itens vão para Explorar e Perfil | — |
| Mapa | **Removido** das primeiras fases | 5 |
| Detalhes (vaga) | **Detalhe do item**, sem mapa e sem distância, com selo de verificação | 2 |
| Central de Conhecimentos | Dentro da aba **Explorar** | 2 |
| Planejamento (Agenda / Objetivos) | Aba **Agenda** | 3 |
| Perfil | Aba **Perfil**, sem conta: Salvos, Interesses, Fontes, Sobre | 2 |
| Notificações | **Removido** (sem push). Avisos aparecem dentro da Agenda | 3 |

Erros de texto das imagens a corrigir:
- "Seu futuro conectdo às oportunidades." vira "Seu futuro conectado às oportunidades."
- "Quais sao seus interesses?" vira "Quais são seus interesses?"

Textos da imagem que **não** serão usados porque são dados não verificados: "Olimpíada Brasileira de Programação, inscrições até 15/12", "UECE divulga calendário do SISU 2026", "Estágio em Desenvolvimento de Software, Multintegrada Tecnologia", "1,2 km". Servem só como referência visual.

### 1.2 Navegação

- 4 abas com ícone e rótulo sempre visível: **Início, Explorar, Agenda, Perfil**.
- Busca no topo de Início e Explorar (mesmo componente, abre a tela de Busca).
- **Salvos em 2 toques:** aba Perfil > Salvos. Todo item tem botão "Salvar" no detalhe.
- Sem menu lateral, sem gaveta, sem rolagem horizontal (as categorias da imagem viram grade que quebra linha).
- Botão "Voltar" com rótulo acessível em toda tela empilhada.

### 1.3 Lista de telas

| # | Tela | Conteúdo | Fase |
|---|---|---|---|
| T1 | Início | Saudação fixa "Olá!", busca, destaques com selo, "Novidades" (só itens verificados ou EXEMPLO marcado), acesso rápido a Explorar, Agenda, Salvos | 2 |
| T2 | Explorar | Grade de categorias: ENEM, SISU e Prouni, UECE, Olimpíadas, Estágio, Cursos e Faculdades (uma ou duas categorias: depende de P6) | 2 |
| T3 | Categoria (Central de Conhecimentos) | Guias ("o que é", "como funciona", "passo a passo") e oportunidades da categoria | 2 |
| T4 | Detalhe do item | Título, resumo, corpo em Markdown, selo de verificação, fonte oficial (abre navegador), datas, botão Salvar (Fase 2) e Adicionar à Agenda (só a partir da Fase 3; botão sem função não aparece) | 2 |
| T5 | Busca | Campo, resultados, filtros por categoria, público e situação | 2 |
| T6 | Agenda | Calendário do mês, compromissos do dia, aba Objetivos | 3 |
| T7 | Novo compromisso / Sugestão | Formulário local; sugestão a partir de um item (o estudante confirma antes de salvar) | 3 |
| T8 | Objetivos | Lista de objetivos com passos marcáveis | 3 |
| T9 | Perfil | Salvos, Meus interesses, Fontes e verificação, Sobre e privacidade | 2 |
| T10 | Salvos | Itens salvos no aparelho | 2 |
| T11 | Meus interesses | Grade da imagem Cadastro 3/3, opcional | 2 |
| T12 | Sobre e fontes | O que é EXEMPLO, como a verificação funciona, contato do curador | 2 |
| — | Estados | Carregando, Vazio, Erro, Sem conexão (informativo; o app funciona offline) | 1 |

---

## 2. Modelo de conteúdo

### 2.1 Arquivos

```
content/
  categorias.yaml            # lista de categorias e ordem
  enem/
    o-que-e-o-enem.md
  olimpiadas/
    exemplo-olimpiada.md
  ...
```

Cada item é um `.md` com cabeçalho YAML (front matter) e corpo em Markdown. O importador (`npm run content`, Fase 1) lê tudo, normaliza fim de linha (CRLF para LF), valida campos e gera um JSON empacotado no app. Nada vem da internet em tempo de execução.

### 2.2 Campos

| Campo | Obrigatório | Tipo | Observação |
|---|---|---|---|
| `id` | sim | texto | único, igual ao nome do arquivo |
| `tipo` | sim | `guia` \| `oportunidade` \| `evento` | guia não tem prazo |
| `categoria` | sim | id de `categorias.yaml` | |
| `titulo` | sim | texto | até 80 caracteres |
| `resumo` | sim | texto | até 200 caracteres |
| `publico` | sim | lista: `fundamental`, `medio`, `jovem_adulto` | |
| `interesses` | não | lista | olimpiadas, estagios, enem, faculdades, tecnologia, ciencias, arte_cultura |
| `fonte_url` | sim, exceto estágio | URL `https` | página oficial; em estágio é opcional (ver 2.5) |
| `fonte_nome` | sim, exceto estágio | texto | ex.: "Página oficial do órgão" |
| `origem_referencia` | sim, exceto EXEMPLO | texto | **rastreabilidade:** de onde o curador tirou a informação (ex.: "edital nº … publicado em …", "contato com o RH da empresa em …") |
| `verificado_em` | sim, exceto EXEMPLO | data `AAAA-MM-DD` | **rastreabilidade:** data da última verificação |
| `responsavel_cadastro` | sim, exceto EXEMPLO | texto | **rastreabilidade:** quem cadastrou e verificou (hoje: o curador) |
| `validade_dias` | sim | inteiro > 0 | |
| `exemplo` | sim | booleano | `true` em tudo que o curador não verificou |
| `inscricao_inicio`, `inscricao_fim` | só oportunidade/evento | data e hora **com fuso explícito**, ISO 8601: `2026-12-15T23:59:00-03:00` | sem fuso, o importador recusa |
| `local` | não | `UF` e `municipio` ou `online` | nunca endereço ou coordenada |

Exibição de datas: formato brasileiro, sempre com a hora quando ela existir, no fuso America/Fortaleza. Exemplo: "15/12/2026 às 23h59 (horário de Fortaleza)". Datas sem hora aparecem só como "15/12/2026".

### 2.3 Situação calculada (no aparelho, fuso America/Fortaleza)

| Situação | Regra | Como aparece |
|---|---|---|
| EXEMPLO | `exemplo: true` | Selo "EXEMPLO, não use como informação real". Nunca "aberto". Datas ocultas ou marcadas como fictícias |
| Verificação vencida | hoje > `verificado_em` + `validade_dias` | Selo "Verificação vencida, confira na fonte". **Nunca aparece como aberto** |
| Aberto | verificado, não vencido, hoje entre início e fim de inscrição | Selo "Inscrições abertas" |
| Em breve | verificado, não vencido, hoje < início | "Inscrições a partir de …" |
| Encerrado | verificado, não vencido, hoje > fim | "Inscrições encerradas" |
| Guia | `tipo: guia`, verificado e não vencido | "Verificado em …" |

O importador falha (erro, não aviso) se: faltar campo obrigatório, `fonte_url` não for https, data inválida, prazo sem fuso, `id` repetido, item não EXEMPLO sem `origem_referencia`, `verificado_em` ou `responsavel_cadastro`.

### 2.5 Dados reais: quem escreve e de onde vêm

- **O assistente não escreve nem pesquisa dado real.** Nenhuma vaga, prazo, data, link ou regra sai do assistente. Ele cria só itens com `exemplo: true`, com texto visivelmente fictício e `fonte_url` em domínio reservado de exemplo (`https://example.org/...`).
- **Locais de estágio são cadastrados pelo curador.** Não existe fonte oficial automática para estágio. Por isso, em estágio, `fonte_url` é opcional (link da empresa ou do agente de integração, se houver) e os três campos de rastreabilidade (`origem_referencia`, `verificado_em`, `responsavel_cadastro`) são obrigatórios.
- **Curador provisório:** o responsável pelo projeto.
- A regra continua: **item EXEMPLO ou com verificação vencida nunca aparece como aberto**, em nenhuma categoria.
- O arquivo-modelo do curador e o guia de preenchimento entram na Fase 1, junto com o importador que os valida.

### 2.4 Dados locais (só no aparelho)

- `interesses` (Fase 2): lista de ids. Sem nome, sem idade, sem outro dado pessoal.
- `salvos` (Fase 2): lista de `id` de itens.
- `agenda` (Fase 3): compromissos `{id, titulo, inicio (ISO 8601 com fuso), item_id?, confirmado}`.
- `objetivos` (Fase 3): `{id, titulo, passos[{texto, feito}]}`.

Nada disso sai do aparelho até a Fase 4.

---

## 3. Tokens visuais

**Todos os valores marcados ESTIMADO** foram tirados das imagens a olho e valem até chegarem os arquivos-fonte do design (seção 9). Valores marcados DECIDIDO vêm de decisão sua e não mudam com os arquivos-fonte.

### 3.1 Cores

| Token | Valor | Status | Uso |
|---|---|---|---|
| `marinho` | `#1B2A5E` | ESTIMADO | títulos, texto principal, ícones, **rótulo de todo botão laranja** (DECIDIDO), contorno do botão laranja (DECIDIDO) |
| `laranja` | `#F58A2B` | ESTIMADO | fundo de botão de ação, indicador da aba ativa |
| `laranjaEscuro` | `#A84A0A` | ESTIMADO | texto e ícone laranja sobre fundo claro (não aparece nas imagens; criado para contraste) |
| `creme` | `#FBF6EE` | ESTIMADO | fundo das telas |
| `branco` | `#FFFFFF` | — | cartões, campos |
| `azulClaro` | `#DCE8FB` | ESTIMADO | cartão em destaque, fundo de chip |
| `azulDecor` | `#A9C4F0` | ESTIMADO | manchas decorativas (sem texto por cima) |
| `azulLink` | `#2457C5` | ESTIMADO | links ("Ver todas", "Ver mais") |
| `cinzaTexto` | `#525A72` | ESTIMADO | texto secundário e placeholder |
| `borda` | `#7A8096` | ESTIMADO | contorno de campo e botão secundário (escurecido em relação às imagens) |
| `bordaSuave` | `#E4DED3` | ESTIMADO | divisória decorativa (nunca única indicação de limite) |
| `erro` | `#B3261E` | ESTIMADO | mensagens de erro |
| `sucesso` | `#1E6B3A` | ESTIMADO | confirmação |
| `exemploFundo` / `exemploTexto` | `#FFF1C2` / `#6B4A00` | ESTIMADO | selo EXEMPLO |

Regra DECIDIDA: **texto sobre laranja é sempre marinho, nunca branco.** O botão laranja tem **contorno marinho de 1 dp**.

### 3.2 Tabela de contraste (WCAG 2.x, calculada com a fórmula de luminância relativa)

| Frente | Fundo | Razão | Mínimo | Resultado |
|---|---|---|---|---|
| marinho | creme | 12,68 | 4,5 | passa |
| marinho | branco | 13,64 | 4,5 | passa |
| marinho | laranja (rótulo do botão) | 5,56 | 4,5 | passa |
| **branco** | **laranja** (como na imagem) | **2,46** | 4,5 | **reprova: proibido** |
| laranjaEscuro | creme | 5,35 | 4,5 | passa |
| laranjaEscuro | branco | 5,76 | 4,5 | passa |
| azulLink | creme | 6,02 | 4,5 | passa |
| azulLink | branco | 6,47 | 4,5 | passa |
| azulLink | azulClaro | 5,23 | 4,5 | passa |
| marinho | azulClaro | 11,03 | 4,5 | passa |
| cinzaTexto | creme | 6,37 | 4,5 | passa |
| cinzaTexto | branco | 6,85 | 4,5 | passa |
| erro | creme | 6,08 | 4,5 | passa |
| sucesso | creme | 6,06 | 4,5 | passa |
| exemploTexto | exemploFundo | 7,15 | 4,5 | passa |
| borda (contorno de campo) | branco | 3,92 | 3 | passa |
| borda (contorno de campo) | creme | 3,64 | 3 | passa |
| bordaSuave (como na imagem) | branco | 1,34 | 3 | reprova: só decorativa |
| laranja (botão, sem contorno) | creme | 2,28 | 3 | reprova como limite |
| azulDecor | creme | 1,65 | — | decorativo, sem texto |

| marinho (contorno do botão laranja) | creme | 12,68 | 3 | passa (DECIDIDO, resolve a linha acima) |

Todas as razões desta tabela foram calculadas sobre valores ESTIMADOS e serão recalculadas quando chegarem os arquivos-fonte.

Na Fase 1 esta tabela vira teste automático: o teste lê os tokens, recalcula cada par e falha se algum par de uso real ficar abaixo do mínimo.

### 3.3 Medidas

| Token | Valor | Status |
|---|---|---|
| Raio cartão | 16 dp | ESTIMADO |
| Raio campo | 14 dp | ESTIMADO |
| Raio botão | 999 (pílula) | ESTIMADO |
| Espaçamento | 4, 8, 12, 16, 24, 32 dp | ESTIMADO |
| Margem lateral | 20 dp | ESTIMADO |
| Altura mínima de toque | 48 dp (botão, aba, chip, ícone) | DECIDIDO |
| Altura de botão | 52 dp mínimo, cresce com a fonte | ESTIMADO |
| Contorno do botão laranja | 1 dp marinho | DECIDIDO |
| Sombra | leve (elevation 1 a 2), nunca única indicação de limite | ESTIMADO |

### 3.3.1 Desvios do design da equipe

Mudanças em relação às imagens de referência, feitas para cumprir o contraste mínimo (WCAG 2.x: 4,5:1 para texto, 3:1 para texto grande, ícones e limites de componentes). Cores das imagens são ESTIMADAS; as razões serão recalculadas com os arquivos-fonte.

| # | Onde nas imagens | Como estava | Razão antes | Como fica | Razão depois | Mínimo |
|---|---|---|---|---|---|---|
| D1 | Botões "Entrar", "Continuar", "Finalizar cadastro", "Salvar vaga", "Sair da conta" | texto branco `#FFFFFF` sobre laranja `#F58A2B` | 2,46:1 | texto marinho `#1B2A5E` sobre o mesmo laranja | 5,56:1 | 4,5:1 |
| D2 | Contorno dos campos (nome, e-mail, senha, busca, seletores) | borda clara `#E4DED3` sobre branco (campo) e creme (fundo) | 1,34:1 (branco) e 1,24:1 (creme) | borda `#7A8096` | 3,92:1 (branco) e 3,64:1 (creme) | 3:1 |
| D3 | Limite do botão laranja contra o fundo | laranja `#F58A2B` sem contorno sobre creme `#FBF6EE` | 2,28:1 | contorno marinho de 1 dp `#1B2A5E` | 12,68:1 | 3:1 |
| D4 | Texto e ícone laranja sobre claro (aba ativa "Início", "Ver detalhes") | laranja `#F58A2B` sobre branco | 2,46:1 | laranja escuro `#A84A0A` | 5,76:1 (branco) e 5,35:1 (creme) | 4,5:1 |
| D5 | Textos com erro de digitação | "conectdo", "Quais sao seus interesses?" | — | "conectado", "Quais são seus interesses?" | — | — |

Como as razões foram calculadas: luminância relativa de cada cor (fórmula da WCAG 2.x) e razão (L1 + 0,05) / (L2 + 0,05), onde L1 é a mais clara. Na Fase 1 o mesmo cálculo vira teste automático.

### 3.4 Tipografia

- Fonte do sistema (Roboto no Android) até eu confirmar direitos da fonte das imagens.
- Escala: título 28, subtítulo 20, corpo 16, legenda 14 (mínimo). Peso 700 para títulos.
- `allowFontScaling` ligado em todo texto. Nenhuma altura fixa em contêiner com texto; teste manual a 150% e 200%.

### 3.5 Mascote

Componente `<Mascote />` com espaço reservado (caixa vazia com dimensões), `accessibilityElementsHidden` e `importantForAccessibility="no-hide-descendants"`. Nenhuma imagem incluída.

---

## 4. Acessibilidade: como será verificado

| Requisito | Automático (Fase 1+) | Manual (roteiro da fase) |
|---|---|---|
| Contraste 4,5:1 e 3:1 | teste sobre os tokens | — |
| Alvos 48 dp | teste de componente nos base | conferir no aparelho |
| Fonte 150% | — | Android: Configurações > Tamanho da fonte no máximo |
| TalkBack | rótulos obrigatórios nos componentes base | percorrer cada tela |
| Sem rolagem horizontal | proibição em revisão de código (sem `horizontal` em listas) | conferir no aparelho |

---

## 5. Pacote técnico previsto para a Fase 1

Só listo; nada é instalado na Fase 0. Licenças a confirmar na hora da instalação.

| Dependência | Para quê | Licença esperada |
|---|---|---|
| expo (SDK compatível com o Expo Go da loja na data) | base do app | MIT |
| expo-router | navegação por arquivos, abas | MIT |
| react-native, react | base | MIT |
| typescript | tipos | Apache-2.0 |
| js-yaml | ler cabeçalho YAML no importador | MIT |
| jest + jest-expo, @testing-library/react-native | testes | MIT |
| @react-native-async-storage/async-storage | dados locais: Salvos e Interesses (Fase 2), Agenda (Fase 3) | MIT |

Scripts na raiz (npm workspaces): `setup`, `content`, `mobile`, `test`. `api` só a partir da Fase 4.

---

## 6. Riscos

| Risco | Efeito | Mitigação |
|---|---|---|
| Conteúdo desatualizado | estudante perde prazo | validade obrigatória, "vencido" nunca aparece aberto, selo visível |
| Item EXEMPLO lido como real | engano | selo forte em lista e detalhe, datas fictícias marcadas |
| LGPD art. 14 (dados de menores) | problema jurídico | nenhum dado pessoal antes da Fase 4 e da revisão jurídica |
| Cores estimadas | visual diferente do original, contraste muda | tokens em um único arquivo + teste de contraste; recalcular com os arquivos-fonte (seção 9) |
| Fonte e mascote sem direito confirmado | uso indevido | fonte do sistema e espaço reservado |
| Nome "Mapuja" ocupado ou registrado | troca tardia | nada fixado no identificador de pacote |
| Versão do Expo Go no celular diferente do SDK | app não abre | fixar SDK que o Expo Go atual da Play Store aceita; README diz como conferir |
| Windows/PowerShell (CRLF, caminhos) | importador quebra | `.gitattributes`, normalização de fim de linha, scripts só da raiz, `path.join` |
| Fonte a 150% quebra cartões das imagens | texto cortado | sem altura fixa; cartões crescem |
| Curador único | gargalo | fluxo simples em arquivos; rever na Fase 5 |

---

## 7. Perguntas e respostas

### 7.1 Respondidas (revisão da Fase 0)

| # | Pergunta | Resposta |
|---|---|---|
| P1 | Criar `main` como base dos PRs | Sim: `main` com só o `.gitattributes`; PR sem merge |
| P2 | Contorno no botão laranja | Contorno marinho de 1 dp; texto sobre laranja sempre marinho (seção 3.3.1) |
| P3 | "Meus interesses" na Fase 2 | Sim, só no aparelho, sem idade nem outro dado pessoal |
| P4 | Salvar na Fase 2 | Sim, funcionando localmente. Botão sem função não entra |
| P5 | Saudação da Início | "Olá!" fixo |
| P7 | Fuso | America/Fortaleza; prazos guardados com fuso explícito e exibidos no formato brasileiro (seção 2.2) |
| P8 | O que são "arquivos-fonte" | Os originais do design da equipe (seção 9) |

### 7.2 Abertas

| # | Pergunta | Recomendação |
|---|---|---|
| P6 | Cursos e Faculdades: duas categorias separadas, ou uma só com filtro por tipo (curso / instituição)? A resposta da revisão veio sem a escolha preenchida | Uma categoria com filtro por tipo: menos itens na grade do Explorar e um só caminho para quem ainda não sabe se procura curso ou instituição |
| P9 | Quem envia os arquivos-fonte do design (seção 9) e se a equipe autoriza o uso da fonte, do logo e do mascote no app | Pedir à equipe os itens 1 a 4 da seção 9 com uma autorização escrita de uso |

---

## 8. Como revisar a Fase 0 (cerca de 10 minutos)

1. Abra `docs/ESTADO.md` e confira se cabe em uma página e se as decisões batem com o que você definiu.
2. Neste arquivo, confira a seção 1.1 (o que entra e o que sai das imagens).
3. Confira a seção 2.3 (regra de "vencido nunca aberto").
4. Confira a tabela de contraste (3.2) e os desvios do design (3.3.1).
5. Responda as perguntas abertas (7.2) e libere (ou não) a Fase 1.

---

## 9. Arquivos-fonte do design

"Arquivos-fonte" aqui são **os originais do design da equipe**, não o conteúdo do curador. O conteúdo (vagas, prazos, guias) tem um caminho próprio: arquivo-modelo e guia do curador, criados na Fase 1 (seção 2.5).

Até estes arquivos chegarem, o app segue com os valores ESTIMADOS das seções 3.1 a 3.4.

| # | Arquivo | Formato | O que fica bloqueado sem ele |
|---|---|---|---|
| 1 | Projeto do design (arquivo do Figma, link com permissão de leitura, ou exportação) com as cores, espaçamentos, raios e tamanhos de texto definidos pela equipe | link do Figma ou `.fig`; na falta, uma tabela com os códigos hexadecimais e as medidas em dp | Valores exatos de cor e medida. Com ele, a tabela de contraste e os desvios (3.3.1) são recalculados com números reais. Nada da Fase 1 para |
| 2 | Logo "Mapuja" | `.svg` (vetor); se não houver, `.png` com fundo transparente em 1x, 2x e 3x | Logo real no app. Até lá, o nome aparece em texto marinho, sem a forma desenhada |
| 3 | Mascote (coruja com capelo), nas poses usadas nas telas | `.svg`; se não houver, `.png` transparente em 1x, 2x e 3x | O mascote. Até lá, `<Mascote />` é só um espaço reservado vazio |
| 4 | Fonte tipográfica usada nas imagens | `.ttf` ou `.otf` (pesos regular e negrito), **com a licença** que permite embutir em app | A fonte da marca. Até lá, fonte do sistema (Roboto no Android) |
| 5 | Autorização de uso de 2, 3 e 4 pela equipe (e-mail ou documento curto) | texto | Inclusão de qualquer um dos itens 2 a 4 no repositório, mesmo que os arquivos já tenham chegado |

Os arquivos 2 a 4 entram no repositório só depois do item 5 (regra: nada de imagem ou fonte sem direito confirmado).
