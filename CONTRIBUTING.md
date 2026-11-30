# Como contribuir

> ⚠️ **O REPOSITÓRIO É PÚBLICO.** Tudo o que você enviar (código, commits, comentários, nome de usuário) fica visível na internet. Nunca envie senha, chave, `.env` ou dado pessoal. A verificação automática falha se um `.env`, um `node_modules` ou uma pasta gerada entrar no Git.

Guia completo: [`docs/GUIA-DA-EQUIPE.md`](docs/GUIA-DA-EQUIPE.md). Resumo:

1. **Uma tarefa por branch.** Abra (ou pegue) uma issue com o modelo "Tarefa". Tarefas em [`docs/TAREFAS.md`](docs/TAREFAS.md).
2. **Branch a partir da `main` atualizada:** `tarefa/<código>-<resumo>` ou `defeito/<resumo>`, minúsculas, sem acento, com hífen.
3. **Commits pequenos** com mensagem em português que diz o que mudou.
4. **Antes de enviar:** `npm run test` e `npm run typecheck`, na raiz.
5. **PR pequeno**, preenchendo o modelo (lista da definição de pronto).
6. **Revisão do professor** antes do merge. Sem push direto na `main`. **Nunca `git push --force`.**

Regras que não se negociam (o motivo de cada uma está no guia, seção e):
- não inventar dado real;
- nada de dado pessoal de estudante;
- contraste e acessibilidade;
- texto branco sobre laranja é proibido;
- nenhum segredo no repositório;
- nada é "validado" sem teste em aparelho.

Usando agente de IA? Cole antes o [`docs/PROMPT-BASE.md`](docs/PROMPT-BASE.md).
