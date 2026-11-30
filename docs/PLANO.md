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
| Cadastro 3/3 (interesses) | Vira "Seus interesses", opcional, guardado só no aparelho, sem conta | 2 (ver pergunta P3) |
| Tela inicial | Aba **Início** | 2 |
| Menu lateral | **Removido.** Itens vão para Explorar e Perfil | — |
| Mapa | **Removido** das primeiras fases | 5 |
| Detalhes (vaga) | **Detalhe do item**, sem mapa e sem distância, com selo de verificação | 2 |
| Central de Conhecimentos | Dentro da aba **Explorar** | 2 |
| Planejamento (Agenda / Objetivos) | Aba **Agenda** | 3 |
| Perfil | Aba **Perfil**, sem conta: Salvos, Interesses, Fontes, Sobre | 2 e 3 |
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
| T1 | Início | Saudação sem nome ("Olá!"), busca, destaques com selo, "Novidades" (só itens verificados ou EXEMPLO marcado), acesso rápido a Explorar, Agenda, Salvos | 2 |
| T2 | Explorar | Grade de categorias: ENEM, SISU e Prouni, UECE, Olimpíadas, Estágio, Cursos e Faculdades | 2 |
| T3 | Categoria (Central de Conhecimentos) | Guias ("o que é", "como funciona", "passo a passo") e oportunidades da categoria | 2 |
| T4 | Detalhe do item | Título, resumo, corpo em Markdown, selo de verificação, fonte oficial (abre navegador), datas, botões Salvar e Adicionar à Agenda | 2 (Agenda: 3) |
| T5 | Busca | Campo, resultados, filtros por categoria, público e situação | 2 |
| T6 | Agenda | Calendário do mês, compromissos do dia, aba Objetivos | 3 |
| T7 | Novo compromisso / Sugestão | Formulário local; sugestão a partir de um item (o estudante confirma antes de salvar) | 3 |
| T8 | Objetivos | Lista de objetivos com passos marcáveis | 3 |
| T9 | Perfil | Salvos, Meus interesses, Fontes e verificação, Sobre e privacidade | 2 e 3 |
| T10 | Salvos | Itens salvos no aparelho | 3 (botão aparece na 2, ver P4) |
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
| `fonte_url` | sim | URL `https` | página oficial |
| `fonte_nome` | sim | texto | ex.: "Página oficial do órgão" |
| `verificado_em` | sim, exceto EXEMPLO | data `AAAA-MM-DD` | |
| `validade_dias` | sim | inteiro > 0 | |
| `verificado_por` | sim, exceto EXEMPLO | texto | curador |
| `exemplo` | sim | booleano | `true` em tudo que eu não verifiquei |
| `inscricao_inicio`, `inscricao_fim` | só oportunidade/evento | data | |
| `local` | não | `UF` e `municipio` ou `online` | nunca endereço ou coordenada |

### 2.3 Situação calculada (no aparelho, fuso America/Fortaleza)

| Situação | Regra | Como aparece |
|---|---|---|
| EXEMPLO | `exemplo: true` | Selo "EXEMPLO, não use como informação real". Nunca "aberto". Datas ocultas ou marcadas como fictícias |
| Verificação vencida | hoje > `verificado_em` + `validade_dias` | Selo "Verificação vencida, confira na fonte". **Nunca aparece como aberto** |
| Aberto | verificado, não vencido, hoje entre início e fim de inscrição | Selo "Inscrições abertas" |
| Em breve | verificado, não vencido, hoje < início | "Inscrições a partir de …" |
| Encerrado | verificado, não vencido, hoje > fim | "Inscrições encerradas" |
| Guia | `tipo: guia`, verificado e não vencido | "Verificado em …" |

O importador falha (erro, não aviso) se: faltar campo obrigatório, `fonte_url` não for https, data inválida, `id` repetido, item não EXEMPLO sem `verificado_em`.

Eu (assistente) não escrevo dados reais. Na Fase 1 crio só itens com `exemplo: true`, textos visivelmente fictícios e `fonte_url` apontando para domínio reservado de exemplo (`https://example.org/...`).

### 2.4 Dados locais (Fases 2 e 3, só no aparelho)

- `interesses`: lista de ids. Sem nome, sem idade.
- `salvos`: lista de `id` de itens.
- `agenda`: compromissos `{id, titulo, data, hora?, item_id?, confirmado}`.
- `objetivos`: `{id, titulo, passos[{texto, feito}]}`.

Nada disso sai do aparelho até a Fase 4.

---

## 3. Tokens visuais

**Todos os valores são ESTIMADOS** a partir das imagens, até chegarem os arquivos-fonte.

### 3.1 Cores

