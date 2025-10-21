import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Extrato from '#models/extrato'
import { DateTime } from 'luxon'


export default class ExtratoSeeder extends BaseSeeder {
  public async run() {
    await Extrato.createMany([
      {
        tipo: 'deposito',
        valor: 1000.00,
        contaOrigemId: 1,
        contaDestinoId: 1, 
        descricao: 'Depósito inicial',
        dataExtrato: DateTime.local(),
      },
      {
        tipo: 'saque',
        valor: 200.00,
        contaOrigemId: 1,
        contaDestinoId: null,
        descricao: 'Saque caixa eletrônico',
        dataExtrato: DateTime.local(),
      },
      {
        tipo: 'transferencia',
        valor: 150.00,
        contaOrigemId: 1,
        contaDestinoId: 2, 
        descricao: 'Transferência PIX',
        dataExtrato: DateTime.local(),
      },
    ])
  }
}