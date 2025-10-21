import type { HttpContext } from '@adonisjs/core/http'
import { createAplicacoes, updateAplicacoes } from '#validators/aplicacoes'
import AplicacoesPolicy from '#policies/aplicacoes'
import AplicacoesService from '#services/aplicacoes_service'
import Cliente from '#models/cliente'
import logger from '@adonisjs/core/services/logger'

export default class AplicacoesController {
  async index({ response, auth, bouncer, request }: HttpContext) {
    try {
      const user = await auth.getUserOrFail()

      if (await bouncer.with(AplicacoesPolicy).denies('list')) {
        return response.forbidden({ message: 'Você não tem permissão para listar aplicações ' })
      }

      let aplicacoes = await AplicacoesService.listarAplicacoes()

      // 🔒 Restrição para cliente logado: só vê suas próprias aplicações
      if (user.papel_id === 2) {
        const cliente = await Cliente.query().where('user_id', user.id).first()
        if (!cliente) return response.status(404).json({ message: 'Cliente não encontrado' })
        aplicacoes = aplicacoes.filter(a => a.conta.cliente.id === cliente.id)
      }

      // 🔹 Filtro opcional por conta_id
      const contaId = request.input('contaId')
      if (contaId) {
        aplicacoes = aplicacoes.filter(a => a.conta.id === Number(contaId))
      }

      return response.status(200).json({ message: 'OK', data: aplicacoes })
    } catch (error) {
      logger.error(error)
      return response.status(500).json({ message: 'ERROR' })
    }
  }

  async create({ auth, bouncer, response }: HttpContext) {
    try {
      await auth.getUserOrFail()

      if (await bouncer.with(AplicacoesPolicy).denies('create')) {
        return response.forbidden({ message: 'Você não tem permissão para criar aplicação ' })
      }

      return response.status(200).json({ message: 'OK', data: [] })
    } catch (error) {
      logger.error(error)
      return response.status(500).json({ message: 'ERROR' })
    }
  }

  async store({ request, response, auth, bouncer }: HttpContext) {
    const payload = await request.validateUsing(createAplicacoes)
    try {
      await auth.getUserOrFail()

      if (await bouncer.with(AplicacoesPolicy).denies('create')) {
        return response.forbidden({ message: 'Você não tem permissão para criar aplicações ' })
      }

      const aplicacao = await AplicacoesService.criarAplicacao(payload)
      return response.status(201).json({ message: 'OK', data: aplicacao })
    } catch (error) {
      logger.error(error)
      return response.status(500).json({ message: 'ERROR' })
    }
  }

  async show({ params, response, auth, bouncer }: HttpContext) {
    try {
      const user = await auth.getUserOrFail()

      if (await bouncer.with(AplicacoesPolicy).denies('view')) {
        return response.forbidden({ message: 'Você não tem permissão para ver aplicação ' })
      }

      const aplicacao = await AplicacoesService.buscarAplicacao(params.id)

      // 🔒 Cliente só pode ver suas próprias aplicações
      if (user.papel_id === 2 && aplicacao.conta.cliente.user_id !== user.id) {
        return response.status(403).json({ message: 'Acesso negado' })
      }

      return response.status(200).json({ message: 'OK', data: aplicacao })
    } catch (error) {
      logger.error(error)
      return response.status(500).json({ message: 'ERROR' })
    }
  }

  async edit({ auth, bouncer, response }: HttpContext) {
    try {
      await auth.getUserOrFail()

      if (await bouncer.with(AplicacoesPolicy).denies('edit')) {
        return response.forbidden({ message: 'Você não tem permissão para alterar aplicação ' })
      }

      return response.status(200).json({ message: 'OK', data: [] })
    } catch (error) {
      logger.error(error)
      return response.status(500).json({ message: 'ERROR' })
    }
  }

  async update({ params, request, response, auth, bouncer }: HttpContext) {
    const payload = await request.validateUsing(updateAplicacoes)
    try {
      await auth.getUserOrFail()

      if (await bouncer.with(AplicacoesPolicy).denies('edit')) {
        return response.forbidden({ message: 'Você não tem permissão para alterar aplicação ' })
      }

      const aplicacao = await AplicacoesService.atualizarAplicacao(params.id, payload)
      return response.status(200).json({ message: 'OK', data: aplicacao })
    } catch (error) {
      logger.error(error)
      return response.status(500).json({ message: 'ERROR' })
    }
  }

  async destroy({ params, response, auth, bouncer }: HttpContext) {
    try {
      await auth.getUserOrFail()

      if (await bouncer.with(AplicacoesPolicy).denies('delete')) {
        return response.forbidden({ message: 'Você não tem permissão para remover aplicação ' })
      }

      await AplicacoesService.deletarAplicacao(params.id)
      return response.status(200).json({ message: 'OK' })
    } catch (error) {
      logger.error(error)
      return response.status(500).json({ message: 'ERROR' })
    }
  }
}
