-- AlterTable
ALTER TABLE "empresas" ADD COLUMN "plano" TEXT NOT NULL DEFAULT 'ESSENCIAL';

-- AlterTable
ALTER TABLE "vagas" ADD COLUMN "contratada_em" DATETIME;
ALTER TABLE "vagas" ADD COLUMN "comissao_percentual" REAL NOT NULL DEFAULT 0;
ALTER TABLE "vagas" ADD COLUMN "valor_comissao" REAL NOT NULL DEFAULT 0;
