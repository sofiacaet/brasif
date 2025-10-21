import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Cliente from './cliente.js'
import Extrato from './extrato.js'
import Aplicacoes from './aplicacoes.js'

export default class Conta extends BaseModel {
  static table = 'contas'

  @column({ isPrimary: true })
  declare id: number
  
  @column({ columnName: 'numero_conta' })
  declare numeroConta: string
  
  @column({ columnName: 'numero_agencia' })
  declare numeroAgencia: string

  @column()
  declare saldo: number

  @column({ columnName: 'cliente_id' })
  declare clienteId: number

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => Cliente, { foreignKey: 'clienteId'})
  declare cliente: BelongsTo<typeof Cliente>

  @hasMany(() => Extrato, { foreignKey: 'conta_origem_id' })
  declare extratoOrigem: HasMany<typeof Extrato>

  @hasMany(() => Extrato, { foreignKey: 'conta_destino_id' })
  declare extratoDestino: HasMany<typeof Extrato>

  @hasMany(() => Aplicacoes, { foreignKey: 'conta_id' })
  declare aplicacoes: HasMany<typeof Aplicacoes>
}