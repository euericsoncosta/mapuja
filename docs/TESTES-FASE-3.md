# Testes da Fase 3 em Android real (até 20 minutos)

Bloco A: regressão das Fases 1 e 2 (5 min), porque a correção do React duplicado muda o que roda no aparelho.
Bloco B: Fase 3 (15 min).

Anote **OK** ou o problema em cada linha. Nada conta como "validado" sem este roteiro.

Aparelho: __________  Android: ____  Expo Go: ____  Data: ____

## 0. Preparar e passagem das escolhas da Fase 2 (3 min)

Seu celular já tem dados da Fase 2 no Expo Go. **Não limpe os dados do Expo Go** antes deste passo.

1. Ainda na versão da Fase 2 (a que está no seu celular agora), abra o app e vá em **Perfil > Minhas escolhas**. Anote:
   etapa: __________  interesses: __________________
   - Se aparecer o primeiro acesso (sem escolhas guardadas), faça as escolhas agora: "Ensino médio", "Olimpíadas" e "Ciências".
   - Se o seu computador estiver em outra versão, volte para a Fase 2 com `git checkout main`, depois `npm run setup` e `npm run mobile`.
2. No PowerShell, pare o servidor com `Ctrl+C`.
3. Troque para a Fase 3 e reinstale do zero (por causa da correção do React):

```powershell
git fetch origin
```

```powershell
git checkout claude/fase-3-planejamento
```

```powershell
Remove-Item -Recurse -Force node_modules, apps\mobile\node_modules -ErrorAction SilentlyContinue
```

```powershell
npm run setup
```

```powershell
npm run mobile
```

4. Abra o QR code no Expo Go.

| # | Esperado | Resultado |
|---|---|---|
| 0.1 | **Não** aparece o primeiro acesso | |
| 0.2 | Perfil > Minhas escolhas mostra a mesma etapa e os mesmos interesses anotados no passo 1 | |

Se aparecer o primeiro acesso, anote se o endereço do QR code (o IP) mudou entre a Fase 2 e a Fase 3: o Expo Go pode separar os dados por endereço. Me avise de qualquer forma.

## Bloco A: regressão (5 min)

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| A.1 | Perfil > **Apagar meus dados deste aparelho** > Apagar tudo (só depois do passo 0) | Volta para o primeiro acesso | |
| A.2 | Primeiro acesso: "Ensino médio", Continuar, marque Olimpíadas, Concluir | Abre a Início | |
| A.3 | Início | Mascote, "Olá!", busca, Destaques, Prazos próximos, "Para descobrir" | |
| A.4 | Explorar: busque `estagio`, depois toque em uma categoria e em uma etapa | Busca sem acento funciona; filtros funcionam; "Limpar filtros" limpa | |
| A.5 | Abra um item | Selos, explicação, etapas, datas, fonte, "Última verificação" | |
| A.6 | Fonte no máximo (Configurações > Tela > Tamanho da fonte) e percorra as 4 abas | Nada cortado; rótulos das abas legíveis; sem rolagem para o lado. Volte a fonte ao normal | |

## Bloco B: Fase 3 (15 min)

### B1. Salvar e remover (2 min)

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| B1.1 | Explorar: toque em **Salvar** no cartão "EXEMPLO: olimpíada fictícia de ciências" | O botão vira **Salvo** | |
| B1.2 | Abra outro item e toque em **Salvar** no detalhe | Vira **Salvo** | |
| B1.3 | Explorar > **Meus salvos (2)** e Perfil > **Meus salvos (2)** | A lista tem os 2 (2 toques a partir de cada aba) | |
| B1.4 | Na lista, toque em **Salvo** num item e depois em **Cancelar** | Continua salvo | |
| B1.5 | Toque de novo e escolha **Remover** | Sai da lista. Salve-o de novo para os passos seguintes | |

### B2. Sugestão de compromisso (2 min)

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| B2.1 | Abra o item salvo de olimpíada > **Adicionar à agenda** | Tela "Sem data para sugerir", explicando que a data de EXEMPLO é fictícia. **Nenhum compromisso foi criado** | |
| B2.2 | Toque em **Criar um compromisso meu** e depois em Voltar sem salvar | A Agenda continua sem esse compromisso | |
| B2.3 | Agenda > "Próximos prazos dos seus salvos" | O prazo da olimpíada aparece com borda tracejada e "(data fictícia de EXEMPLO)", **separado** dos compromissos | |

Observação: com conteúdo só EXEMPLO, o rascunho com data real não aparece no celular. Ele é coberto por teste automático e será visto quando entrar o primeiro item real.

### B3. Agenda (4 min)

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| B3.1 | Agenda | Mês atual em grade de 7 colunas, hoje destacado | |
| B3.2 | Toque num dia, depois em **Novo compromisso**: título "Prova de teste", tipo Prova, hora `08:00`, Adicionar | Aparece no dia escolhido; o dia ganha um ponto no calendário | |
| B3.3 | Novo compromisso com data `31/11/2026` | Mensagem pedindo uma data que exista; nada é criado | |
| B3.4 | Marque o compromisso como concluído | Fica riscado; o TalkBack diria "marcado" | |
| B3.5 | **Editar**: troque o título para "Prova editada" e salve | Título novo no dia | |
| B3.6 | Setas de mês: avance para o mês seguinte e use **Voltar para hoje** | Troca de mês funciona e volta | |
| B3.7 | Início | "Na sua agenda" mostra o próximo compromisso não concluído (desmarque o B3.4 para ver) | |

### B4. Objetivos (3 min)

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| B4.1 | Agenda > **Objetivos** > Novo objetivo: "Fazer o ENEM", passos "Ler o guia" e "Separar documentos" (um por linha) | Abre o objetivo com "0 de 2 passos (0%)" | |
| B4.2 | Marque "Ler o guia" | "1 de 2 passos (50%)" | |
| B4.3 | Adicione o passo "Estudar"; edite-o (lápis); remova-o (lixeira > Remover) | Progresso recalculado a cada mudança | |
| B4.4 | Volte à lista de objetivos | Barra e texto de progresso aparecem | |

### B5. Fechar e reabrir (2 min)

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| B5.1 | Feche o Expo Go (tire da lista de apps recentes) e abra o projeto de novo | Salvos, compromisso ("Prova editada"), objetivo e escolhas continuam iguais | |

### B6. Excluir e apagar (2 min)

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| B6.1 | Edite o compromisso > **Excluir compromisso** > Cancelar; depois > Excluir | Cancelar mantém; Excluir remove | |
| B6.2 | Objetivo > **Excluir objetivo** > Excluir | Some da lista | |
| B6.3 | Perfil > **Apagar meus dados deste aparelho** > Cancelar | Nada muda | |
| B6.4 | De novo > **Apagar tudo** | Volta ao primeiro acesso; depois de concluir, Salvos, Agenda e Objetivos estão vazios (com o mascote nos estados vazios) | |
| B6.5 | Feche e reabra o Expo Go | Continua vazio (o apagar foi gravado) | |

### B7. TalkBack e 360 dp (opcional, se sobrar tempo)

| # | Passo | Esperado | Resultado |
|---|---|---|---|
| B7.1 | TalkBack no calendário | Cada dia lido por extenso (ex.: "terça-feira, 1 de dezembro de 2026, hoje, 1 compromisso") | |
| B7.2 | Menor largura 360 dp na Agenda | 7 colunas cabem sem rolagem horizontal; dias fáceis de tocar | |

## Resultado

- [ ] Tudo OK
- [ ] Problemas (descreva acima e me envie)
