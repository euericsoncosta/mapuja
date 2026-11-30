# Configurar o GitHub para a equipe

Passo a passo para o **professor responsável** fazer no site do GitHub. O assistente não altera configurações do repositório.

O repositório `euericsoncosta/mapuja` é **público**: proteção de branch e verificação automática funcionam no plano gratuito. Lembre os alunos de que tudo o que eles publicarem (código, comentários, nome de usuário) fica visível para qualquer pessoa.

## 1. Tornar a `main` o branch padrão (fazer primeiro)

**Conferido em 30/11/2026, depois do aviso de troca: o branch padrão ainda é `claude/compassionate-knuth-ol57yc`** (Fase 0). Um clone sem `-b` abriu esse branch, e a API do GitHub mostra o mesmo. Quem clona cai nele, e não na `main`. Provavelmente a troca não foi confirmada na última janela.

1. No repositório: **Settings > General**.
2. Em **Default branch**, clique no ícone de trocar (duas setas).
3. Escolha `main` e confirme em **Update** e depois em **I understand, update the default branch**. A troca só vale depois desse segundo botão.
4. Confira: na página inicial do repositório, o seletor de branch deve mostrar `main`. Ou, no PowerShell, numa pasta vazia:

```powershell
git clone https://github.com/euericsoncosta/mapuja.git conferencia
```

```powershell
git -C conferencia branch --show-current
```

O resultado precisa ser `main`.

## 2. Proteger a `main`

1. **Settings > Branches > Add branch protection rule** (ou, na tela nova, **Settings > Rules > Rulesets > New branch ruleset**, com alvo `main`).
2. Em **Branch name pattern**, escreva `main`.
3. Marque:
   - **Require a pull request before merging**
     - **Require approvals**: `1`
     - **Dismiss stale pull request approvals when new commits are pushed**
   - **Require status checks to pass before merging**
     - **Require branches to be up to date before merging**
     - Na busca, adicione `Verificação (ubuntu-latest)` e `Verificação (windows-latest)`. Esses nomes só aparecem depois que a verificação rodar uma vez (seção 4).
   - **Require conversation resolution before merging**
   - **Do not allow bypassing the above settings**
4. Deixe **desmarcados**: **Allow force pushes** e **Allow deletions**.
5. Salve em **Create** (ou **Save changes**).

Efeito: ninguém, nem você, empurra direto na `main` nem faz force push; todo merge passa por PR aprovado e com a verificação verde.

Atenção: com "1 aprovação" e "não permitir contornar", **um PR seu também precisa de aprovação de outra pessoa com acesso de escrita**. Se preferir aprovar sozinho os seus PRs, deixe **Do not allow bypassing** desmarcado. Nesse caso o administrador pode contornar a regra, e a disciplina fica por sua conta.

## 3. Acesso dos alunos

Num repositório de **conta pessoal**, todo colaborador convidado recebe acesso de escrita (**Write**), sem papéis intermediários. Com a proteção da seção 2, isso basta: o aluno cria branches e abre PRs, mas não altera a `main` sem a sua aprovação.

Recomendado:
1. **Settings > Collaborators > Add people**: convide cada aluno.
2. Não dê papel de administrador a nenhum aluno.
3. Se quiser papéis mais finos (Read, Triage, Write, Maintain), crie uma **organização** gratuita no GitHub, transfira o repositório para ela e dê **Write** aos alunos e **Admin** só a você. É opcional.

Alternativa sem convite: os alunos trabalham em **fork** e abrem PR a partir dele. Com isso eles não precisam de acesso de escrita, mas o fluxo fica mais trabalhoso para iniciantes.

## 4. Verificação automática (GitHub Actions)

O arquivo `.github/workflows/verificacao.yml` roda, em Linux e em Windows, a cada PR e a cada merge na `main`:
- **Arquivos proibidos no Git** (`.env`, `node_modules`, cliente gerado do Prisma, conteúdo gerado do app);
- `npm ci`, `npm run typecheck` e `npm run test`.

1. **Settings > Actions > General**:
   - **Actions permissions**: "Allow all actions and reusable workflows" (ou só as do GitHub e verificadas);
   - **Fork pull request workflows from outside collaborators**: "Require approval for first-time contributors";
   - **Workflow permissions**: "Read repository contents and packages permissions".
2. Abra um PR qualquer e veja, no fim da página do PR, as verificações **Verificação (ubuntu-latest)** e **Verificação (windows-latest)**.
3. Depois que elas rodarem uma vez, volte à seção 2 e marque-as como obrigatórias.

## 5. Proteção contra segredos

**Settings > Code security**: ative **Secret scanning** e **Push protection**. Assim o GitHub bloqueia um push que contenha uma chave conhecida.

## 6. Etiquetas (labels) para as issues

**Issues > Labels > New label**: crie `tarefa`, `defeito` e `boa-primeira-tarefa`. Os modelos de issue usam as duas primeiras.

## 7. Tags das fases validadas

As tags marcam o commit que foi testado em aparelho. Comandos no `docs/ESTADO.md`.
