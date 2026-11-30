# Mapuja

Aplicativo para estudantes reunirem informação confiável sobre ENEM, SISU, Prouni, UECE, olimpíadas, estágio, cursos e planejamento.

## Comece por aqui

Chegou agora no projeto? Leia **[`docs/GUIA-DA-EQUIPE.md`](docs/GUIA-DA-EQUIPE.md)**. Ele explica o que é o Mapuja, como rodar no Windows do zero, onde fica cada coisa, as regras e o fluxo de trabalho.

Depois:
- [`docs/ESTADO.md`](docs/ESTADO.md): onde o projeto está (fonte única de verdade)
- [`docs/PLANO.md`](docs/PLANO.md): decisões fechadas, próximos passos e perguntas abertas
- [`docs/TAREFAS.md`](docs/TAREFAS.md): tarefas pequenas para a equipe (comece pelas ⭐)
- [`CONTRIBUTING.md`](CONTRIBUTING.md): fluxo de branch e PR
- [`docs/PROMPT-BASE.md`](docs/PROMPT-BASE.md): texto para colar ao usar agente de IA

Outros documentos:
- Estado do projeto (fonte única de verdade): [`docs/ESTADO.md`](docs/ESTADO.md)
- Plano: [`docs/PLANO.md`](docs/PLANO.md)
- Roteiro de teste no celular: [`docs/TESTES-FASE-1.md`](docs/TESTES-FASE-1.md)
- Como cadastrar conteúdo: [`docs/GUIA-CURADOR.md`](docs/GUIA-CURADOR.md)

## Passo a passo no Windows (PowerShell)

Todos os comandos rodam na **pasta raiz** do repositório. Não é preciso entrar em subpastas.

### 1. Instalar o que falta (uma vez só)

1. **Node.js 22 LTS** ou mais novo: baixe em https://nodejs.org (versão "LTS") e instale com as opções padrão.
2. **Git**: https://git-scm.com/download/win
3. No celular Android: instale o **Expo Go** pela Play Store (atualizado).
4. Feche e abra o PowerShell de novo. Confira:

```powershell
node -v
```

Precisa mostrar `v22.13` ou maior.

> Se o PowerShell disser que "a execução de scripts foi desabilitada" ao rodar `npm`, rode uma vez:
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` e responda `S`.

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

### 3. Instalar dependências e gerar o conteúdo

```powershell
npm run setup
```

No fim deve aparecer `Conteúdo OK: 14 item(ns) (14 EXEMPLO)`.

> **Reinstalar do zero** (quando um teste avisar que há cópias duplicadas do React, ou ao trocar de fase):
>
> ```powershell
> Remove-Item -Recurse -Force node_modules, apps\mobile\node_modules -ErrorAction SilentlyContinue
> ```
>
> e depois `npm run setup` de novo.

### 4. Abrir no celular

Computador e celular na **mesma rede Wi-Fi**.

```powershell
npm run mobile
```

1. Aparece um QR code no PowerShell.
2. No celular, abra o **Expo Go** e toque em **Scan QR code**. Aponte para o QR code.
3. Se o Windows perguntar sobre o firewall para o Node.js, permita em **redes privadas**.

Se o celular não conectar (rede da escola, por exemplo), pare com `Ctrl+C` e use o modo túnel:

```powershell
npm run mobile:tunel
```

Na primeira vez ele pode pedir para instalar um complemento (`@expo/ngrok`); responda `Y`.

Se o Expo Go disser que a versão do projeto (SDK 58) não é compatível, atualize o Expo Go na Play Store.

### 5. Testes automáticos

```powershell
npm run test
```

```powershell
npm run typecheck
```

## Comandos (todos da raiz)

| Comando | O que faz |
|---|---|
| `npm run setup` | instala dependências e gera o conteúdo |
| `npm run content` | valida `content/` e gera o conteúdo do app; mostra os erros, se houver |
| `npm run mobile` | gera o conteúdo e abre o servidor do Expo (QR code) |
| `npm run mobile:tunel` | o mesmo, em modo túnel |
| `npm run test` | todos os testes automáticos (inclui o que impede cópias duplicadas do React) |
| `npm run typecheck` | verificação de tipos do TypeScript |

## Estrutura

```
apps/mobile/   app (Expo, TypeScript, Expo Router)
apps/api/      reservado para a Fase 4 (vazio)
content/       conteúdo em Markdown + YAML (fonte única do conteúdo)
scripts/       importador de conteúdo e seus testes
design/        mascote (provisório)
docs/          estado, plano, testes, guia do curador
```
