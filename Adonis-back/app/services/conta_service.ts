import Conta from "#models/conta"
// import Movimentacao from "#models/movimentacao"
import Aplicacoes from "#models/aplicacoes"

export default class ContaService {
  static async listarContas() {
    const contas = await Conta.query().preload('cliente')
    return contas.map(c => c.toJSON())
  }

  static async buscarConta(id: number) {
    const conta = await Conta.findOrFail(id)
    await conta.load('cliente')
    return conta.toJSON()
  }

  static async criarConta(payload: any) {
    const conta = await Conta.create(payload)
    return conta.toJSON()
  }

  static async atualizarConta(id: number, payload: any) {
    const conta = await Conta.findOrFail(id)
    conta.merge(payload)
    await conta.save()
    return conta.toJSON()
  }

  static async deletarConta(id: number) {
    const conta = await Conta.findOrFail(id)

    if (Number(conta.saldo) !== 0) {
      throw new Error('Não é possível excluir uma conta com saldo diferente de zero.')
    }

    // Verifica se ainda há aplicações ativas
    const aplicacoesAtivas = await Aplicacoes.query()
      .where('conta_id', id)
      .where('status', 'ativa')

    if (aplicacoesAtivas.length > 0) {
      throw new Error('Não é possível excluir conta com aplicações  ativas.')
    }

    const data = conta.toJSON()
    await conta.delete()

    return data
  }
}