# Guia da equipe

Para quem vai continuar o Mapuja. Você precisa saber o básico de JavaScript, Node, Express e Git. Não precisa conhecer o projeto: este guia explica tudo.

> ⚠️ **O REPOSITÓRIO É PÚBLICO.** Qualquer pessoa na internet vê o código, os commits, os comentários e o seu nome de usuário. **Nunca** coloque senha, chave, arquivo `.env`, dado pessoal ou print com dado pessoal. Se publicar um segredo por engano, avise o professor na hora: apagar não basta, o segredo precisa ser trocado. A verificação automática falha se um `.env`, um `node_modules` ou uma pasta gerada entrar no Git.

Leia nesta ordem: este guia, depois `docs/ESTADO.md` (onde estamos), depois `docs/PLANO.md` (para onde vamos) e `docs/TAREFAS.md` (o que fazer).

---

## a) O que é o Mapuja

Um aplicativo de celular (Android) para estudantes do **ensino fundamental, do ensino médio e jovens adultos**. Ele reúne informação confiável sobre ENEM, SISU, Prouni, UECE, olimpíadas, estágio, cursos e faculdades, e ajuda a planejar.

A jornada do estudante tem quatro passos:

| Passo | O que o estudante faz | Onde no app |
|---|---|---|
| **Descobrir** | Vê destaques, prazos próximos e sugestões | aba Início |
| **Entender** | Lê guias e oportunidades com fonte oficial e data de verificação | aba Explorar e tela de detalhe |
| **Escolher** | Salva o que interessa | botão Salvar e lista de Salvos |
| **Planejar** | Organiza compromissos e objetivos | aba Agenda |

O app funciona **sem internet** e **sem login**. Tudo o que o estudante cria (salvos, agenda, objetivos) fica **só no celular dele**.

---

## b) Como rodar no Windows, do zero

Todos os comandos rodam no **PowerShell**, na **pasta raiz** do repositório (a pasta `mapuja`, onde fica o `package.json` principal). Nunca entre em `apps\mobile` para rodar comandos.

### 1. Instalar (uma vez só)

1. **Node.js 22 LTS** ou mais novo: https://nodejs.org (botão "LTS"). Instale com as opções padrão.
2. **Git**: https://git-scm.com/download/win
3. No celular Android: **Expo Go**, pela Play Store, atualizado.
4. Feche e abra o PowerShell e confira:

```powershell
node -v
```

Precisa aparecer `v22.13` ou maior.

### 2. Baixar o projeto

```powershell
git clone https://github.com/euericsoncosta/mapuja.git
```

```powershell
cd mapuja
```

```powershell
git checkout main
```

O `git checkout main` garante que você está no branch certo: enquanto o branch padrão do GitHub não for a `main`, o clone abre outro branch (PLANO, pergunta D2).

### 3. Instalar dependências e gerar o conteúdo

```powershell
npm run setup
```

No fim aparece `Conteúdo OK: 14 item(ns) (14 EXEMPLO)`.

### 4. Conferir que está tudo certo

```powershell
npm run test
```

```powershell
npm run typecheck
```

Os dois precisam terminar sem `fail` e sem `error`.

### 5. Abrir no celular

Computador e celular na **mesma rede Wi-Fi**.

```powershell
npm run mobile
```

Aparece um QR code. No celular, abra o Expo Go > **Scan QR code**. Se o Windows perguntar sobre o firewall, permita o Node.js em **redes privadas**.

### Erros mais comuns

