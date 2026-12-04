import { Usuario } from "./Usuario";
import { ehPlanoEmpresa, type IdPlanoEmpresa } from "./PlanoEmpresa";
import { Vaga } from "./Vaga";

export class Empresa extends Usuario {
  private _cnpj!: string;
  private _vagas: Vaga[] = [];
  private _plano: IdPlanoEmpresa = "ESSENCIAL";

  constructor(
    nome: string,
    email: string,
    senha: string,
    cnpj: string,
    telefone?: string | null,
    cidade?: string | null,
    id?: number,
    criadoEm?: Date,
    vagas: Vaga[] = [],
    plano: string = "ESSENCIAL",
  ) {
    super(nome, email, senha, telefone, cidade, id, criadoEm);
    this.setCnpj(cnpj);
    this._vagas = vagas;
    this.setPlano(plano);
  }

  get cnpj() { return this._cnpj; }
  get vagas() { return this._vagas; }
  get plano() { return this._plano; }

  setPlano(plano: string) {
    if (!ehPlanoEmpresa(plano)) {
      throw new Error("Plano de assinatura inválido");
    }
    this._plano = plano;
  }

  setCnpj(cnpj: string) {
    const digitos = String(cnpj ?? "").replace(/\D/g, "");
    if (digitos.length !== 14) {
      throw new Error("CNPJ inválido (deve ter 14 dígitos)");
    }
    this._cnpj = digitos;
  }

  getTipo() {
    return "EMPRESA" as const;
  }

  toJSON() {
    return { ...super.toJSON(), cnpj: this._cnpj, vagas: this._vagas, plano: this._plano };
  }
}
