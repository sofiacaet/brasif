import type { HttpContext } from '@adonisjs/core/http'
import Conta from '#models/conta'
import ContaService from '#services/conta_service'
import Cliente from '#models/cliente'
import logger from '@adonisjs/core/services/logger'

export default class ContaController {
  async index({ request, response, auth }: HttpContext) {
    try {
      const user = auth.user
      if (!user) return response.status(401).json({ message: 'Não autorizado' })

      // 🔹 Corrigido: pega o input corretamente (camelCase)
      const numeroConta = request.input('numeroConta')
      let query = Conta.query().preload('cliente')

      // 🔒 Restrição para cliente logado: só vê a própria conta
      if (user.papel_id === 2) {
        const cliente = await Cliente.query().where('user_id', user.id).first()
        if (!cliente) return response.status(404).json({ message: 'Cliente não encontrado' })
        query = query.where('cliente_id', cliente.id)
      }

      // ✅ Filtro funcional
      if (numeroConta) {
        query = query.where('numeroConta', numeroConta)
      }

      const contas = await query
      return response.status(200).json({ message: 'OK', data: contas })
    } catch (error) {
      logger.error(error)
      return response.status(500).json({ message: 'ERROR' })
    }
  }

  async show({ params, response, auth }: HttpContext) {
    try {
      const user = auth.user
      if (!user) return response.status(401).json({ message: 'Não autorizado' })

      const conta = await Conta.query()
        .where('id', params.id)
        .preload('cliente')
        .firstOrFail()

      // 🔒 Cliente só pode ver a própria conta
      if (user.papel_id === 2) {
        const cliente = await Cliente.query().where('user_id', user.id).first()
        if (!cliente || conta.clienteId !== cliente.id) {
          return response.status(403).json({ message: 'Acesso negado' })
        }
      }

      return response.status(200).json({ message: 'OK', data: conta })
    } catch (error) {
      logger.error(error)
      return response.status(500).json({ message: 'ERROR' })
    }
  }

  async store({ request, response }: HttpContext) {
    try {
      const payload = request.only(['numeroConta', 'numeroAgencia', 'saldo', 'clienteId'])
      const conta = await ContaService.criarConta(payload)
      return response.created({ message: 'OK', data: conta })
    } catch (error) {
      logger.error(error)
      return response.status(400).json({ message: 'Erro ao criar conta' })
    }
  }

  async update({ params, request, response }: HttpContext) {
    try {
      const payload = request.only(['numeroConta', 'numeroAgencia', 'saldo', 'clienteId'])
      const conta = await ContaService.atualizarConta(params.id, payload)
      return response.ok({ message: 'OK', data: conta })
    } catch (error) {
      logger.error(error)
      return response.status(400).json({ message: 'Erro ao atualizar conta' })
    }
  }

  async destroy({ params, response }: HttpContext) {
    try {
      const conta = await ContaService.deletarConta(params.id)
      return response.ok({ message: 'Conta excluída com sucesso', data: conta })
    } catch (error) {
      logger.error(error)
      return response.status(404).json({ message: 'Conta não encontrada' })
    }
  }
}