| O que aparece | Causa | Solução |
|---|---|---|
| `npm : ... a execução de scripts foi desabilitada neste sistema` | Política do PowerShell | Rode uma vez `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` e responda `S` |
| `npm error code ENOENT ... Could not read package.json` | Você está na **pasta errada** | Volte para a raiz: `cd` até a pasta `mapuja` e confira com `Test-Path package.json` (precisa dar `True`) |
| `EBADENGINE`, `Unsupported engine` ou erros estranhos do Expo | **Node antigo** | Instale o Node 22 LTS; feche e abra o PowerShell; `node -v` |
| Teste `node_modules instalado tem uma única cópia de react` falha | Pasta `node_modules` velha ou misturada | Reinstale do zero (abaixo) |
| Erros estranhos depois de trocar de branch | Dependências desatualizadas | Reinstale do zero (abaixo) |
| `Conteúdo com N erro(s). Nada foi gerado.` | Arquivo em `content/` com campo errado | Leia a mensagem: ela diz o arquivo e o campo. Ver `docs/GUIA-CURADOR.md` |
| Git avisa `LF will be replaced by CRLF` | **Fim de linha** do Windows | Pode ignorar: o `.gitattributes` guarda tudo com LF e o importador aceita CRLF. Se algum arquivo ficou misturado, rode `git add --renormalize .` |
| O Expo Go não conecta, ou fica carregando para sempre | **Celular fora da mesma rede** (comum em rede de escola) | Use `npm run mobile:tunel`. Na primeira vez ele pede para instalar o `@expo/ngrok`; responda `Y` |
| Expo Go diz que o projeto usa um SDK não suportado | Expo Go desatualizado | Atualize o Expo Go na Play Store (o projeto usa o SDK 58) |
| `Port 8081 is being used` | Outro servidor do Expo aberto | Feche o outro PowerShell, ou aceite a porta que ele oferecer |

Reinstalar do zero:

```powershell
Remove-Item -Recurse -Force node_modules, apps\mobile\node_modules -ErrorAction SilentlyContinue
```

```powershell
npm run setup
```

---

## c) Mapa do repositório

```
mapuja/
├─ apps/
│  ├─ mobile/                app do estudante (Expo, React Native, TypeScript)
│  │  ├─ src/app/            TELAS. Cada arquivo é uma rota (Expo Router)
│  │  │  ├─ (abas)/          as 4 abas: index (Início), explorar, agenda, perfil
│  │  │  ├─ item/[id].tsx    detalhe de um conteúdo
│  │  │  ├─ compromisso/     criar e editar compromisso
│  │  │  ├─ objetivo/        criar e editar objetivo
│  │  │  ├─ boas-vindas.tsx  primeiro acesso (etapa e interesses)
│  │  │  └─ salvos.tsx, sugestao/, estados.tsx (demonstração só em desenvolvimento)
│  │  ├─ src/componentes/    peças reutilizáveis: Botao, Campo, Cartao, Chip, selos, Calendario…
│  │  ├─ src/conteudo/       lê o conteúdo empacotado; busca, filtros, situação (selos)
│  │  ├─ src/dados/          dados do estudante no aparelho: esquema, migração, agenda, objetivos
│  │  ├─ src/preferencias/   etapa de ensino e interesses
│  │  ├─ src/tema/           cores, medidas e contraste (tokens.ts, contraste.ts)
│  │  ├─ src/__tests__/      testes do app (Jest)
│  │  └─ assets/mascote/     imagens do mascote (provisório)
│  └─ api/                   reservado para a API (ainda vazio na main; ver PLANO, B2)
├─ content/                  CONTEÚDO em Markdown + YAML (um arquivo por item)
│  ├─ categorias.yaml        lista das 7 categorias
│  └─ _modelos/              modelos para o curador (não são importados)
├─ scripts/
│  ├─ conteudo/              importador do conteúdo e seus testes
│  └─ verificar/             testes: React duplicado e arquivos proibidos no Git
├─ design/mascote/           mascote em SVG e PNG
├─ docs/                     ESTADO, PLANO, guias, roteiros de teste
└─ .github/                  modelos de PR e issue, verificação automática
```

### Onde mexer para cada tipo de tarefa

| Tarefa | Onde |
|---|---|
| Mudar uma tela | `apps/mobile/src/app/...` |
| Criar ou ajustar um componente visual | `apps/mobile/src/componentes/` |
| Mudar uma cor, medida ou fonte | `apps/mobile/src/tema/tokens.ts`; se a cor for de texto ou de borda, acrescente o par em `contraste.ts` |
| Mudar busca, filtros ou ordem | `apps/mobile/src/conteudo/busca.ts` |
| Mudar a regra de um selo (vencido, EXEMPLO…) | `apps/mobile/src/conteudo/situacao.ts` e `scripts/conteudo/importar.mjs` (as duas precisam concordar) |
| Mudar o que fica guardado no celular | `apps/mobile/src/dados/esquema.ts`. **Mudou o formato? Crie uma nova versão e uma migração com teste** |
| Acrescentar ou corrigir conteúdo | `content/` (só o curador decide o que é real; ver `docs/GUIA-CURADOR.md`) |
| Regra de validação do conteúdo | `scripts/conteudo/importar.mjs` e `importar.test.mjs` |
| Documentação | `docs/`; o estado sempre em `docs/ESTADO.md` |

