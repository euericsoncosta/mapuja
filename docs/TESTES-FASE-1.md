# Testes da Fase 1 em Android real (até 15 minutos)

Anote **OK** ou o problema em cada linha. Nada da Fase 1 conta como "validado" sem este roteiro.

Aparelho: __________  Android: ____  Expo Go: ____  Data: ____

## 0. Preparar (2 min)

Na raiz do repositório, no PowerShell:

```powershell
npm run mobile
```

Abra o QR code no Expo Go. O app abre na aba **Início**.

## 1. Quatro abas (2 min)

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| 1.1 | Olhe a barra de baixo | 4 abas com ícone **e** rótulo: Início, Explorar, Agenda, Perfil. Sem menu lateral | |
| 1.2 | Toque em cada aba | Explorar, Agenda e Perfil mostram "Em construção" e a fase em que chegam | |
| 1.3 | Aba ativa | Rótulo e ícone da aba ativa em laranja escuro; as outras em cinza | |

## 2. Início, busca e estado vazio (2 min)

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| 2.1 | Topo da Início | Mascote, "Olá!", "Que bom te ver por aqui!" e campo de busca | |
| 2.2 | Lista | 4 cartões, todos com o selo amarelo "EXEMPLO: não é informação real" | |
| 2.3 | Digite `estagio` na busca | Sobra só o cartão do estágio (a busca ignora acento) | |
| 2.4 | Digite `xyz` | Aparece "Nada encontrado" (estado vazio) | |

## 3. Estados e componentes (2 min)

Perfil > **Ver estados da interface**.

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| 3.1 | Ao abrir | "Carregando…" e, depois de 2 s, o estado vazio | |
| 3.2 | Toque em Erro e depois em "Tentar de novo" | Mensagem de erro; "Tentar de novo" volta para carregando | |
| 3.3 | Toque em Sem conexão | Aviso "Sem conexão. O conteúdo salvo no aparelho continua disponível." | |
| 3.4 | Selos | 4 selos com texto: Verificado em 30/11/2026, Verificação vencida, EXEMPLO, Aguardando verificação | |
| 3.5 | Campo de teste | Digitar mostra "Você digitou: …" | |
| 3.6 | Botões | Botão principal laranja com texto **marinho** (nunca branco) e contorno escuro; nenhum botão sem função | |
| 3.7 | Voltar | Seta de voltar no topo e o botão voltar do Android retornam ao Perfil | |

## 4. Fonte a 150% (2 min)

Android: **Configurações > Tela > Tamanho da fonte** no máximo (ou "Fonte e tamanho da tela"). Volte ao Expo Go.

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| 4.1 | Início, Perfil e Estados | Nenhum texto cortado ou sobreposto; cartões e botões crescem | |
| 4.2 | Barra de abas | Rótulos legíveis e não cortados (**ponto de risco**: anotar como ficou) | |
| 4.3 | Rolagem | Só vertical; nada pede rolagem para o lado | |

Volte o tamanho da fonte ao normal depois.

## 5. Tela de 360 dp (1 min)

Se o aparelho for mais largo: **Opções do desenvolvedor > Menor largura** = `360` (anote o valor original para voltar). Ou aumente **Tamanho da exibição**.

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| 5.1 | Percorra as 4 abas e Estados | Nada cortado, sem rolagem horizontal; os 4 botões de estado quebram em 2 linhas | |

## 6. TalkBack (4 min)

**Configurações > Acessibilidade > TalkBack** (ligar). Deslize para a direita para avançar.

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| 6.1 | Início | Lê "Olá!" como título; **não** lê nada sobre o mascote | |
| 6.2 | Busca | Lê "Buscar no Mapuja", campo de edição | |
| 6.3 | Cartão | Lê "Selo: EXEMPLO: não é informação real", título e resumo | |
| 6.4 | Abas | Lê o nome de cada aba e se está selecionada | |
| 6.5 | Estados | Botões lidos como "botão"; erro anunciado | |
| 6.6 | Alvos de toque | Botões, abas e campo fáceis de acertar (mínimo 48 dp) | |

Desligue o TalkBack no fim.

## Resultado

- [ ] Tudo OK
- [ ] Problemas (descreva acima e me envie)
