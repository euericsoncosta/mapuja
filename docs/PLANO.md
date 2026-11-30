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
- Primeiro acesso (Fase 2): etapa de ensino e interesses em 2 passos, com "Pular". Guardado só no aparelho. **Interesses e etapa só ordenam; nunca escondem conteúdo.**
- Botão Salvar só na Fase 3 (nenhum botão sem função).

### 1.3 Lista de telas

| # | Tela | Conteúdo | Fase |
|---|---|---|---|
| T1 | Início | Saudação fixa "Olá!", busca, destaques com selo, "Novidades" (só itens verificados ou EXEMPLO marcado), acesso rápido a Explorar, Agenda, Salvos | 2 |
| T2 | Explorar | Grade de categorias: ENEM, SISU e Prouni, UECE, Olimpíadas, Estágio, **Cursos** e **Faculdades** (duas categorias separadas) | 2 |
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
| `fonte_url` | sim, exceto estágio | URL `https` | página oficial; em estágio é opcional (ver 2.4) |
| `fonte_nome` | sim, exceto estágio | texto | ex.: "Página oficial do órgão" |
| `origem_referencia` | sim, exceto EXEMPLO | texto | **rastreabilidade:** de onde o curador tirou a informação (ex.: "edital nº … publicado em …", "contato com o RH da empresa em …") |
| `verificado_em` | não | data `AAAA-MM-DD` | **rastreabilidade:** data da última verificação. Vazio em item real = "Aguardando verificação" |
| `responsavel_cadastro` | sim, exceto EXEMPLO | texto | **rastreabilidade:** quem cadastrou e verificou (hoje: o curador) |
| `validade_dias` | sim | inteiro > 0 | |
| `exemplo` | sim | booleano | `true` em tudo que o curador não verificou |
| `data_a_confirmar` | não | booleano | **P12:** item já verificado cuja data oficial ainda não foi divulgada. Proibido junto com datas e em guia; exige `verificado_em` em item real |
| `inscricao_inicio`, `inscricao_fim` | só oportunidade/evento | data e hora **com fuso explícito**, ISO 8601: `2026-12-15T23:59:00-03:00` | sem fuso, o importador recusa |
| `local` | não | `UF` e `municipio` ou `online` | nunca endereço ou coordenada |
| `etapas` | não | lista de textos (até 200 caracteres cada) | passo a passo mostrado no detalhe |
| `requisitos` | não | lista de textos (até 200 caracteres cada) | mostrado no detalhe |
| `destaque` | não | booleano | aparece em "Destaques" na Início |

Exibição de datas: formato brasileiro, sempre com a hora quando ela existir, no fuso America/Fortaleza. Exemplo: "15/12/2026 às 23h59 (horário de Fortaleza)". Datas sem hora aparecem só como "15/12/2026".

### 2.3 Situação calculada (no aparelho, fuso America/Fortaleza)

| Situação | Regra | Como aparece |
|---|---|---|
| EXEMPLO | `exemplo: true` | Selo "EXEMPLO, não use como informação real". Nunca "aberto". Datas ocultas ou marcadas como fictícias |
| Aguardando verificação | item real (`exemplo: false`) sem `verificado_em` | **Só em desenvolvimento** (selo "Aguardando verificação"). **Em build de release o item fica oculto**: o estudante nunca vê item não verificado (P12). Nunca aparece como aberto |
| Data a confirmar | verificado, não vencido, `data_a_confirmar: true` | Selo "Data a confirmar", com a fonte. **Sem data inventada e nunca como aberto** (P12). Aparece em release |
| Verificação vencida | hoje > `verificado_em` + `validade_dias` | Selo "Verificação vencida, confira na fonte". **Nunca aparece como aberto** |
| Aberto | verificado, não vencido, hoje entre início e fim de inscrição | Selo "Inscrições abertas" |
| Em breve | verificado, não vencido, hoje < início | "Inscrições a partir de …" |
| Encerrado | verificado, não vencido, hoje > fim | "Inscrições encerradas" |
| Guia | `tipo: guia`, verificado e não vencido | "Verificado em …" |

