import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Conta from './conta.js'

export default class Extrato extends BaseModel {
  static table = 'extratos'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare tipo: 'deposito' | 'saque' | 'transferencia' 

  @column()
  declare valor: number

  @column({ columnName: 'conta_origem_id' })
  declare contaOrigemId: number | null

  @column({ columnName: 'conta_destino_id' })
  declare contaDestinoId: number | null

  @column()
  declare descricao: string | null

  @column.dateTime({ columnName: 'data_extrato' })
  declare dataExtrato: DateTime

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null

  @belongsTo(() => Conta, { foreignKey: 'contaOrigemId' })
  declare contaOrigem: BelongsTo<typeof Conta>

  @belongsTo(() => Conta, { foreignKey: 'contaDestinoId' })
  declare contaDestino: BelongsTo<typeof Conta>
}
