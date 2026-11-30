# Guia do curador

Como cadastrar conteúdo real no Mapuja. Regras completas: `docs/PLANO.md`, seção 2. O assistente não escreve nem pesquisa dado real: todo item real vem de você.

## 1. Regras que o importador cobra

- `exemplo: false` só para informação que **você verificou**. Tudo o que não foi verificado fica `exemplo: true` e aparece com o selo EXEMPLO.
- Item real precisa de **rastreabilidade**: `origem_referencia` (de onde veio), `responsavel_cadastro` (quem cadastrou) e `verificado_em` (data da última verificação, AAAA-MM-DD).
- Sem `verificado_em`, o item fica "Aguardando verificação": aparece **só no app em desenvolvimento** (Expo Go) e **fica oculto na versão de loja**.
- Já verificou, mas a data oficial ainda não saiu? Use `data_a_confirmar: true` e **não** preencha datas. O app mostra "Data a confirmar" com a fonte, nunca como aberto.
- Oportunidade ou evento verificado precisa de `inscricao_fim` **ou** de `data_a_confirmar: true`. Nunca invente data.
- Passado `validade_dias` depois de `verificado_em`, aparece "Verificação vencida". **EXEMPLO, aguardando e vencido nunca aparecem como aberto.**
- `fonte_url` é obrigatório e precisa ser `https://`, exceto em estágio (não há fonte oficial automática; a origem vai em `origem_referencia`).
- Prazos sempre com hora e fuso: `2026-12-15T23:59:00-03:00` (horário de Fortaleza).
- `local`: só `online: true` ou `uf` (ex.: `CE`) e `municipio`. Endereço e coordenadas são recusados.
- Item EXEMPLO só pode apontar para `example.org`, `example.com` ou `example.net`.
- Campos fora do modelo são recusados (protege contra erro de digitação no nome do campo).

## 2. Campos por tipo de conteúdo

O = obrigatório, R = recomendado, — = não se aplica.

| Campo | guia | oportunidade (ex.: estágio) | evento (ex.: inscrição, prova, olimpíada) |
|---|---|---|---|
| `id`, `tipo`, `categoria`, `titulo`, `resumo`, `publico`, `exemplo`, `validade_dias` | O | O | O |
| `fonte_url`, `fonte_nome` | O | O (em estágio: R) | O |
| `origem_referencia`, `responsavel_cadastro` | O | O | O |
| `verificado_em` | O para aparecer em release | O para aparecer em release | O para aparecer em release |
| `inscricao_inicio` | — | R | R |
| `inscricao_fim` | — | O (ou `data_a_confirmar: true`) | O (ou `data_a_confirmar: true`) |
| `data_a_confirmar` | — | quando a data oficial não saiu | quando a data oficial não saiu |
| `etapas` (lista) | R | R | R |
| `requisitos` (lista) | R | R | R |
| `interesses` (lista) | R | R | R |
| `local` | — | R | R |
| `destaque` | opcional (vai para "Destaques" na Início) | opcional | opcional |
| corpo (texto abaixo do cabeçalho) | O | O | O |

Interesses aceitos: `olimpiadas`, `estagios`, `enem`, `faculdades`, `cursos`, `tecnologia`, `ciencias`, `arte_cultura`. Eles só mudam a ordem no app; nunca escondem item.

## 3. Validade sugerida (ESTIMATIVA)

Valores de partida, **ESTIMATIVA** do assistente, para você ajustar. Quanto mais o assunto muda, menor a validade.

| Categoria | guia | oportunidade / evento |
|---|---|---|
| ENEM | 180 dias (ESTIMATIVA) | 30 dias (ESTIMATIVA) |
| SISU e Prouni | 180 dias (ESTIMATIVA) | 15 dias (ESTIMATIVA) |
| UECE | 180 dias (ESTIMATIVA) | 30 dias (ESTIMATIVA) |
| Olimpíadas | 365 dias (ESTIMATIVA) | 30 dias (ESTIMATIVA) |
| Estágio | 90 dias (ESTIMATIVA) | 15 dias (ESTIMATIVA) |
| Cursos | 365 dias (ESTIMATIVA) | 30 dias (ESTIMATIVA) |
| Faculdades | 365 dias (ESTIMATIVA) | 30 dias (ESTIMATIVA) |