O importador falha (erro, não aviso) se: faltar campo obrigatório, existir campo fora do modelo, `fonte_url` não for https, item EXEMPLO apontar para domínio que não seja de exemplo (`example.org/.com/.net`), data inválida, prazo sem fuso, `id` repetido ou diferente do nome do arquivo, `local` com endereço ou coordenada, item não EXEMPLO sem `origem_referencia` ou `responsavel_cadastro`, oportunidade/evento verificado sem `inscricao_fim` e sem `data_a_confirmar: true`. Com erro, nada é gerado.

### 2.4 Dados reais: quem escreve e de onde vêm

- **O assistente não escreve nem pesquisa dado real.** Nenhuma vaga, prazo, data, link ou regra sai do assistente. Ele cria só itens com `exemplo: true`, com texto visivelmente fictício e `fonte_url` em domínio reservado de exemplo (`https://example.org/...`).
- **Locais de estágio são cadastrados pelo curador.** Não existe fonte oficial automática para estágio. Por isso, em estágio, `fonte_url` é opcional (link da empresa ou do agente de integração, se houver) e os três campos de rastreabilidade (`origem_referencia`, `verificado_em`, `responsavel_cadastro`) são obrigatórios.
- **Curador provisório:** o responsável pelo projeto.
- A regra continua: **item EXEMPLO ou com verificação vencida nunca aparece como aberto**, em nenhuma categoria.
- O arquivo-modelo do curador e o guia de preenchimento entram na Fase 1, junto com o importador que os valida.

### 2.5 Dados locais (só no aparelho, esquema versionado)

Código: `apps/mobile/src/dados/esquema.ts`. Uma chave no AsyncStorage, `mapuja.dados`, com `versao`.

| Versão | Fase | Conteúdo |
|---|---|---|
| v1 | 2 | chave antiga `mapuja.preferencias.v1`: `{concluido, etapa, interesses}` |
| v2 | 3 | `{versao: 2, preferencias, salvos[{itemId, salvoEm}], agenda[{id, titulo, tipo, data, hora, notas, concluido, itemId, criadoEm}], objetivos[{id, titulo, passos[{id, texto, feito}], criadoEm}]}` |

- `data` e `hora` são locais de Fortaleza (`AAAA-MM-DD`, `HH:MM`). Tipos de compromisso: inscrição, prova, evento, lembrete, pessoal.
- Migração: cada versão tem uma função `MIGRACOES[n]` (n → n+1), com teste. A versão nova é gravada **antes** de apagar a antiga.
- Dado de versão mais nova que o app: nada é sobrescrito; o app pede para atualizar.
- Dado ilegível: cópia em `mapuja.dados.backup` antes de recomeçar.
- Campo opcional faltando ganha valor padrão; compromisso só é descartado se não tiver id, título e data válida.
- Item salvo que sumiu do pacote de conteúdo: o app avisa; o compromisso ligado a ele continua.
- Nenhum dado pessoal identificável. Título e anotações escritos pelo estudante nunca saem do aparelho e não vão para log (teste automático proíbe `console.*` e chamadas de rede no app).
- "Apagar meus dados deste aparelho" (Perfil) remove as três chaves.

---

## 3. Tokens visuais

Status de cada valor:
- **EXTRAÍDO DA IMAGEM (token oficial desde 30/11/2026):** medido nos pixels das imagens de referência (`docs/referencia/`), pela mediana de uma área sem texto ou, em texto, pela mediana dos pixels mais escuros do traço.
- **AJUSTADO (Dn):** a cor da imagem reprova no contraste; o valor é a troca registrada em 3.3.1.
- **PROPOSTO:** não existe nas imagens (erro, sucesso, selo EXEMPLO).
- **DECIDIDO:** decisão do responsável. Se chegar o Figma ou o Canva, os valores EXTRAÍDOS são trocados pelos reais e passam a DECIDIDO.
- **ESTIMADO:** avaliado a olho (só medidas).

