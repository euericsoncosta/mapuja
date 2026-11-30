-- CreateEnum
CREATE TYPE "EstadoConteudo" AS ENUM ('rascunho', 'publicado', 'arquivado');

-- CreateTable
CREATE TABLE "Categoria" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "ordem" INTEGER NOT NULL,

    CONSTRAINT "Categoria_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Conteudo" (
    "id" TEXT NOT NULL,
    "estado" "EstadoConteudo" NOT NULL DEFAULT 'rascunho',
    "tipo" TEXT NOT NULL,
    "categoriaId" TEXT NOT NULL,
    "titulo" TEXT NOT NULL,
    "resumo" TEXT NOT NULL,
    "publico" TEXT[],
    "interesses" TEXT[],
    "exemplo" BOOLEAN NOT NULL,
    "fonteUrl" TEXT,
    "fonteNome" TEXT,
    "origemReferencia" TEXT,
    "verificadoEm" TEXT,
    "responsavelCadastro" TEXT,
    "validadeDias" INTEGER NOT NULL,
    "dataAConfirmar" BOOLEAN NOT NULL DEFAULT false,
    "inscricaoInicio" TEXT,
    "inscricaoFim" TEXT,
    "local" JSONB,
    "etapas" TEXT[],
    "requisitos" TEXT[],
    "destaque" BOOLEAN NOT NULL DEFAULT false,
    "corpo" TEXT NOT NULL,
    "versao" INTEGER NOT NULL DEFAULT 1,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,
    "publicadoEm" TIMESTAMP(3),
    "removidoEm" TIMESTAMP(3),

    CONSTRAINT "Conteudo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Curador" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "senhaHash" TEXT NOT NULL,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "falhasLogin" INTEGER NOT NULL DEFAULT 0,
    "bloqueadoAte" TIMESTAMP(3),
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Curador_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Sessao" (
    "id" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "curadorId" TEXT NOT NULL,
    "criadaEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiraEm" TIMESTAMP(3) NOT NULL,
    "revogadaEm" TIMESTAMP(3),

    CONSTRAINT "Sessao_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RegistroAuditoria" (
    "id" BIGSERIAL NOT NULL,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "curadorId" TEXT,
    "acao" TEXT NOT NULL,
    "conteudoId" TEXT,
    "detalhes" JSONB,

    CONSTRAINT "RegistroAuditoria_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Conteudo_estado_atualizadoEm_idx" ON "Conteudo"("estado", "atualizadoEm");

-- CreateIndex
CREATE INDEX "Conteudo_estado_removidoEm_idx" ON "Conteudo"("estado", "removidoEm");

-- CreateIndex
CREATE UNIQUE INDEX "Curador_email_key" ON "Curador"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Sessao_tokenHash_key" ON "Sessao"("tokenHash");

-- CreateIndex
CREATE INDEX "Sessao_curadorId_idx" ON "Sessao"("curadorId");

-- CreateIndex
CREATE INDEX "RegistroAuditoria_conteudoId_criadoEm_idx" ON "RegistroAuditoria"("conteudoId", "criadoEm");

-- CreateIndex
CREATE INDEX "RegistroAuditoria_criadoEm_idx" ON "RegistroAuditoria"("criadoEm");

-- AddForeignKey
ALTER TABLE "Conteudo" ADD CONSTRAINT "Conteudo_categoriaId_fkey" FOREIGN KEY ("categoriaId") REFERENCES "Categoria"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Sessao" ADD CONSTRAINT "Sessao_curadorId_fkey" FOREIGN KEY ("curadorId") REFERENCES "Curador"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RegistroAuditoria" ADD CONSTRAINT "RegistroAuditoria_curadorId_fkey" FOREIGN KEY ("curadorId") REFERENCES "Curador"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RegistroAuditoria" ADD CONSTRAINT "RegistroAuditoria_conteudoId_fkey" FOREIGN KEY ("conteudoId") REFERENCES "Conteudo"("id") ON DELETE SET NULL ON UPDATE CASCADE;
