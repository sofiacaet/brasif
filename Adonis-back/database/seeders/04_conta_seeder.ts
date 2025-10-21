import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Conta from '#models/conta'
import Cliente from '#models/cliente'

export default class ContaSeeder extends BaseSeeder {
  public async run() {
    // Busca clientes já cadastrados
    const clientes = await Cliente.all()

    for (let i = 0; i < clientes.length; i++) {
      await Conta.create({
        numeroConta: `300000${i + 1}`,
        numeroAgencia: '0001',
        saldo: 5000, // saldo inicial
        clienteId: clientes[i].id,
      })
    }
  }
}