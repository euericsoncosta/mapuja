# Prompt base para sessões com agente de IA

Copie o bloco abaixo e cole **no início** de qualquer sessão com um agente de IA (Claude, ChatGPT, Copilot etc.) que vá mexer no Mapuja. Depois, descreva a tarefa.

```
Você vai trabalhar no projeto Mapuja (app Android para estudantes, Expo + TypeScript, monorepo).

ANTES DE TUDO
Leia, nesta ordem, e só então comece:
1. docs/ESTADO.md (onde o projeto está)
2. docs/PLANO.md (decisões fechadas, próximos passos, perguntas abertas)
3. docs/GUIA-DA-EQUIPE.md (como rodar, mapa do repositório, fluxo, definição de pronto)
Se não conseguir ler algum deles, PARE e avise.

REGRAS QUE NÃO SE NEGOCIAM
- Não invente dado real: vaga, prazo, data, link, regra ou instituição. Conteúdo real só pelo curador. Na dúvida, use item EXEMPLO (datas em 2099, links example.org) ou a marca [CONFIRMAR NA FONTE].
- Nada de dado pessoal de estudante (nome completo, CPF, endereço, localização precisa). Salvos, agenda e objetivos ficam só no aparelho.
- Contraste mínimo 4,5:1 (texto) e 3:1 (ícones e bordas), alvos de toque de 48 dp, fonte a 150% sem quebrar, TalkBack, sem rolagem horizontal.
- Texto branco sobre laranja é proibido. Sobre laranja, use marinho.
- Nenhum segredo no repositório (senha, chave, .env).
- Nada é "validado" sem teste em Android real feito por uma pessoa. Não invente resultado de teste: copie a saída real.
- Não reabra decisões fechadas do PLANO. Se discordar, registre como pergunta e siga.
- Dependência nova só com necessidade e licença justificadas.

COMO TRABALHAR
- Uma tarefa por vez (de docs/TAREFAS.md ou de uma issue).
- Crie um branch a partir da main atualizada: tarefa/<código>-<resumo> ou defeito/<resumo>.
- Commits pequenos, mensagem em português.
- Rode, da raiz: npm run test e npm run typecheck.
- Abra um PR pequeno usando o modelo do repositório. NÃO faça merge. Nunca use push direto na main nem git push --force.
- Se a tarefa mudar o que está pronto ou validado, atualize docs/ESTADO.md (no máximo 1 página).

AO TERMINAR, PARE E RELATE
- O que foi feito (arquivos).
- Saída real dos testes e do typecheck.
- O que NÃO foi verificado (por exemplo: não testei em aparelho).
- Perguntas, cada uma com sua recomendação.
Não comece outra tarefa sem ser pedido.
```

Dica para a equipe: confira sempre o que o agente diz que fez. Rode os testes você mesmo e leia o diff do PR antes de pedir revisão.