---

## d) Como o conteúdo funciona

1. Cada item é um arquivo `.md` em `content/<categoria>/`. Em cima fica o **cabeçalho YAML** (entre linhas `---`) com os campos; embaixo, o texto em Markdown.
2. `npm run content` roda o **importador** (`scripts/conteudo/importar.mjs`). Ele lê todos os arquivos, confere as regras e gera `apps/mobile/src/conteudo/gerado.json`. Se houver erro, **nada é gerado** e a mensagem diz o arquivo e o campo.
3. O app lê esse JSON e funciona **offline**. Ele não busca nada na internet.

### Selos

Cada item mostra em texto, nunca só pela cor, se a informação é confiável:

| Selo | Quando aparece | Pode aparecer como "inscrições abertas"? |
|---|---|---|
| **Verificado em dd/mm/aaaa** | O curador conferiu na fonte e a verificação está dentro da validade (`verificado_em` + `validade_dias`) | Sim, se a data de inscrição estiver valendo |
| **Verificação vencida** | Passou da validade | **Nunca** |
| **EXEMPLO** | Item fictício (`exemplo: true`), usado para testar telas. Datas em 2099, links `example.org` | **Nunca** |
| **Aguardando verificação** | Item real ainda sem `verificado_em`. Aparece **só em desenvolvimento**; na versão de loja fica escondido | **Nunca** |
| **Data a confirmar** | Item já verificado, mas a data oficial ainda não saiu (`data_a_confirmar: true`). O app **nunca inventa data** | **Nunca** |

Hoje **todo o conteúdo é EXEMPLO**. Item real só entra pelas mãos do curador (o professor responsável).

---

## e) Regras que não se negociam

| Regra | Por quê |
|---|---|
| **Não inventar dado real** (vaga, prazo, data, link, regra) | Um estudante pode perder um prazo de verdade por causa de um dado inventado |
| **Nada de dado pessoal de estudante** (nome completo, CPF, endereço, localização precisa) | São dados de menores, protegidos por lei (LGPD); a conta só vem depois de revisão jurídica |
| **Contraste e acessibilidade** (4,5:1 para texto, alvos de 48 dp, fonte a 150%, TalkBack) | O app precisa servir para quem enxerga pouco ou usa leitor de tela |
| **Texto branco sobre laranja é proibido** | Dá contraste de 2,56:1, abaixo do mínimo; use marinho sobre laranja |
| **Nenhum segredo no repositório** (senha, chave, `.env`) | **O repositório é público**; um segredo publicado precisa ser trocado na hora |
| **Nada é "validado" sem teste em aparelho** | Teste automático passando não prova que a tela funciona no celular de verdade |

---

## f) Fluxo de trabalho

1. **Uma tarefa por branch.** Pegue a tarefa em `docs/TAREFAS.md` ou numa issue.
2. **Atualize a `main` e crie o branch:**

```powershell
git checkout main
```

```powershell
git pull
```

```powershell
git checkout -b tarefa/T03-busca-por-requisito
```

   Nome do branch: `tarefa/<código>-<resumo-curto>` ou `defeito/<resumo-curto>`, em minúsculas, sem acento, com hífen.

3. **Commits pequenos**, com mensagem em português que diga o que mudou: `Busca: acha itens pelos requisitos`. Uma linha de até cerca de 70 caracteres; se precisar, explique o motivo numa segunda parte.
4. **Antes de enviar:** `npm run test` e `npm run typecheck`.
5. **Envie o branch e abra um PR pequeno** (de preferência menos de 300 linhas mudadas), preenchendo o modelo:

```powershell
git push -u origin tarefa/T03-busca-por-requisito
```

6. **O professor revisa.** Só ele faz o merge. Ninguém faz push direto na `main`, e **nunca** se usa `git push --force`.
7. Pediram mudança? Faça novos commits **no mesmo branch** e envie de novo. Não abra outro PR.

---

## g) Definição de pronto

Uma tarefa só está pronta quando:

- [ ] `npm run test` passa (copie o resumo da saída no PR);
- [ ] `npm run typecheck` passa;
- [ ] se mexeu em tela: o roteiro manual foi executado num celular Android real (ou o PR diz claramente que **não** foi);
- [ ] se mexeu em cor, texto ou toque: contraste, fonte a 150% e alvos de 48 dp conferidos;
- [ ] `docs/ESTADO.md` atualizado se a tarefa muda o que está pronto ou validado;
- [ ] nenhum segredo, nenhum dado real inventado, nenhum dado pessoal.

---

## h) Como testar

### Comandos (sempre da raiz)

| Comando | O que roda |
|---|---|
| `npm run test` | tudo: importador, verificação de dependências e testes do app |
| `npm run typecheck` | confere os tipos do TypeScript do app |
| `npm run content` | só valida e gera o conteúdo |

### Como ler uma falha

Exemplo real: alguém acrescentou em `apps/mobile/src/__tests__/busca.test.ts` um caso dizendo que buscar `TECNOLOGIA` deveria achar a olimpíada. O teste falhou assim:

```
FAIL src/__tests__/busca.test.ts
  ● busca sem acento › "TECNOLOGIA"
    expect(received).toEqual(expected) // deep equality
    - Expected  - 1
    + Received  + 1
      Array [
    -   "olimpiada",
    +   "estagio-ti",
      ]
    > 102 |     expect(buscar(itens, termo).map((i) => i.id)).toEqual(esperado);
      at toEqual (src/__tests__/busca.test.ts:102:51)
```

Como ler:
- `FAIL src/__tests__/busca.test.ts`: o arquivo de teste que falhou.
- `● busca sem acento › "TECNOLOGIA"`: o grupo (`describe`) e o caso que falhou.
- `- Expected` / `+ Received`: o que o teste esperava (`olimpiada`) e o que o código devolveu (`estagio-ti`).
- `> 102 |`: a linha do teste.

Aqui quem estava errado era o **teste**: o item "Estágio em Tecnologia" é o certo. Antes de "consertar" o código, pergunte sempre: o teste está certo?

Para rodar um teste só, da raiz:

```powershell
npm run test -w apps/mobile -- busca.test.ts -t TECNOLOGIA
```

### Como escrever um teste novo

Os testes do app ficam em `apps/mobile/src/__tests__/` e usam Jest. O jeito mais simples é acrescentar uma linha num teste que já existe. Em `busca.test.ts`:

```ts
describe('busca sem acento', () => {
  it.each([
    ['estagio', ['estagio-ti']],
    ['ESTÁGIO', ['estagio-ti']],
    // novo caso: maiúsculas sem acento também acham
    ['TECNOLOGIA', ['estagio-ti']],
  ])('"%s"', (termo, esperado) => {
    expect(buscar(itens, termo).map((i) => i.id)).toEqual(esperado);
  });
});
```

Regras para testes:
- dados de teste são **fictícios** e ficam no próprio teste;
- um teste confere **uma** ideia; o nome diz qual;
- teste de tela usa `@testing-library/react-native` (ver `componentes.test.tsx`; `render` e `fireEvent` precisam de `await`);
- teste do importador fica em `scripts/conteudo/importar.test.mjs` e usa o executor do próprio Node (`node:test`).

---

## Cuidados para a equipe

Os três pontos em que é mais fácil errar sem perceber.

### 1. Dados guardados no celular (`apps/mobile/src/dados/esquema.ts`)

O que está em jogo: a agenda, os objetivos e os salvos do estudante. Eles existem **só no celular**, não há cópia em lugar nenhum.

- **NÃO faça:**
  - renomear, remover ou mudar o tipo de um campo de `DadosLocais` sem criar a versão seguinte (`VERSAO_ATUAL + 1`) e uma migração em `MIGRACOES`;
  - "limpar" dados estranhos apagando o registro inteiro;
  - testar só com dados novos.