Perto de um prazo, prefira validade curta e verifique de novo.

## 4. Primeiro item real: passo a passo e conferência no celular

1. Abra a fonte oficial e confira a informação. Anote o endereço da página e a data de hoje.
2. Copie o modelo de `content/_modelos/` (`modelo-guia.md` ou `modelo-oportunidade.md`) para a pasta da categoria, por exemplo `content/enem/`.
3. Renomeie o arquivo: o nome sem `.md` é o `id`. Só letras minúsculas sem acento, números e hífen. Ex.: `enem-como-se-inscrever.md`.
4. Preencha o cabeçalho:
   - `exemplo: false`;
   - `fonte_url` e `fonte_nome` com a página oficial;
   - `origem_referencia` dizendo o que você consultou (ex.: "Página oficial consultada em 30/11/2026");
   - `verificado_em` com a data de hoje e `responsavel_cadastro` com seu nome;
   - `validade_dias` (seção 3);
   - datas com hora e fuso, ou `data_a_confirmar: true`.
5. Escreva a explicação abaixo do cabeçalho. Use `## Título`, listas com `- ` e `**negrito**`.
6. Na raiz do repositório, no PowerShell:

   ```powershell
   npm run content
   ```

   Se aparecer erro, a mensagem diz o arquivo e o campo. Corrija e rode de novo, até aparecer `Conteúdo OK`.
7. Abra no celular:

   ```powershell
   npm run mobile
   ```

8. Confira no Expo Go:
   - **Explorar** > categoria do item: o item aparece na lista;
   - o selo diz **"Verificado em dd/mm/aaaa"** (e não EXEMPLO);
   - o prazo aparece certo (ou "Data a confirmar");
   - no detalhe, **"Abrir fonte oficial"** abre a página certa;
   - **"Última verificação"** mostra a data e seu nome.
9. Rode `npm run test` e, se passar, faça commit do arquivo.

Observação: enquanto a Fase 2 estiver em teste, o teste automático exige que todo item seja EXEMPLO. O primeiro item real entra quando você liberar; nesse momento o teste será ajustado.

## 5. O que trazer primeiro, por categoria

O assistente não pesquisa fonte nem dado. A lista abaixo diz **que tipo de item** trazer e em que ordem; você confirma a fonte oficial de cada um. A ordem segue o que tem prazo e mais afeta o estudante.

| Ordem | Categoria | Itens a trazer (nesta ordem) |
|---|---|---|
| 1 | ENEM | 1) guia "o que é e como se inscrever", com a página oficial do órgão responsável pelo exame; 2) evento da edição atual (inscrição), com `data_a_confirmar: true` até sair o edital |
| 2 | SISU e Prouni | 1) guia "como funciona o SISU"; 2) guia "como funciona o Prouni"; 3) evento de cada edição (inscrição), com data ou `data_a_confirmar` |
| 3 | UECE | 1) evento do vestibular atual (inscrição e prova), pela página oficial do vestibular da UECE; 2) guia de como funciona o vestibular |
| 4 | Olimpíadas | 2 ou 3 olimpíadas que mais interessam aos seus alunos, cada uma como evento com página oficial (você escolhe quais) |
| 5 | Estágio | 1 ou 2 vagas que você confirmou diretamente, com `origem_referencia` e validade curta |
| 6 | Cursos | 2 cursos (técnicos ou gratuitos) que você recomenda, com página oficial |
| 7 | Faculdades | 2 instituições da região, cada uma com a página oficial |

## 6. Editor no Windows

Qualquer editor serve. O importador aceita fim de linha do Windows (CRLF) e arquivo salvo com BOM.