### 3.1 Cores

| Token | Valor | Status | De onde | Uso |
|---|---|---|---|---|
| `marinho` | `#051744` | EXTRAÍDO DA IMAGEM | traço do título "Mapuja" (login) | títulos, texto principal, ícones, rótulo de todo botão laranja (DECIDIDO), contorno do botão laranja (DECIDIDO) |
| `laranja` | `#F58421` | EXTRAÍDO DA IMAGEM | fundo do botão "Entrar" (o "Continuar" mede `#F98B2A`) | fundo de botão de ação, indicador da aba ativa |
| `creme` | `#FBF5F3` | EXTRAÍDO DA IMAGEM | fundo das telas; campos e cartões das imagens medem a mesma cor (`#FBF5F3` a `#FBF6F4`) | fundo das telas, campos e cartões |
| `azulClaro` | `#D6E7F6` | EXTRAÍDO DA IMAGEM | cartão "Olimpíada Brasileira…" (tela inicial) | cartão em destaque, fundo de chip |
| `azulDecor` | `#82AAEE` | EXTRAÍDO DA IMAGEM | mancha do canto superior (login) | só decoração, sem texto por cima |
| `azulLink` | `#1156CB` | EXTRAÍDO DA IMAGEM | link "Cadastre-se" | links ("Ver todas", "Ver mais") |
| `cinzaTexto` | `#5A6589` | EXTRAÍDO DA IMAGEM | subtítulo "Conta pra gente sobre você…" | texto secundário **e placeholder** (D6) |
| `laranjaClaro` | `#FDECDC` | EXTRAÍDO DA IMAGEM | fundo do botão "Ver detalhes" (mapa) | fundo de botão secundário |
| `laranjaEscuro` | `#A84A0A` | AJUSTADO (D4) | — | texto e ícone laranja sobre fundo claro |
| `borda` | `#7A8096` | AJUSTADO (D2) | a imagem mede `#EBE9EB` | contorno de campo, cartão e botão secundário |
| `branco` | `#FFFFFF` | PROPOSTO | — | cartão elevado, quando precisar destacar do creme |
| `erro` | `#B3261E` | PROPOSTO | — | mensagens de erro |
| `sucesso` | `#1E6B3A` | PROPOSTO | — | confirmação |
| `exemploFundo` / `exemploTexto` | `#FFF1C2` / `#6B4A00` | PROPOSTO | — | selo EXEMPLO |

Cores do mascote (EXTRAÍDO DA IMAGEM, por agrupamento de cores do desenho): corpo `#2B4382`, aro dos olhos `#1A2E62`, pupila `#0A1A4C`, rosto `#FBE4D3`, branco `#FFFFFF`. O laranja do mascote (medido `#F6892A`) foi unificado com o token `laranja` `#F58421`.

Regras DECIDIDAS: **texto sobre laranja é sempre marinho, nunca branco.** O botão laranja tem **contorno marinho de 1 dp**.

### 3.2 Tabela de contraste (WCAG 2.x, sobre as cores extraídas)