- **Faça:** nova versão, migração e teste em `src/__tests__/migracao.test.ts`, que parte de dados da versão anterior e confere que nada se perdeu. Peça revisão do professor.
- **Como perceber que errou:**
  - o teste de migração falha;
  - no celular, depois de atualizar o app, a agenda aparece vazia ou volta o primeiro acesso;
  - o app mostra "Seus dados foram gravados por uma versão mais nova" quando não deveria.

### 2. Regras de selo e situação em mais de um lugar

O que está em jogo: um item vencido, EXEMPLO ou não verificado aparecer como "inscrições abertas" e o estudante confiar numa data errada.

- **NÃO faça:** mudar uma regra de selo só em `scripts/conteudo/importar.mjs` ou só em `apps/mobile/src/conteudo/situacao.ts` (ou só na API). Hoje as regras estão repetidas; a tarefa T10b junta tudo num pacote só.
- **Faça:** mudar a regra no pacote compartilhado (depois da T10b) ou nos dois lugares ao mesmo tempo, com testes nos dois, e citar no PR.
- **Como perceber que errou:**
  - um item EXEMPLO ou vencido aparece com o selo "Inscrições abertas";
  - o importador aceita um item que o app mostra de um jeito diferente do esperado;
  - depois da T10b, o teste de equivalência falha.

### 3. Segurança da API e do painel (Etapa P1 em diante)

O que está em jogo: o login do curador e a confiança no conteúdo publicado, num repositório público.

- **NÃO faça:**
  - commitar `.env`, senha de banco ou chave;
  - criar rota de curador sem exigir login;
  - guardar senha sem hash forte;
  - mostrar no erro se o e-mail existe;
  - abrir CORS para qualquer origem;
  - colocar a API ou o painel na internet (por enquanto o uso é **só local**).
- **Faça:** segredos só em variáveis de ambiente (`.env` fora do Git, `.env.example` sem valores reais); um teste de "sem login responde 401" para cada rota de curador; revisão do professor nas tarefas T16 a T19.
- **Como perceber que errou:**
  - a verificação automática falha no passo "Arquivos proibidos no Git";
  - o GitHub bloqueia o push por segredo (Push protection);
  - uma rota de curador responde sem cookie de sessão;
  - a mensagem de login muda conforme o e-mail existe ou não.

---

## i) Glossário

| Termo | Significado |
|---|---|
| **Curador** | Quem confere a informação na fonte oficial e decide o que é publicado. Hoje, o professor responsável |
| **EXEMPLO** | Item fictício para testar telas. Nunca vale como informação real |
| **Verificação** | Conferência do curador na fonte; tem data (`verificado_em`) e validade (`validade_dias`) |
| **Vencido** | Item cuja verificação passou da validade |
| **Data a confirmar** | Item conferido, mas sem data oficial divulgada ainda |
| **Aguardando verificação** | Item real ainda não conferido; só aparece em desenvolvimento |
| **Importador** | Script que valida `content/` e gera o conteúdo do app (`npm run content`) |
| **Token (de design)** | Valor nomeado de cor ou medida em `tema/tokens.ts`, como `marinho` e `laranja` |
| **Contraste** | Diferença de luminosidade entre texto e fundo; mínimo de 4,5:1 para texto |
| **dp** | Unidade de medida de tela no Android; o alvo de toque mínimo é 48 dp |
| **TalkBack** | Leitor de tela do Android |
| **Expo Go** | App que abre o projeto no celular durante o desenvolvimento |
| **Build de release** | Versão final do app, como iria para a loja (ainda não existe) |
| **Esquema versionado** | Formato dos dados guardados no celular, com número de versão e migração entre versões |
| **Migração** | Código que converte dados de uma versão antiga para a nova, sem perder nada |
| **PR (pull request)** | Pedido para juntar um branch na `main`, revisado pelo professor |
| **Monorepo** | Um repositório com vários projetos (app, API, painel) |
| **Fortaleza (fuso)** | Todas as datas do app usam o horário de Fortaleza (UTC-3) |
