import Aplicacoes from '#models/aplicacoes'
import Conta from '#models/conta'

export default class AplicacoesService {
  static async listarAplicacoes() {
    const aplicacoes = await Aplicacoes.query()
      .preload('conta', c => c.preload('cliente'))
    return aplicacoes.map(a => a.toJSON())
  }

  static async buscarAplicacao(id: number) {
    const aplicacao = await Aplicacoes.query()
      .where('id', id)
      .preload('conta', c => c.preload('cliente'))
      .firstOrFail()
    return aplicacao.toJSON()
  }

  static async criarAplicacao(payload: any) {
    const conta = await Conta.findOrFail(payload.conta_id)
    if (Number(conta.saldo) < Number(payload.valor)) throw new Error('Saldo insuficiente.')
    conta.saldo -= Number(payload.valor)
    await conta.save()

    const aplicacao = await Aplicacoes.create(payload)
    await aplicacao.load('conta', c => c.preload('cliente'))
    return aplicacao.toJSON()
  }

  static async atualizarAplicacao(id: number, payload: any) {
    const aplicacao = await Aplicacoes.query()
      .where('id', id)
      .preload('conta', c => c.preload('cliente'))
      .firstOrFail()

    const conta = await Conta.findOrFail(aplicacao.conta_id)
    conta.saldo += Number(aplicacao.valor)

    if (payload.valor) {
      if (Number(conta.saldo) < Number(payload.valor)) throw new Error('Saldo insuficiente.')
      conta.saldo -= Number(payload.valor)
    }

    await conta.save()
    aplicacao.merge(payload)
    await aplicacao.save()
    await aplicacao.load('conta', c => c.preload('cliente'))
    return aplicacao.toJSON()
  }

  static async deletarAplicacao(id: number) {
    const aplicacao = await Aplicacoes.query()
      .where('id', id)
      .preload('conta')
      .firstOrFail()

    const conta = await Conta.findOrFail(aplicacao.conta_id)

    // Garantindo que seja number
    const valorAplicacao = Number(aplicacao.valor) || 0
    conta.saldo = Number(conta.saldo) + valorAplicacao

    await conta.save()
    await aplicacao.delete()

    return aplicacao.toJSON()
  }
}