import { BaseSeeder } from '@adonisjs/lucid/seeders'
import User from '#models/user'

export default class UserSeeder extends BaseSeeder {
  public async run() {
    // Criar gerente
    await User.create({
      nome_completo: 'Gerente',
      email: 'gerente@brasif.com',
      senha: '123456',
      papel_id: 1, 
    })

    // Criar clientes (usuários)
    await User.create({
      nome_completo: 'Cliente',
      email: 'cliente@brasif.com',
      senha: '654321',
      papel_id: 2, 
    })

  }
}