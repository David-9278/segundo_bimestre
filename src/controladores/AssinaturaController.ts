import type { Request, Response } from "express";
import { PLANOS_EMPRESA, ehPlanoEmpresa } from "../dominio/PlanoEmpresa";
import { usuarioDa } from "../middlewares/autenticacao";
import { EmpresaDAO } from "../persistencia/EmpresaDAO";
import { VagaDAO } from "../persistencia/VagaDAO";
import { ErroHttp } from "../utils/erros";

const empresaDAO = new EmpresaDAO();
const vagaDAO = new VagaDAO();

function periodoAtual() {
  const agora = new Date();
  return {
    inicio: new Date(Date.UTC(agora.getUTCFullYear(), agora.getUTCMonth(), 1)),
    fim: new Date(Date.UTC(agora.getUTCFullYear(), agora.getUTCMonth() + 1, 1)),
  };
}

export class AssinaturaController {
  async consultar(req: Request, res: Response) {
    const empresaId = usuarioDa(req).id;
    const empresa = await empresaDAO.buscarPorId(empresaId);
    if (!empresa) throw new ErroHttp(404, "Empresa não encontrada");

    const { inicio, fim } = periodoAtual();
    const contratacoesNoMes = await vagaDAO.contarContratacoesDoMes(empresaId, inicio, fim);
    res.json({
      planoAtual: PLANOS_EMPRESA[empresa.plano],
      planos: Object.values(PLANOS_EMPRESA),
      contratacoesNoMes,
      cobrancaAutomatica: false,
    });
  }

  async alterarPlano(req: Request, res: Response) {
    const plano = req.body?.plano;
    if (!ehPlanoEmpresa(plano)) {
      throw new ErroHttp(400, "Informe um plano válido: ESSENCIAL, PROFISSIONAL ou PREMIUM");
    }

    const empresaId = usuarioDa(req).id;
    if (!(await empresaDAO.buscarPorId(empresaId))) {
      throw new ErroHttp(404, "Empresa não encontrada");
    }
    await empresaDAO.atualizarPlano(empresaId, plano);
    await this.consultar(req, res);
  }
}