| Frente | Fundo | Razão | Mínimo | Resultado |
|---|---|---|---|---|
| marinho `#051744` | creme | 16,05 | 4,5 | passa |
| marinho | azulClaro | 13,71 | 4,5 | passa |
| marinho (rótulo do botão) | laranja | 6,77 | 4,5 | passa |
| **branco** (como na imagem) | **laranja** | **2,56** | 4,5 | **reprova: proibido (D1)** |
| laranja da imagem em texto `#F48746` | creme | 2,32 | 4,5 | reprova (D4) |
| laranjaEscuro | creme | 5,33 | 4,5 | passa |
| laranjaEscuro | branco | 5,76 | 4,5 | passa |
| laranjaEscuro | laranjaClaro | 4,99 | 4,5 | passa |
| azulLink | creme | 6,05 | 4,5 | passa |
| azulLink | azulClaro | 5,17 | 4,5 | passa |
| cinzaTexto | creme | 5,32 | 4,5 | passa |
| placeholder da imagem `#979BB0` | creme | 2,55 | 4,5 | reprova (D6) |
| erro | creme | 6,06 | 4,5 | passa |
| sucesso | creme | 6,04 | 4,5 | passa |
| exemploTexto | exemploFundo | 7,15 | 4,5 | passa |
| borda da imagem `#EBE9EB` | creme | 1,12 | 3 | reprova (D2) |
| borda | creme | 3,63 | 3 | passa |
| borda | branco | 3,92 | 3 | passa |
| laranja (botão, sem contorno) | creme | 2,37 | 3 | reprova como limite (D3) |
| marinho (contorno do botão laranja) | creme | 16,05 | 3 | passa |
| azulDecor | creme | 2,18 | — | decorativo, sem texto |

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

As medidas continuam ESTIMADAS: as imagens não têm escala conhecida em dp. Elas serão conferidas no aparelho na Fase 1.

### 3.3.1 Desvios do design da equipe

Mudanças em relação às imagens de referência, feitas para cumprir o contraste mínimo (WCAG 2.x: 4,5:1 para texto, 3:1 para texto grande, ícones e limites de componentes). As cores "antes" são EXTRAÍDAS DA IMAGEM.

| # | Onde nas imagens | Como estava | Razão antes | Como fica | Razão depois | Mínimo |
|---|---|---|---|---|---|---|
| D1 | Botões "Entrar", "Continuar", "Finalizar cadastro", "Salvar vaga", "Sair da conta" | texto branco `#FFFFFF` sobre laranja `#F58421` | 2,56:1 | texto marinho `#051744` sobre o mesmo laranja | 6,77:1 | 4,5:1 |
| D2 | Contorno dos campos e cartões (nome, e-mail, senha, busca, seletores, interesses) | borda `#EBE9EB` sobre creme `#FBF5F3` | 1,12:1 | borda `#7A8096` | 3,63:1 | 3:1 |
| D3 | Limite do botão laranja contra o fundo | laranja `#F58421` sem contorno sobre creme | 2,37:1 | contorno marinho de 1 dp `#051744` | 16,05:1 | 3:1 |
| D4 | Texto e ícone laranja sobre claro (aba ativa "Início", "Ver detalhes") | laranja `#F48746` sobre creme | 2,32:1 | laranja escuro `#A84A0A` | 5,33:1 (creme), 4,99:1 (laranjaClaro) | 4,5:1 |
| D5 | Textos com erro de digitação | "conectdo", "Quais sao seus interesses?" | — | "conectado", "Quais são seus interesses?" | — | — |
| D6 | Placeholder dos campos ("Nome de usuário ou Email", "Senha") | cinza claro `#979BB0` sobre creme | 2,55:1 | cinza do subtítulo `#5A6589` (também extraído da imagem) | 5,32:1 | 4,5:1 |

Como as razões foram calculadas: luminância relativa de cada cor (fórmula da WCAG 2.x) e razão (L1 + 0,05) / (L2 + 0,05), onde L1 é a mais clara. Na Fase 1 o mesmo cálculo vira teste automático.

### 3.4 Tipografia

