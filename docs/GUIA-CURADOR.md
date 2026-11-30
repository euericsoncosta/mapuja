# Guia do curador

Como cadastrar conteúdo real no Mapuja. Regras completas: `docs/PLANO.md`, seção 2.

## Passo a passo

1. Copie um modelo de `content/_modelos/` (`modelo-guia.md` ou `modelo-oportunidade.md`).
2. Cole na pasta da categoria (`content/enem/`, `content/estagio/`, …). As categorias estão em `content/categorias.yaml`.
3. Renomeie o arquivo: o nome (sem `.md`) é o `id`. Só letras minúsculas sem acento, números e hífen. Ex.: `estagio-empresa-x-2026.md`.
4. Preencha o cabeçalho (entre as linhas `---`) e escreva o texto embaixo.
5. Na raiz, rode `npm run content`. Se houver erro, a mensagem diz o arquivo e o campo. Corrija e rode de novo.

## Regras que o importador cobra

- `exemplo: false` só para informação que **você verificou**. Tudo o que não foi verificado fica `exemplo: true` e aparece com o selo EXEMPLO.
- Item real precisa de **rastreabilidade**: `origem_referencia` (de onde veio), `responsavel_cadastro` (quem cadastrou) e `verificado_em` (data da última verificação, AAAA-MM-DD).
- Sem `verificado_em`, o item fica "Aguardando verificação": aparece **só no app em desenvolvimento** (Expo Go) e **fica oculto na versão de loja**.
- Já verificou, mas a data oficial ainda não saiu? Use `data_a_confirmar: true` e **não** preencha datas. O app mostra "Data a confirmar" com a fonte, nunca como aberto. Passado `validade_dias` depois de `verificado_em`, aparece como "Verificação vencida". **Nos dois casos, e em todo EXEMPLO, ele nunca aparece como aberto.**
- `fonte_url` é obrigatório e precisa ser `https://`, exceto em estágio (não há fonte oficial automática; a origem vai em `origem_referencia`).
- Prazos sempre com hora e fuso: `2026-12-15T23:59:00-03:00` (horário de Fortaleza).
- `local`: só `online: true` ou `uf` (ex.: `CE`) e `municipio`. Endereço e coordenadas são recusados.
- Item EXEMPLO só pode apontar para `example.org`, `example.com` ou `example.net`.

## Editor no Windows

Qualquer editor serve. O importador aceita fim de linha do Windows (CRLF) e arquivo salvo com BOM.
