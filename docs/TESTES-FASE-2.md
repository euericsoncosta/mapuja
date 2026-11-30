# Testes da Fase 2 em Android real (até 15 minutos)

Anote **OK** ou o problema em cada linha. Nada da Fase 2 conta como "validado" sem este roteiro.

Aparelho: __________  Android: ____  Expo Go: ____  Data: ____

## 0. Preparar (2 min)

```powershell
git checkout claude/fase-2-conteudo
```

```powershell
npm run setup
```

```powershell
npm run mobile
```

Para ver o **primeiro acesso**: no Android, **Configurações > Apps > Expo Go > Armazenamento > Limpar dados**, depois abra o QR code de novo.

## 1. Primeiro acesso em 2 passos (2 min)

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| 1.1 | Abrir o app | "Passo 1 de 2: Em que etapa você está?" | |
| 1.2 | Escolha "Ensino médio" e Continuar | "Passo 2 de 2: Quais são seus interesses?" (com acento) | |
| 1.3 | Marque Olimpíadas e Ciências e toque em Concluir | Abre a Início | |
| 1.4 | Feche o Expo Go e abra de novo | **Não** pergunta de novo (ficou guardado no aparelho) | |
| 1.5 | Nenhum campo pede nome, e-mail, idade ou outro dado pessoal | | |

## 2. Início (2 min)

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| 2.1 | Topo | Mascote, "Olá!", busca | |
| 2.2 | Destaques | Até 3 cartões com selo EXEMPLO | |
| 2.3 | Prazos próximos | Cartões com "Data fictícia de EXEMPLO: …/2099"; **nenhum** diz "Inscrições abertas" | |
| 2.4 | Para descobrir | Sugere uma categoria fora dos seus interesses; o botão abre o Explorar já filtrado | |
| 2.5 | Busque `estagio` e toque em Buscar | Abre o Explorar com os 2 estágios | |

## 3. Explorar (3 min)

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| 3.1 | Sem filtros | "14 itens"; os de Olimpíadas/Ciências aparecem primeiro (seus interesses) | |
| 3.2 | Categorias | 7 categorias em grade (Cursos e Faculdades separadas); tocar filtra, tocar de novo tira o filtro | |
| 3.3 | Etapa "Ensino fundamental" | Só itens para fundamental | |
| 3.4 | Situação | Opção "EXEMPLO" filtra tudo (todos são EXEMPLO nesta fase) | |
| 3.5 | Busca `CIÊNCIAS` e depois `ciencias` | Mesmo resultado | |
| 3.6 | Busca `xyz` | Estado vazio "Nada encontrado" com "Limpar filtros", que funciona | |

## 4. Detalhe (2 min)

Abra "EXEMPLO: olimpíada fictícia de ciências".

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| 4.1 | Topo | Selo EXEMPLO, título, resumo, "Para: …" | |
| 4.2 | Seções | Explicação, Etapas (numeradas), Requisitos, Datas ("Datas fictícias de EXEMPLO"), Fonte | |
| 4.3 | Fonte | "Abrir fonte (site de exemplo)" abre o navegador; "Última verificação: não verificado (item EXEMPLO)" | |
| 4.4 | Modo avião ligado, abra outro detalhe | Aviso "Sem conexão. O link da fonte precisa de internet…"; o resto da página aparece | |
| 4.5 | Ainda em modo avião, volte à Início | Aviso de sem conexão no topo; conteúdo todo aparece. Desligue o modo avião | |
| 4.6 | Não existe botão "Salvar" | | |

## 5. Perfil (1 min)

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| 5.1 | Minhas escolhas | Mostra etapa e interesses; "Alterar etapa e interesses" muda a ordem no Explorar | |
| 5.2 | Como ler os selos | Verificado, Verificação vencida, Data a confirmar, EXEMPLO, explicados em texto | |

## 6. Fonte 150%, 360 dp e TalkBack (5 min)

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| 6.1 | Fonte no máximo: primeiro acesso, Explorar, detalhe | Nada cortado; chips e categorias quebram linha; sem rolagem para o lado | |
| 6.2 | Menor largura 360 dp: Explorar | Grade de categorias em 2 colunas, sem rolagem horizontal | |
| 6.3 | TalkBack no primeiro acesso | Opções lidas como "botão de opção" / "caixa de seleção", com marcado ou não | |
| 6.4 | TalkBack no Explorar | Categoria lida com "selecionado"; contagem de itens anunciada ao filtrar | |
| 6.5 | TalkBack no detalhe | Títulos das seções lidos como cabeçalho; mascote nunca é lido | |

## Resultado

- [ ] Tudo OK
- [ ] Problemas (descreva acima e me envie)