| Token | Valor | Uso |
|---|---|---|
| `marinho` | `#1B2A5E` | títulos, texto principal, ícones, rótulo dos botões laranja |
| `laranja` | `#F58A2B` | fundo de botão de ação, aba ativa (fundo do indicador) |
| `laranjaEscuro` | `#A84A0A` | texto e ícone laranja sobre fundo claro |
| `creme` | `#FBF6EE` | fundo das telas |
| `branco` | `#FFFFFF` | cartões, campos |
| `azulClaro` | `#DCE8FB` | cartão em destaque, fundo de chip |
| `azulDecor` | `#A9C4F0` | manchas decorativas (sem texto por cima) |
| `azulLink` | `#2457C5` | links ("Cadastre-se", "Ver todas") |
| `cinzaTexto` | `#525A72` | texto secundário e placeholder |
| `borda` | `#7A8096` | contorno de campo e botão secundário |
| `bordaSuave` | `#E4DED3` | divisória decorativa (nunca única indicação de limite) |
| `erro` | `#B3261E` | mensagens de erro |
| `sucesso` | `#1E6B3A` | confirmação |
| `exemploFundo` / `exemploTexto` | `#FFF1C2` / `#6B4A00` | selo EXEMPLO |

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
| laranja (botão) | creme | 2,28 | 3 | reprova como limite: ver nota |
| azulDecor | creme | 1,65 | — | decorativo, sem texto |

Nota sobre o botão laranja: o contorno do botão contra o creme fica em 2,28. O botão continua identificável pelo rótulo marinho (5,56), mas para cumprir 3:1 no componente proponho contorno `marinho` de 1 dp no botão laranja ou estado de foco marinho de 2 dp. Ver pergunta P2.

Na Fase 1 esta tabela vira teste automático: o teste lê os tokens, recalcula cada par e falha se algum par de uso real ficar abaixo do mínimo.

### 3.3 Medidas (estimadas)

| Token | Valor |
|---|---|
| Raio cartão | 16 dp |
| Raio campo | 14 dp |
| Raio botão | 999 (pílula) |
| Espaçamento | 4, 8, 12, 16, 24, 32 dp |
| Margem lateral | 20 dp |
| Altura mínima de toque | 48 dp (botão, aba, chip, ícone) |
| Altura de botão | 52 dp mínimo, cresce com a fonte |
| Sombra | leve (elevation 1 a 2), nunca única indicação de limite |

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
| @react-native-async-storage/async-storage | dados locais (Fase 3) | MIT |

Scripts na raiz (npm workspaces): `setup`, `content`, `mobile`, `test`. `api` só a partir da Fase 4.

---

## 6. Riscos

| Risco | Efeito | Mitigação |
|---|---|---|
| Conteúdo desatualizado | estudante perde prazo | validade obrigatória, "vencido" nunca aparece aberto, selo visível |
| Item EXEMPLO lido como real | engano | selo forte em lista e detalhe, datas fictícias marcadas |
| LGPD art. 14 (dados de menores) | problema jurídico | nenhum dado pessoal antes da Fase 4 e da revisão jurídica |
| Cores estimadas | visual diferente do original, contraste muda | tokens em um único arquivo + teste de contraste |
| Fonte e mascote sem direito confirmado | uso indevido | fonte do sistema e espaço reservado |
| Nome "Mapuja" ocupado ou registrado | troca tardia | nada fixado no identificador de pacote |
| Versão do Expo Go no celular diferente do SDK | app não abre | fixar SDK que o Expo Go atual da Play Store aceita; README diz como conferir |
| Windows/PowerShell (CRLF, caminhos) | importador quebra | `.gitattributes`, normalização de fim de linha, scripts só da raiz, `path.join` |
| Fonte a 150% quebra cartões das imagens | texto cortado | sem altura fixa; cartões crescem |
| Curador único | gargalo | fluxo simples em arquivos; rever na Fase 5 |

---

## 7. Perguntas (com recomendação)

| # | Pergunta | Recomendação |
|---|---|---|
| P1 | O repositório está vazio, sem `main`. Posso criar `main` só com `.gitattributes` para servir de base aos PRs? | Sim. Sem isso não há PR possível. Você cria `main` ou me autoriza a enviar |
| P2 | Botão laranja: contorno marinho de 1 dp (para 3:1 contra o creme) ou só rótulo marinho? | Contorno marinho de 1 dp |
| P3 | "Meus interesses" (sem conta, só no aparelho) entra na Fase 2, sem pedir idade? | Sim, opcional e local, sem idade |
| P4 | Botão "Salvar" aparece na Fase 2 já funcionando localmente, ou espera a Fase 3? | Puxar só o Salvar local para a Fase 2; Agenda fica na 3 |
| P5 | Saudação da Início: imagem diz "Olá, Lucas!". Sem conta não há nome | "Olá!" fixo |
| P6 | Categoria "Cursos e Faculdades" junta "Faculdades" e "Cursos"? | Sim, uma categoria |
| P7 | Fuso para calcular situação | America/Fortaleza (UECE); confirmar se o público é só do Ceará |
| P8 | Quando chegam os arquivos-fonte (cores, fonte, mascote)? | Seguir com estimados; troca é em um arquivo |

---

## 8. Como revisar a Fase 0 (cerca de 10 minutos)

1. Abra `docs/ESTADO.md` e confira se cabe em uma página e se as decisões batem com o que você definiu.
2. Neste arquivo, confira a seção 1.1 (o que entra e o que sai das imagens).
3. Confira a seção 2.3 (regra de "vencido nunca aberto").
4. Confira a tabela de contraste e responda P2.
5. Responda as perguntas da seção 7 e libere (ou não) a Fase 1.