- **Fonte do sistema** (Roboto no Android) na Fase 1 (DECIDIDO, P10). Nenhum arquivo de fonte no repositório. A Outfit fica como candidata; a decisão vem depois de ver o app no celular.
- Motivo: a fonte das imagens **não foi identificada com segurança**. A mais parecida é a **Outfit** (Google Fonts, licença SIL Open Font License 1.1, que permite embutir em app): mesmo "a" de um andar, "M" de hastes retas e "j" com cauda curva. Mas o traço das imagens tem pontas arredondadas que a Outfit não tem, e nenhuma das 30 fontes comparadas por sobreposição (Outfit, Golos Text, Fredoka, Figtree, League Spartan, Poppins, Inter e outras) encaixou bem o bastante. Confiança: **baixa a média**. As imagens parecem geradas por ferramenta de imagem, e nesse caso pode não existir uma fonte real por trás do texto.
- Escala: título 28, subtítulo 20, corpo 16, legenda 14 (mínimo). Peso 700 para títulos.
- `allowFontScaling` ligado em todo texto. Nenhuma altura fixa em contêiner com texto; teste manual a 150% e 200%.

### 3.5 Mascote e logo

- **Uso autorizado pelo professor Ericson, responsável pelo projeto, em 30/11/2026** (logo e mascote, criação da equipe).
- **Mascote: PROVISÓRIO: vetorizado da imagem. Aprovado como provisório em 30/11/2026 (P11)** para uso no app; oculto para leitor de tela e nunca como único portador de informação. A base do rosto termina em corte reto (sem degradê), para funcionar sobre qualquer fundo. Arquivos em `design/mascote/`: `mascote.svg` e `mascote@1x.png` (160 px), `@2x` (320 px), `@3x` (480 px), transparentes.
  - Origem: mascote da tela de login (`docs/referencia/telas-login-cadastro.png`), vetorizado com vtracer (licença MIT/Apache-2.0, usado só como ferramenta, não entra no app). As cores foram reduzidas à paleta da seção 3.1 antes do traçado; olhos, pupilas e brilhos foram ajustados a círculos medidos nos próprios pixels (centro e raio), sem redesenho.
  - SVG sem fundo, 8 caminhos e 8 círculos, cerca de 12 KB, `viewBox` recortado ao desenho, `aria-hidden="true"`.
  - Comparação lado a lado: `docs/comparacao-mascote-logo.png`.
- **Logo (DECIDIDO):** mascote + a palavra "Mapuja" em texto. Não foi vetorizado como um todo. Ele é o mascote mais a palavra "Mapuja", e letras não são vetorizadas. No app, o logo será o componente `<Mascote />` mais o texto "Mapuja" em marinho, na fonte escolhida (hoje a do sistema).
- No app, `<Mascote />` continua oculto para leitor de tela (`accessibilityElementsHidden`, `importantForAccessibility="no-hide-descendants"`).
- Imagens de referência guardadas em `docs/referencia/` (só documentação; não entram no app).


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

## 5. Pacote técnico (instalado na Fase 1)

Expo SDK 58 (a estável em 30/11/2026). Versões exatas no `package-lock.json`.

| Dependência | Para quê | Licença |
|---|---|---|
| expo, expo-status-bar, expo-constants, expo-linking | base do app e dependências exigidas pelo Expo Router | MIT |
| expo-router, react-native-screens, react-native-safe-area-context | navegação por arquivos, abas, áreas seguras | MIT |
| react, react-native | base | MIT |
| @expo/vector-icons | ícones das abas, selos e estados (já vem no Expo Go) | MIT |
| typescript | tipos | Apache-2.0 |
| js-yaml (raiz) | ler o cabeçalho YAML no importador | MIT |
| jest, jest-expo, @react-native/jest-preset, @testing-library/react-native, test-renderer, @types/jest, @types/node | testes e tipos dos testes | MIT |

Testes do importador usam o executor nativo do Node (`node --test`), sem dependência extra.

Acrescentadas na Fase 2 (ambas já vêm no Expo Go):

| Dependência | Para quê | Licença |
|---|---|---|
| @react-native-async-storage/async-storage | guardar etapa e interesses só no aparelho (e, na Fase 3, agenda e salvos) | MIT |
| expo-network | saber se o aparelho está sem conexão, para avisar que o link da fonte precisa de internet | MIT |

O corpo em Markdown é mostrado por um interpretador simples próprio (títulos, listas, negrito), sem biblioteca.

