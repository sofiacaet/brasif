import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Aplicacoes from '#models/aplicacoes'

export default class AplicacoesSeeder extends BaseSeeder {
  public async run() {
    await Aplicacoes.createMany([
      {
        tipo: 'poupanca',
        valor: 1000,
        conta_id: 1,
        status: 'ativa',
      },
      {
        tipo: 'acoes',
        valor: 1000,
        conta_id: 1,
        status: 'ativa',
      },
      {
        tipo: 'titulos_governo',
        valor: 1000,
        conta_id: 2,
        status: 'ativa',
      },
    ])
  }
}