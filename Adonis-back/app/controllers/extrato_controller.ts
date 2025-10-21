import type { HttpContext } from '@adonisjs/core/http'
import { createExtrato, updateExtrato } from '#validators/extrato'
import ExtratoPolicy from '#policies/extrato_policy'
import ExtratoService from '#services/extrato_service'
import logger from '@adonisjs/core/services/logger'

export default class ExtratoController {
  async index({ response, auth, bouncer }: HttpContext) {
    try {
      await auth.getUserOrFail()

      if (await bouncer.with(ExtratoPolicy).denies('list')) {
        return response.forbidden({ message: 'Você não tem permissão para listar extrato' })
      }

      const extratos = await ExtratoService.listarExtrato()
      return response.ok({ message: 'OK', data: extratos })
    } catch (error) {
      logger.error(error)
      return response.internalServerError({ message: 'ERROR' })
    }
  }

  async store({ request, response, auth, bouncer }: HttpContext) {
    const payload = await request.validateUsing(createExtrato)
    try {
      await auth.getUserOrFail()

      if (await bouncer.with(ExtratoPolicy).denies('create')) {
        return response.forbidden({ message: 'Você não tem permissão para criar extratos' })
      }

      const extrato = await ExtratoService.criarExtrato(payload)
      return response.created({ message: 'OK', data:extrato })
    } catch (error) {
      logger.error(error)
      if (error.message?.includes('Saldo insuficiente')) {
        return response.badRequest({ message: 'Saldo insuficiente para realizar a operação' })
      }
      return response.internalServerError({ message: 'ERROR' })
    }
  }

  async show({ params, response, auth, bouncer }: HttpContext) {
    try {
      await auth.getUserOrFail()

      if (await bouncer.with(ExtratoPolicy).denies('view')) {
        return response.forbidden({ message: 'Você não tem permissão para ver extratos' })
      }

      const extrato = await ExtratoService.buscarExtrato(params.id)
      return response.ok({ message: 'OK', data: extrato })
    } catch (error) {
      logger.error(error)
      return response.internalServerError({ message: 'ERROR' })
    }
  }

  async update({ params, request, response, auth, bouncer }: HttpContext) {
    const payload = await request.validateUsing(updateExtrato)
    try {
      await auth.getUserOrFail()

      if (await bouncer.with(ExtratoPolicy).denies('edit')) {
        return response.forbidden({ message: 'Você não tem permissão para editar extratos' })
      }

      const extrato = await ExtratoService.atualizarExtrato(params.id, payload)
      return response.ok({ message: 'OK', data: extrato })
    } catch (error) {
      logger.error(error)
      if (error.message?.includes('Saldo insuficiente')) {
        return response.badRequest({ message: 'Saldo insuficiente para realizar a operação' })
      }
      return response.internalServerError({ message: 'ERROR' })
    }
  }

  async destroy({ params, response, auth, bouncer }: HttpContext) {
    try {
      await auth.getUserOrFail()

      if (await bouncer.with(ExtratoPolicy).denies('delete')) {
        return response.forbidden({ message: 'Você não tem permissão para remover extratos' })
      }

      await ExtratoService.deletarExtrato(params.id)
      return response.ok({ message: 'OK' })
    } catch (error) {
      logger.error(error)
      return response.internalServerError({ message: 'ERROR' })
    }
  }
}
