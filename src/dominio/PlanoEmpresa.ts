export const PLANOS_EMPRESA = {
  ESSENCIAL: {
    id: "ESSENCIAL",
    nome: "Essencial",
    precoMensal: 49,
    contratacoesSemComissao: 3,
    percentualComissao: 12,
  },
  PROFISSIONAL: {
    id: "PROFISSIONAL",
    nome: "Profissional",
    precoMensal: 149,
    contratacoesSemComissao: 15,
    percentualComissao: 8,
  },
  PREMIUM: {
    id: "PREMIUM",
    nome: "Premium",
    precoMensal: 399,
    contratacoesSemComissao: 60,
    percentualComissao: 5,
  },
} as const;

export type IdPlanoEmpresa = keyof typeof PLANOS_EMPRESA;

export function ehPlanoEmpresa(plano: unknown): plano is IdPlanoEmpresa {
  return typeof plano === "string" && Object.hasOwn(PLANOS_EMPRESA, plano);
}