Scripts na raiz: `setup`, `content`, `mobile`, `mobile:tunel`, `test`, `typecheck`. `api` só a partir da Fase 4.

---

## 6. Riscos

| Risco | Efeito | Mitigação |
|---|---|---|
| Conteúdo desatualizado | estudante perde prazo | validade obrigatória, "vencido" nunca aparece aberto, selo visível |
| Item EXEMPLO lido como real | engano | selo forte em lista e detalhe, datas fictícias marcadas |
| LGPD art. 14 (dados de menores) | problema jurídico | nenhum dado pessoal antes da Fase 4 e da revisão jurídica |
| Cores estimadas | visual diferente do original, contraste muda | tokens em um único arquivo + teste de contraste; recalcular com os arquivos-fonte (seção 9) |
| Fonte sem identificação segura | licença errada | fonte do sistema até decisão (P10) |
| Mascote vetorizado diferente do original | marca descaracterizada | PROVISÓRIO até aprovação; comparação em `docs/comparacao-mascote-logo.png` |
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
| P6 | Cursos e Faculdades | Duas categorias separadas |
| P10 | Fonte | Fonte do sistema na Fase 1; Outfit candidata, decisão depois de ver no celular |
| P11 | Mascote vetorizado | Aprovado como PROVISÓRIO; base com corte reto |
| P13 | Regra "todo item é EXEMPLO" | Sim: no PR do primeiro item real vira "item real só com rastreabilidade completa e verificação dentro da validade" |
| P14 | Datas dos EXEMPLO | Ficam no ano 2099 |
| — | Painel do curador | Em 30/11/2026 o responsável antecipou o painel web do curador (API, banco e painel), sem nenhum dado de aluno; altera a decisão 7 ("sem área administrativa"). Começa depois do merge da Fase 3 |
| P12 | Selo "aguardando" | Confirmado: item real sem `verificado_em`, visível só em desenvolvimento e oculto em release. Criado o estado "Data a confirmar" (seção 2.3) |
| D1–D6 | Desvios do design | Todos aprovados; cores medidas viram tokens oficiais; pares de contraste viram teste automático na Fase 1 |
| P9 | Arquivos de design e autorização | Uso do logo e do mascote autorizado pelo professor Ericson, responsável pelo projeto, em 30/11/2026. Sem os originais, cores extraídas das imagens e mascote vetorizado (seção 3) |

### 7.2 Abertas

| # | Pergunta | Recomendação |
|---|---|---|
| P15 | Lembrete por notificação do sistema (seção 10): implementar, quando e como? | Não agora. Numa fase própria depois da Fase 3 validada: só notificação **local**, opcional por compromisso, com texto genérico (sem o texto do estudante na tela bloqueada), testando primeiro no Expo Go |

---

## 8. Como revisar a Fase 0 (cerca de 10 minutos)

1. Abra `docs/ESTADO.md` e confira se cabe em uma página e se as decisões batem com o que você definiu.
2. Neste arquivo, confira a seção 1.1 (o que entra e o que sai das imagens).
3. Confira a seção 2.3 (regra de "vencido nunca aberto").
4. Confira a tabela de contraste (3.2) e os desvios do design (3.3.1).
5. Abra `docs/comparacao-mascote-logo.png` e leia a seção 9.1 (o que ficou fiel e o que não ficou).
6. Responda as perguntas abertas (7.2) e libere (ou não) a Fase 1.

---

## 9. Arquivos-fonte do design

"Arquivos-fonte" são os originais do design da equipe, não o conteúdo do curador (o conteúdo tem arquivo-modelo e guia próprios, na Fase 1, seção 2.4). A equipe pode não ter os originais; por isso o projeto segue com as imagens de `docs/referencia/`.

