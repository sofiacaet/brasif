import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Cliente from '#models/cliente'

export default class ClienteSeeder extends BaseSeeder {
  public async run() {
    await Cliente.create({
      nome_completo: 'Sofia',
      email: 'sofia@cliente.com',
      senha: '1234',
      cpf: '08427507976',
      cidade: 'Pontal do Paraná',
      estado: 'PR',
      rua: 'Travessa Baltimore',
      numero_casa: '38',
    })
    
    await Cliente.create({
      nome_completo: 'Ana',
      email: 'ana@cliente.com',
      senha: '1234',
      cpf: '08527607875',
      cidade: 'Paranaguá',
      estado: 'PR',
      rua: 'Travessa Qatar',
      numero_casa: '86',
    })    
  }
}