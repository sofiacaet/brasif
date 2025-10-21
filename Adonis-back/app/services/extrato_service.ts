import { DateTime } from '../../node_modules/@types/luxon/index.js'
import Conta from '#models/conta'
import Extrato from '#models/extrato'

export default class ExtratoService {
  static async listarExtrato() {
    return await Extrato.query()
      .preload('contaOrigem', c => c.preload('cliente'))
      .preload('contaDestino', c => c.preload('cliente'))
  }

  static async buscarExtrato(id: number) {
    return await Extrato.query()
      .where('id', id)
      .preload('contaOrigem', c => c.preload('cliente'))
      .preload('contaDestino', c => c.preload('cliente'))
      .firstOrFail()
  }

  static async criarExtrato(payload: any) {
    const { tipo, valor, contaOrigemId, contaDestinoId } = payload

    // Converte data para DateTime
    if (payload.data_extrato) {
      payload.data_extrato = DateTime.fromISO(payload.data_extrato)
    }

    const trx = await Extrato.transaction()
    try {
      // Débito da conta de origem
      if (tipo === 'saque' || tipo === 'transferencia') {
        const contaOrigem = await Conta.findOrFail(contaOrigemId, { client: trx })
        if (Number(contaOrigem.saldo) < Number(valor)) throw new Error('Saldo insuficiente.')
        contaOrigem.saldo -= Number(valor)
        await contaOrigem.useTransaction(trx).save()
      }

      // Crédito da conta destino
      if (tipo === 'deposito' || tipo === 'transferencia') {
        if (!contaDestinoId) throw new Error('Conta destino obrigatória.')
        const contaDestino = await Conta.findOrFail(contaDestinoId, { client: trx })
        contaDestino.saldo += Number(valor)
        await contaDestino.useTransaction(trx).save()
      }

      // Cria o extrato
      const extrato = await Extrato.create(payload, { client: trx })
      await trx.commit()

      await extrato.load('contaOrigem', c => c.preload('cliente'))
      await extrato.load('contaDestino', c => c.preload('cliente'))

      return extrato
    } catch (err) {
      await trx.rollback()
      throw err
    }
  }

  static async atualizarExtrato(id: number, payload: any) {
    const trx = await Extrato.transaction()
    try {
      const ext= await Extrato.findOrFail(id, { client: trx })
      const { tipo, valor, contaOrigemId, contaDestinoId } = payload

      // Converte data para DateTime
      if (payload.data_extrato) {
        payload.data_extrato = DateTime.fromISO(payload.data_extrato)
      }

      // Reverte saldo antigo
      if (ext.tipo === 'saque' || ext.tipo === 'transferencia') {
        const contaOrigem = await Conta.findOrFail(ext.contaOrigemId, { client: trx })
        contaOrigem.saldo += Number(ext.valor)
        await contaOrigem.useTransaction(trx).save()
      }

      if (ext.tipo === 'deposito' || ext.tipo === 'transferencia') {
        const contaDestino = await Conta.findOrFail(ext.contaDestinoId, { client: trx })
        contaDestino.saldo -= Number(ext.valor)
        await contaDestino.useTransaction(trx).save()
      }

      // Aplica novo extrato
      if (tipo === 'saque' || tipo === 'transferencia') {
        const contaOrigem = await Conta.findOrFail(contaOrigemId, { client: trx })
        if (Number(contaOrigem.saldo) < Number(valor)) throw new Error('Saldo insuficiente.')
        contaOrigem.saldo -= Number(valor)
        await contaOrigem.useTransaction(trx).save()
      }

      if (tipo === 'deposito' || tipo === 'transferencia') {
        const contaDestino = await Conta.findOrFail(contaDestinoId, { client: trx })
        contaDestino.saldo += Number(valor)
        await contaDestino.useTransaction(trx).save()
      }

      ext.merge(payload)
      await ext.useTransaction(trx).save()
      await trx.commit()

      await ext.load('contaOrigem', c => c.preload('cliente'))
      await ext.load('contaDestino', c => c.preload('cliente'))

      return ext
    } catch (err) {
      await trx.rollback()
      throw err
    }
  }

  static async deletarExtrato(id: number) {
    const trx = await Extrato.transaction()
    try {
      const ext = await Extrato.findOrFail(id, { client: trx })

      // Reverte saldo
      if (ext.tipo === 'saque' || ext.tipo === 'transferencia') {
        const contaOrigem = await Conta.findOrFail(ext.contaOrigemId, { client: trx })
        contaOrigem.saldo += Number(ext.valor)
        await contaOrigem.useTransaction(trx).save()
      }

      if (ext.tipo === 'deposito' || ext.tipo === 'transferencia') {
        const contaDestino = await Conta.findOrFail(ext.contaDestinoId, { client: trx })
        contaDestino.saldo -= Number(ext.valor)
        await contaDestino.useTransaction(trx).save()
      }

      await ext.delete()
      await trx.commit()
      return ext
    } catch (err) {
      await trx.rollback()
      throw err
    }
  }
}