| # | Arquivo | Situação |
|---|---|---|
| 1 | Projeto do design (Figma ou Canva) com cores e medidas | **Não recebido.** Cores EXTRAÍDAS DA IMAGEM; medidas ESTIMADAS (seção 3). Se chegar, troca pelos valores reais (DECIDIDO) e recálculo do contraste |
| 2 | Logo | **Não vetorizado como um todo**: é mascote + texto. Texto em fonte, não em curvas (seção 3.5) |
| 3 | Mascote | **PROVISÓRIO: vetorizado da imagem**, em `design/mascote/`, aprovado como provisório (P11) |
| 4 | Fonte tipográfica | **Não definida.** Fonte do sistema na Fase 1; candidata Outfit (P10) |
| 5 | Autorização de uso de logo e mascote | **Resolvido:** uso autorizado pelo professor Ericson, responsável pelo projeto, em 30/11/2026. A fonte segue a licença de quem a criou |

### 9.1 Fidelidade do mascote vetorizado

Medida sobrepondo o SVG renderizado à imagem original (fonte: 238 × 156 px, ampliada 6 vezes):
- Contorno geral (silhueta): 98% de sobreposição. Capelo e faíscas: 98%. Branco dos olhos: 84%.
- Fiel: formato do capelo, orelhas, posição e tamanho dos olhos e pupilas, brilhos, bico, faíscas, cores.
- Não fiel:
  - O sombreado cinza dentro do branco dos olhos e o degradê suave do corpo viraram cor chapada.
  - O aro escuro dos olhos é um círculo regular; no original ele é um pouco irregular e mais fino embaixo.
  - A borla do capelo ficou mais "ondulada" que a do original.
  - A base do rosto (pêssego) termina em corte reto; no original ela se funde com o título "Mapuja" e não tem borda definida.
  - O contorno esquerdo da cabeça tem pequenas ondulações que não existem no original.
- Nenhuma deformação em olhos, contorno ou proporções acima de cerca de 1 px da imagem original; por isso o arquivo foi mantido como PROVISÓRIO em vez de descartado.

---

## 10. Notificação local (só documentado; NÃO implementado na Fase 3)

Na Fase 3, lembrete é só visual dentro do app ("Na sua agenda" na Início e a aba Agenda). Para avisar com notificação do sistema seria preciso:

| Item | O que é | Observação |
|---|---|---|
| Dependência | `expo-notifications` (MIT), versão do SDK 58: `~58.1.10` | Faz parte do SDK do Expo |
| Tipo | Notificação **local** agendada no aparelho | Não usa servidor nem push remoto; nada sai do aparelho |
| Permissão Android 13+ | `POST_NOTIFICATIONS`, pedida em tempo de execução | O estudante pode negar; o app precisa funcionar igual sem ela |
| Horário exato (Android 12+) | `SCHEDULE_EXACT_ALARM` / `USE_EXACT_ALARM` | Sem isso, o Android pode atrasar o aviso; para prazo, um aviso com antecedência (ex.: 1 dia antes) tolera atraso |
| Canal de notificação (Android 8+) | Um canal "Lembretes da agenda" | O estudante controla nas configurações do Android |
| Reinício do aparelho e app fechado | Comportamento dos agendamentos após reiniciar | **A confirmar no aparelho** |
| Expo Go | Push **remoto** não funciona no Expo Go no Android desde o SDK 53. Notificação **local** agendada: pelo que conheço funciona no Expo Go | **A confirmar**: a documentação do SDK 58 não pôde ser consultada deste ambiente. Se não funcionar, seria preciso um *development build* (EAS), o que muda o fluxo de teste |

Cuidados se for implementada:
- Opcional por compromisso, desligada por padrão.
- Texto genérico na notificação (ex.: "Você tem um compromisso hoje no Mapuja"), porque ela aparece na tela bloqueada; o título escrito pelo estudante não vai para a notificação.
- Apagar ou editar o compromisso cancela ou reagenda o aviso; "Apagar meus dados" cancela todos.
- Nunca agendar aviso a partir de data de item EXEMPLO, "data a confirmar", não verificado ou vencido.

Pergunta P15 (seção 7.2).
